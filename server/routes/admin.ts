import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { Router } from 'express';
import type { Article, Broadcast, Position, Video } from '../../shared/types';
import { KINDS } from '../../shared/types';
import { issueToken, requireAdmin } from '../auth';
import { broadcastMessage, refundStars } from '../bot';
import { config } from '../config';
import { db, save } from '../db';
import { dayKey, deleteUser, grantPremium, isPremium } from '../users';

export const admin = Router();

admin.post('/login', (req, res) => {
  const pass = String(req.body?.password || '');
  const a = Buffer.from(pass); const b = Buffer.from(config.adminPassword);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return res.status(401).json({ error: 'password' });
  res.json({ token: issueToken('admin', 8 * 3600) });
});

admin.use(requireAdmin);

// ---------- Statistika ----------
admin.get('/stats', (req, res) => {
  const days = Number(req.query.days || 7);
  const since = Date.now() - days * 86_400_000;
  const users = db.d.users;
  const paid = db.d.payments.filter(p => p.status === 'paid');
  const today = (u: (typeof users)[number]) => u.activeDays.includes(dayKey(u.tzOffset));
  const premium = users.filter(u => u.premiumUntil && new Date(u.premiumUntil) > new Date());
  const byPlan = (pl: string) => premium.filter(u => u.plan === pl).length;
  const cards = db.d.positions.map(p => ({
    id: p.id, kind: p.kind, num: p.num, name: p.tr.uz?.name || p.tr.en?.name || '', active: p.active, premium: p.premium,
    opened: users.filter(u => u.opened.includes(p.id)).length, done: users.filter(u => u.done.includes(p.id)).length,
    fav: users.filter(u => u.fav.includes(p.id)).length,
  })).sort((a, b) => b.opened - a.opened || b.done - a.done);
  const sum = (list: typeof cards, k: 'opened' | 'done' | 'fav') => list.reduce((s, c) => s + c[k], 0);
  const kinds = KINDS.map(kind => {
    const list = cards.filter(c => c.kind === kind);
    const active = list.filter(c => c.active);
    return { kind, active: active.length, free: active.filter(c => !c.premium).length, drafts: list.length - active.length, opened: sum(list, 'opened'), done: sum(list, 'done'), fav: sum(list, 'fav') };
  });
  const videos = db.d.videos.map(v => ({ id: v.id, cat: v.cat, title: v.tr.uz?.title || v.tr.en?.title || '', views: v.views, likes: v.likes, answers: users.filter(u => u.quiz[v.id] !== undefined).length }));
  res.json({
    users: users.length,
    newUsers: users.filter(u => new Date(u.createdAt).getTime() > since).length,
    activeToday: users.filter(today).length,
    couples: users.filter(u => u.partnerId).length / 2,
    premium: premium.length,
    premiumYear: byPlan('year'), premiumMonth: byPlan('month'), premiumDay: byPlan('day'),
    revenue: paid.filter(p => new Date(p.createdAt).getTime() > since).reduce((s, p) => s + p.stars, 0),
    revenueAll: paid.reduce((s, p) => s + p.stars, 0),
    kinds, topCards: { all: cards.slice(0, 5), ...Object.fromEntries(KINDS.map(k => [k, cards.filter(c => c.kind === k).slice(0, 5)])) },
    topVideos: videos.sort((a, b) => b.views - a.views).slice(0, 5),
    recentPayments: db.d.payments.slice(-8).reverse().map(p => ({ ...p, user: db.user(p.userId)?.username || db.user(p.userId)?.firstName || String(p.userId) })),
    botConnected: !!config.botToken, devMode: config.devMode,
  });
});

// Admin har doim to'liq yozuvni yuboradi, JSON esa bo'sh (undefined) maydonni tushirib qoldiradi:
// kelmagan ixtiyoriy maydon tozalangan hisoblanadi
function replaceWith<T extends object>(target: T, next: Partial<T>, optional: (keyof T)[]) {
  Object.assign(target, next);
  for (const k of optional) if (next[k] === undefined || next[k] === null) delete target[k];
}

// ---------- Qo'llanma CRUD (pozalar, o'pish, quchoqlash) ----------
admin.get('/positions', (_req, res) => res.json([...db.d.positions].sort((a, b) => KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind) || a.num - b.num)));
admin.post('/positions', (req, res) => {
  const b = req.body as Partial<Position>;
  const kind = b.kind && KINDS.includes(b.kind) ? b.kind : 'position';
  const p: Position = {
    id: db.nextId('position'), kind, num: b.num ?? Math.max(0, ...db.d.positions.filter(x => x.kind === kind).map(x => x.num)) + 1,
    level: b.level || 'beginner', place: b.place || 'bedroom', mood: b.mood || 'romantic', effort: b.effort || 'low',
    premium: b.premium ?? false, active: b.active ?? false, rot: b.rot ?? Math.round(Math.random() * 180 - 90),
    duration: b.duration ?? (kind === 'position' ? undefined : 10),
    image: b.image, event: b.event, tr: b.tr || { uz: { name: kind === 'position' ? 'Yangi poza' : "Yangi qo'llanma", desc: '', steps: [], tip: '' } }, createdAt: new Date().toISOString(),
  };
  db.d.positions.push(p); save(); res.json(p);
});
admin.put('/positions/:id', (req, res) => {
  const p = db.position(Number(req.params.id));
  if (!p) return res.status(404).json({ error: 'not found' });
  const { id: _i, createdAt: _c, ...rest } = req.body as Position;
  if (rest.kind && !KINDS.includes(rest.kind)) return res.status(400).json({ error: 'kind' });
  replaceWith(p, rest, ['image', 'event', 'duration', 'videoId']); save(); res.json(p);
});
admin.delete('/positions/:id', (req, res) => {
  const id = Number(req.params.id);
  db.d.positions = db.d.positions.filter(p => p.id !== id);
  db.d.users.forEach(u => { u.opened = u.opened.filter(x => x !== id); u.done = u.done.filter(x => x !== id); u.fav = u.fav.filter(x => x !== id); u.recent = u.recent.filter(x => x !== id); });
  save(); res.json({ ok: true });
});

// Rasm yuklash (abstrakt SVG/PNG). JSON ichida dataURL keladi.
admin.post('/upload', (req, res) => {
  const m = String(req.body?.dataUrl || '').match(/^data:image\/(png|jpeg|webp|svg\+xml);base64,(.+)$/);
  if (!m) return res.status(400).json({ error: 'format' });
  const ext = m[1] === 'svg+xml' ? 'svg' : m[1] === 'jpeg' ? 'jpg' : m[1];
  const name = crypto.randomUUID() + '.' + ext;
  fs.mkdirSync(config.uploadsDir, { recursive: true });
  fs.writeFileSync(path.join(config.uploadsDir, name), Buffer.from(m[2], 'base64'));
  res.json({ url: '/uploads/' + name });
});

// ---------- Maqolalar CRUD ----------
admin.get('/articles', (_req, res) => res.json(db.d.articles));
admin.post('/articles', (req, res) => {
  const b = req.body as Partial<Article>;
  const a: Article = {
    id: db.nextId('article'), section: b.section || 'both', author: b.author || '[Muallif]', authorRole: b.authorRole || '',
    minutes: b.minutes || 5, color: b.color || '#FFC96B', status: 'draft',
    tr: b.tr || { uz: { title: 'Yangi maqola', sub: '', intro: '', sections: [] } }, votes: { up: 0, down: 0 }, reads: 0, createdAt: new Date().toISOString(),
  };
  db.d.articles.push(a); save(); res.json(a);
});
admin.put('/articles/:id', (req, res) => {
  const a = db.article(Number(req.params.id));
  if (!a) return res.status(404).json({ error: 'not found' });
  const { id: _i, createdAt: _c, votes: _v, reads: _r, ...rest } = req.body as Article;
  Object.assign(a, rest); save(); res.json(a);
});
admin.delete('/articles/:id', (req, res) => {
  db.d.articles = db.d.articles.filter(a => a.id !== Number(req.params.id)); save(); res.json({ ok: true });
});

// ---------- Qisqa videolar CRUD ----------
admin.get('/videos', (_req, res) => res.json([...db.d.videos].sort((a, b) => a.order - b.order)));
admin.post('/videos', (req, res) => {
  const b = req.body as Partial<Video>;
  const v: Video = {
    id: db.nextId('video'), order: b.order ?? Math.max(0, ...db.d.videos.map(x => x.order)) + 1,
    cat: b.cat || 'both', ep: b.ep || '', free: b.free ?? false, active: b.active ?? false, color: b.color || '#2B1F3D',
    src: b.src, poster: b.poster,
    tr: b.tr || { uz: { title: 'Yangi video', topic: '', sub1: '', sub2: '', q: '', opts: ['', '', ''], ok: 0 } },
    likes: 0, views: 0, createdAt: new Date().toISOString(),
  };
  db.d.videos.push(v); save(); res.json(v);
});
admin.put('/videos/:id', (req, res) => {
  const v = db.video(Number(req.params.id));
  if (!v) return res.status(404).json({ error: 'not found' });
  const { id: _i, createdAt: _c, likes: _l, views: _v, ...rest } = req.body as Video;
  replaceWith(v, rest, ['src', 'poster']); save(); res.json(v);
});
admin.delete('/videos/:id', (req, res) => {
  const id = Number(req.params.id);
  db.d.videos = db.d.videos.filter(v => v.id !== id);
  db.d.positions.forEach(p => { if (p.videoId === id) delete p.videoId; });
  db.d.users.forEach(u => { u.likedVideos = u.likedVideos.filter(x => x !== id); u.savedVideos = u.savedVideos.filter(x => x !== id); delete u.quiz[id]; });
  save(); res.json({ ok: true });
});

// Video fayl yuklash: tanasi xom bayt (Content-Type: video/mp4 | video/webm | video/quicktime), 300 MB gacha
const VIDEO_EXT: Record<string, string> = { 'video/mp4': 'mp4', 'video/webm': 'webm', 'video/quicktime': 'mov' };
admin.post('/upload-video', express.raw({ type: Object.keys(VIDEO_EXT), limit: '300mb' }), (req, res) => {
  const ext = VIDEO_EXT[(req.headers['content-type'] || '').split(';')[0]];
  if (!ext || !Buffer.isBuffer(req.body) || !req.body.length) return res.status(400).json({ error: 'format' });
  const name = crypto.randomUUID() + '.' + ext;
  fs.mkdirSync(config.uploadsDir, { recursive: true });
  fs.writeFileSync(path.join(config.uploadsDir, name), req.body);
  res.json({ url: '/uploads/' + name, size: req.body.length });
});

// ---------- Foydalanuvchilar ----------
admin.get('/users', (req, res) => {
  const q = String(req.query.q || '').toLowerCase();
  const kindOf = new Map(db.d.positions.map(p => [p.id, p.kind]));
  const count = (ids: number[], kind: string) => ids.filter(id => kindOf.get(id) === kind).length;
  const list = db.d.users
    .filter(u => !q || [u.firstName, u.username, String(u.id)].some(s => s?.toLowerCase().includes(q)))
    .sort((a, b) => b.lastSeen.localeCompare(a.lastSeen))
    .map(u => {
      const p = u.partnerId ? db.user(u.partnerId) : undefined;
      return {
        id: u.id, firstName: u.firstName, username: u.username, lang: u.lang, partner: p ? (p.username ? '@' + p.username : p.firstName) : null,
        premium: isPremium(u), premiumUntil: u.premiumUntil, plan: u.plan, streak: u.activeDays.length, lastSeen: u.lastSeen, blocked: u.blocked,
        opened: u.opened.length, done: u.done.length, kinds: KINDS.map(kind => ({ kind, opened: count(u.opened, kind), done: count(u.done, kind) })), createdAt: u.createdAt,
      };
    });
  res.json(list);
});
admin.patch('/users/:id', (req, res) => {
  const u = db.user(Number(req.params.id));
  if (!u) return res.status(404).json({ error: 'not found' });
  if (typeof req.body?.premiumDays === 'number') grantPremium(u, req.body.premiumDays);
  if (req.body?.removePremium) { u.premiumUntil = undefined; u.plan = undefined; }
  if (typeof req.body?.blocked === 'boolean') u.blocked = req.body.blocked;
  save(); res.json({ ok: true });
});
admin.delete('/users/:id', (req, res) => { deleteUser(Number(req.params.id)); res.json({ ok: true }); });

// ---------- To'lovlar ----------
admin.get('/payments', (_req, res) => {
  res.json([...db.d.payments].reverse().map(p => ({ ...p, user: db.user(p.userId)?.username || db.user(p.userId)?.firstName || String(p.userId) })));
});
admin.post('/payments/:id/refund', async (req, res) => {
  const p = db.d.payments.find(x => x.id === Number(req.params.id));
  if (!p || p.status !== 'paid') return res.status(400).json({ error: 'status' });
  try {
    if (config.botToken && p.chargeId && !p.dev) await refundStars(p.userId, p.chargeId);
    p.status = 'refunded';
    const u = db.user(p.userId); if (u) { u.premiumUntil = undefined; u.plan = undefined; }
    save(); res.json(p);
  } catch (e: any) { res.status(502).json({ error: e?.message || 'refund' }); }
});

// ---------- Bot orqali xabar ----------
admin.get('/broadcasts', (_req, res) => res.json([...db.d.broadcasts].reverse()));
admin.post('/broadcast', async (req, res) => {
  const segment = (req.body?.segment || 'all') as Broadcast['segment'];
  const text = req.body?.text || {};
  if (!text.uz && !text.ru && !text.en) return res.status(400).json({ error: 'text' });
  const now = Date.now();
  const targets = db.d.users.filter(u => !u.blocked && u.settings.notifications).filter(u =>
    segment === 'premium' ? isPremium(u) : segment === 'inactive3' ? now - new Date(u.lastSeen).getTime() > 3 * 86_400_000 : true);
  let sent = 0, failed = 0;
  const dryRun = !config.botToken;
  for (const u of targets) {
    const msg = text[u.lang] || text.uz || text.en || text.ru;
    if (dryRun) { console.log(`[broadcast:dry] -> ${u.id} (${u.lang}): ${msg}`); sent++; continue; }
    try { await broadcastMessage(u.id, msg); sent++; } catch { failed++; }
    await new Promise(r => setTimeout(r, 40)); // Telegram limitlariga rioya
  }
  const b: Broadcast = { id: db.nextId('broadcast'), segment, text, sent, failed, dryRun, createdAt: new Date().toISOString() };
  db.d.broadcasts.push(b); save();
  res.json(b);
});
