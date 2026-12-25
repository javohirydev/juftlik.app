import { Router, type Request } from 'express';
import type { ArticleCard, ArticleFull, DailyView, Kind, Lang, PlanId, Position, PositionCard, PositionFull, User, Video, VideoView } from '../../shared/types';
import { KINDS, LANGS } from '../../shared/types';
import { issueToken, parseDevInitData, requireUser, verifyInitData } from '../auth';
import { createStarsInvoice } from '../bot';
import { config } from '../config';
import { db, save } from '../db';
import { DAILY_QUESTIONS } from '../seed';
import { dayKey, deleteUser, grantPremium, isPremium, linkPartners, meView, unlinkPartner, upsertTelegramUser } from '../users';

export const app = Router();

const uid = (req: Request) => (req as any).userId as number;
function me(req: Request): User | undefined { return db.user(uid(req)); }

function pick<T>(tr: Partial<Record<Lang, T>>, lang: Lang): T | undefined {
  return tr[lang] || tr.uz || tr.ru || tr.en;
}

// ---------- Kirish ----------
app.post('/auth', (req, res) => {
  const { initData, tzOffset } = req.body as { initData?: string; tzOffset?: number };
  if (!initData) return res.status(400).json({ error: 'initData required' });
  let parsed = config.botToken ? verifyInitData(initData, config.botToken, config.initDataMaxAge) : null;
  if (!parsed && config.devMode) parsed = parseDevInitData(initData);
  if (!parsed) return res.status(401).json({ error: 'invalid initData' });

  const u = upsertTelegramUser(parsed.user, Number(tzOffset ?? -300));
  if (u.blocked) return res.status(403).json({ error: 'blocked' });

  // Taklif havolasi orqali kirgan bo'lsa: juftlarni bog'lash
  let joined = false;
  const sp = parsed.startParam;
  if (sp?.startsWith('inv_')) {
    const inviter = db.userByInvite(sp.slice(4));
    if (inviter && inviter.id !== u.id && !inviter.partnerId && !u.partnerId) { linkPartners(inviter, u); joined = true; }
  }
  res.json({ token: issueToken('u:' + u.id, 12 * 3600), me: meView(u), joined });
});

app.use(requireUser);
app.use((req, res, next) => {
  const u = me(req);
  if (!u) return res.status(401).json({ error: 'unauthorized' });
  if (u.blocked) return res.status(403).json({ error: 'blocked' });
  next();
});

// ---------- Profil ----------
app.get('/me', (req, res) => res.json(meView(me(req)!)));

app.patch('/me', (req, res) => {
  const u = me(req)!;
  const { lang, years, onboarded, settings } = req.body || {};
  if (lang && LANGS.includes(lang)) u.lang = lang;
  if (typeof years === 'number') u.years = years;
  if (typeof onboarded === 'boolean') u.onboarded = onboarded;
  if (settings && typeof settings === 'object') {
    if (typeof settings.notifications === 'boolean') u.settings.notifications = settings.notifications;
    if (typeof settings.privateMode === 'boolean') u.settings.privateMode = settings.privateMode;
  }
  save();
  res.json(meView(u));
});

app.delete('/me', (req, res) => { deleteUser(uid(req)); res.json({ ok: true }); });

// ---------- Qo'llanma: pozalar, o'pish, quchoqlash ----------
// Eski mijozlar kind yubormaydi, ular uchun faqat pozalar qaytadi.
const kindOf = (v: unknown): Kind => (KINDS.includes(v as Kind) ? (v as Kind) : 'position');
// Poza nomi va rasmi tirnab ochilgach ko'rinadi, o'pish va quchoqlash kartalari esa darhol (Premium bo'lsa ham).
function card(p: Position, u: User, premium: boolean): PositionCard {
  const opened = u.opened.includes(p.id);
  const visible = opened || p.kind !== 'position';
  return {
    id: p.id, kind: p.kind, num: p.num, level: p.level, mood: p.mood, duration: p.duration, premium: p.premium, event: p.event,
    opened, done: u.done.includes(p.id), fav: u.fav.includes(p.id), locked: p.premium && !premium,
    name: visible ? pick(p.tr, u.lang)?.name : undefined, rot: p.rot, image: visible ? p.image : undefined,
  };
}
function full(p: Position, u: User, premium: boolean): PositionFull {
  const t = pick(p.tr, u.lang)!;
  return { ...card(p, u, premium), name: t.name, image: p.image, place: p.place, effort: p.effort, desc: t.desc, steps: t.steps, tip: t.tip, videoId: p.videoId && db.video(p.videoId)?.active ? p.videoId : undefined };
}
function openFor(u: User, p: Position) {
  if (!u.opened.includes(p.id)) u.opened.push(p.id);
  u.recent = [p.id, ...u.recent.filter(x => x !== p.id)].slice(0, 8);
  save();
}

app.get('/positions', (req, res) => {
  const u = me(req)!; const prem = isPremium(u); const kind = kindOf(req.query.kind);
  res.json(db.d.positions.filter(p => p.active && p.kind === kind).sort((a, b) => a.num - b.num).map(p => card(p, u, prem)));
});

app.get('/positions/:id', (req, res) => {
  const u = me(req)!; const p = db.position(Number(req.params.id));
  if (!p || !p.active) return res.status(404).json({ error: 'not found' });
  if (!u.opened.includes(p.id)) return res.status(403).json({ error: 'not opened' });
  res.json(full(p, u, isPremium(u)));
});

// Kartani ochish: poza tirnalganda, qo'llanma sahifasi ochilganda
app.post('/positions/:id/open', (req, res) => {
  const u = me(req)!; const p = db.position(Number(req.params.id));
  if (!p || !p.active) return res.status(404).json({ error: 'not found' });
  const prem = isPremium(u);
  if (p.premium && !prem) return res.status(402).json({ error: 'premium' });
  openFor(u, p);
  res.json(full(p, u, prem));
});

app.post('/positions/:id/done', (req, res) => {
  const u = me(req)!; const id = Number(req.params.id);
  if (!u.opened.includes(id)) return res.status(403).json({ error: 'not opened' });
  if (u.done.includes(id)) u.done = u.done.filter(x => x !== id);
  else { u.done.push(id); u.xp += 20; }
  save();
  res.json({ done: u.done.includes(id), xp: u.xp });
});

app.post('/positions/:id/fav', (req, res) => {
  const u = me(req)!; const id = Number(req.params.id);
  if (!u.opened.includes(id)) return res.status(403).json({ error: 'not opened' });
  u.fav = u.fav.includes(id) ? u.fav.filter(x => x !== id) : [...u.fav, id];
  save();
  res.json({ fav: u.fav.includes(id) });
});

app.post('/positions/reset', (req, res) => {
  // Faqat pozalar qayta yopiladi, sinab ko'rilgan qo'llanmalar saqlanadi
  const u = me(req)!; const keep = (ids: number[]) => ids.filter(id => db.position(id)?.kind !== 'position');
  u.opened = keep(u.opened); u.done = keep(u.done); u.recent = keep(u.recent); save();
  res.json(meView(u));
});

// Bugungi qo'llanma: kun almashib o'pish va quchoq, har doim bepul kartalardan. Hammaga (juftga ham) bir xil.
app.get('/daily-tutorial', (req, res) => {
  const u = me(req)!;
  const day = Math.floor(new Date(dayKey(u.tzOffset)).getTime() / 86_400_000);
  const free = (kind: Kind) => db.d.positions.filter(p => p.active && !p.premium && p.kind === kind).sort((a, b) => a.num - b.num);
  const [kiss, hug] = [free('kiss'), free('hug')];
  const first = day % 2 ? hug : kiss;
  const pool = first.length ? first : day % 2 ? kiss : hug;
  res.json(pool.length ? card(pool[Math.floor(day / 2) % pool.length], u, isPremium(u)) : null);
});

// Tasodifiy g'ildirak: turi bo'yicha, pozalarda joy bo'yicha ham
app.post('/wheel', (req, res) => {
  const u = me(req)!; const prem = isPremium(u);
  const kind = kindOf(req.body?.kind);
  const place = kind === 'position' ? req.body?.place as string | undefined : undefined;
  const available = db.d.positions.filter(p => p.active && p.kind === kind && (!p.premium || prem));
  let pool = available.filter(p => !place || p.place === place);
  if (!pool.length) pool = available;
  if (!pool.length) return res.status(404).json({ error: 'empty' });
  const p = pool[Math.floor(Math.random() * pool.length)];
  openFor(u, p);
  res.json(full(p, u, prem));
});

// ---------- Ta'lim ----------
function aCard(a: (typeof db.d.articles)[number], u: User): ArticleCard {
  const t = pick(a.tr, u.lang)!;
  return { id: a.id, section: a.section, title: t.title, sub: t.sub, minutes: a.minutes, color: a.color, read: u.readArticles.includes(a.id) };
}

app.get('/articles', (req, res) => {
  const u = me(req)!; const section = req.query.section as string | undefined;
  res.json(db.d.articles.filter(a => a.status === 'published' && (!section || a.section === section)).map(a => aCard(a, u)));
});

app.get('/articles/:id', (req, res) => {
  const u = me(req)!; const a = db.article(Number(req.params.id));
  if (!a || a.status !== 'published') return res.status(404).json({ error: 'not found' });
  const t = pick(a.tr, u.lang)!;
  if (!u.readArticles.includes(a.id)) { u.readArticles.push(a.id); a.reads++; save(); }
  const related = db.d.articles.filter(x => x.status === 'published' && x.section === a.section && x.id !== a.id).slice(0, 2).map(x => aCard(x, u));
  const out: ArticleFull = { ...aCard(a, u), author: a.author, authorRole: a.authorRole, intro: t.intro, sections: t.sections, vote: (u.votes[a.id] || 0) as 0 | 1 | -1, related };
  res.json(out);
});

app.post('/articles/:id/vote', (req, res) => {
  const u = me(req)!; const a = db.article(Number(req.params.id));
  if (!a) return res.status(404).json({ error: 'not found' });
  const v = req.body?.v === -1 ? -1 : 1;
  const prev = u.votes[a.id];
  if (prev === 1) a.votes.up--; if (prev === -1) a.votes.down--;
  u.votes[a.id] = v; if (v === 1) a.votes.up++; else a.votes.down++;
  save();
  res.json({ vote: v });
});

// ---------- Qisqa videolar ----------
function vView(v: Video, u: User, premium: boolean): VideoView {
  const t = pick(v.tr, u.lang)!;
  const answer = u.quiz[v.id];
  const locked = !v.free && !premium;
  return {
    id: v.id, cat: v.cat, ep: v.ep, free: v.free, locked, color: v.color,
    src: locked ? undefined : v.src, poster: v.poster,
    title: t.title, topic: t.topic, sub1: t.sub1, sub2: t.sub2, q: t.q, opts: t.opts,
    likes: v.likes, liked: u.likedVideos.includes(v.id), saved: u.savedVideos.includes(v.id),
    answer, ok: answer === undefined ? undefined : t.ok,
  };
}

app.get('/videos', (req, res) => {
  const u = me(req)!; const prem = isPremium(u); const cat = req.query.cat as string | undefined;
  const saved = req.query.saved === '1';
  res.json(db.d.videos
    .filter(v => v.active && (!cat || v.cat === cat) && (!saved || u.savedVideos.includes(v.id)))
    .sort((a, b) => a.order - b.order)
    .map(v => vView(v, u, prem)));
});

app.post('/videos/:id/view', (req, res) => {
  const v = db.video(Number(req.params.id)); if (!v) return res.status(404).json({ error: 'not found' });
  v.views++; save(); res.json({ ok: true });
});

app.post('/videos/:id/like', (req, res) => {
  const u = me(req)!; const v = db.video(Number(req.params.id)); if (!v) return res.status(404).json({ error: 'not found' });
  if (u.likedVideos.includes(v.id)) { u.likedVideos = u.likedVideos.filter(x => x !== v.id); v.likes = Math.max(0, v.likes - 1); }
  else { u.likedVideos.push(v.id); v.likes++; }
  save(); res.json({ liked: u.likedVideos.includes(v.id), likes: v.likes });
});

app.post('/videos/:id/save', (req, res) => {
  const u = me(req)!; const v = db.video(Number(req.params.id)); if (!v) return res.status(404).json({ error: 'not found' });
  u.savedVideos = u.savedVideos.includes(v.id) ? u.savedVideos.filter(x => x !== v.id) : [...u.savedVideos, v.id];
  save(); res.json({ saved: u.savedVideos.includes(v.id) });
});

// Quiz: bir marta javob beriladi, to'g'ri bo'lsa +5 XP
app.post('/videos/:id/answer', (req, res) => {
  const u = me(req)!; const v = db.video(Number(req.params.id)); if (!v) return res.status(404).json({ error: 'not found' });
  if (!v.free && !isPremium(u)) return res.status(402).json({ error: 'premium' });
  const t = pick(v.tr, u.lang)!;
  const i = Number(req.body?.i);
  if (!(i >= 0 && i < t.opts.length)) return res.status(400).json({ error: 'answer' });
  let gained = 0;
  if (u.quiz[v.id] === undefined) { u.quiz[v.id] = i; if (i === t.ok) { u.xp += 5; gained = 5; } save(); }
  res.json({ answer: u.quiz[v.id], ok: t.ok, correct: u.quiz[v.id] === t.ok, gained, xp: u.xp });
});

// ---------- Juft ----------
app.post('/partner/join', (req, res) => {
  const u = me(req)!; const code = String(req.body?.code || '').trim();
  const other = db.userByInvite(code);
  if (!other || other.id === u.id) return res.status(404).json({ error: 'code' });
  if (other.partnerId || u.partnerId) return res.status(409).json({ error: 'taken' });
  linkPartners(u, other);
  res.json(meView(u));
});
app.post('/partner/unlink', (req, res) => { const u = me(req)!; unlinkPartner(u); res.json(meView(u)); });

// Kunlik juft savoli: javoblar ikkovingiz javob bergach ochiladi
app.get('/daily', (req, res) => res.json(dailyView(me(req)!)));
app.post('/daily', (req, res) => {
  const u = me(req)!;
  if (!u.partnerId) return res.status(403).json({ error: 'no partner' });
  const answer = String(req.body?.answer || '').trim().slice(0, 500);
  if (!answer) return res.status(400).json({ error: 'empty' });
  u.daily[dayKey(u.tzOffset)] = answer; save();
  res.json(dailyView(u));
});
function dailyView(u: User): DailyView {
  const date = dayKey(u.tzOffset);
  const qs = DAILY_QUESTIONS[u.lang];
  const idx = Math.floor(new Date(date).getTime() / 86_400_000) % qs.length;
  const p = u.partnerId ? db.user(u.partnerId) : undefined;
  const mine = u.daily[date];
  const theirs = p?.daily[date];
  return { date, question: qs[idx], mine, partner: mine && theirs ? theirs : undefined, partnerAnswered: !!theirs, locked: !p };
}

// ---------- To'lov (Telegram Stars) ----------
app.get('/plans', (_req, res) => {
  res.json((Object.keys(config.plans) as PlanId[]).map(id => ({ id, ...config.plans[id] })));
});

app.post('/payments/invoice', async (req, res) => {
  const u = me(req)!; const plan = req.body?.plan as PlanId;
  const cfg = config.plans[plan];
  if (!cfg) return res.status(400).json({ error: 'plan' });
  const pay = { id: db.nextId('payment'), userId: u.id, plan, stars: cfg.stars, status: 'pending' as const, createdAt: new Date().toISOString(), dev: !config.botToken };
  db.d.payments.push(pay); save();
  if (!config.botToken) return res.json({ paymentId: pay.id, dev: true });
  try {
    const link = await createStarsInvoice(pay.id, plan, cfg.stars, u.lang);
    res.json({ paymentId: pay.id, invoiceLink: link });
  } catch (e: any) {
    console.error('[invoice]', e?.message);
    res.status(502).json({ error: 'invoice' });
  }
});

// Faqat DEV: Telegram'siz to'lovni "tasdiqlash"
app.post('/payments/dev-confirm', (req, res) => {
  if (!config.devMode || config.botToken) return res.status(404).json({ error: 'not found' });
  const u = me(req)!; const pay = db.d.payments.find(p => p.id === Number(req.body?.paymentId) && p.userId === u.id);
  if (!pay || pay.status !== 'pending') return res.status(404).json({ error: 'payment' });
  pay.status = 'paid'; pay.chargeId = 'dev_' + pay.id;
  grantPremium(u, config.plans[pay.plan].days, pay.plan);
  res.json(meView(u));
});
