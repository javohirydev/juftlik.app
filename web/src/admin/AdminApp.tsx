import { useCallback, useEffect, useState } from 'react';
import type { Article, ArticleText, Broadcast, Effort, Kind, Lang, Level, Mood, Payment, Place, Position, PositionText, Section, Video, VideoCat, VideoText } from '../../../shared/types';
import { KINDS, LANGS } from '../../../shared/types';
import { PosArt } from '../components/Icons';

// ---------- API ----------
let token = sessionStorage.getItem('yaqin.admin') || '';
async function call<T>(method: string, path: string, body?: unknown): Promise<T> {
  const r = await fetch('/api/admin' + path, { method, headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` }, body: body === undefined ? undefined : JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  if (r.status === 401 && path !== '/login') { sessionStorage.removeItem('yaqin.admin'); location.reload(); }
  if (!r.ok) throw new Error(d.error || 'error');
  return d as T;
}

const LVL: Record<Level, string> = { beginner: "Boshlang'ich", intermediate: "O'rta", advanced: 'Tajribali', special: 'Maxsus (tadbir)' };
const KIND: Record<Kind, string> = { position: 'Pozalar', kiss: "O'pish", hug: 'Quchoqlash' };
const PLACE: Record<Place, string> = { bedroom: 'Yotoqxonada', bath: 'Hammomda', travel: 'Sayohatda', quiet: 'Sokin kecha' };
const MOOD: Record<Mood, string> = { romantic: 'Romantik', playful: "O'yinqaroq", rhythmic: 'Ritmli', calm: 'Sokin' };
const EFFORT: Record<Effort, string> = { low: 'Kam', medium: "O'rtacha", high: "Ko'p" };
const SEC: Record<Section, string> = { men: 'Erkaklar uchun', women: 'Ayollar uchun', both: 'Juftlik' };
const LANG_LABEL: Record<Lang, string> = { uz: "O'zbekcha", ru: 'Русский', en: 'English' };
const PLAN: Record<string, string> = { year: 'Yillik', month: 'Oylik', day: '1 kunlik' };
const fmt = (n: number) => n.toLocaleString('ru-RU');
const date = (s?: string) => (s ? new Date(s).toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' }) : '—');

function Sw({ on, set, label }: { on: boolean; set(v: boolean): void; label: string }) {
  return <label className="row" style={{ justifyContent: 'space-between' }}><span style={{ fontWeight: 600 }}>{label}</span>
    <button type="button" className="sw" role="switch" aria-checked={on} aria-label={label} onClick={() => set(!on)} style={{ background: on ? '#C2412B' : '#D9D3DF' }}><i style={{ left: on ? 23 : 3 }} /></button></label>;
}
function LangTabs({ lang, set, has }: { lang: Lang; set(l: Lang): void; has(l: Lang): boolean }) {
  return <div className="tabs">{LANGS.map(l => <button key={l} type="button" className={l === lang ? 'on' : ''} onClick={() => set(l)}>{LANG_LABEL[l]}{!has(l) && ' · yo\'q'}</button>)}</div>;
}

function LangBadges({ has }: { has(l: Lang): boolean }) {
  return <div className="row" style={{ gap: 4 }}>{LANGS.map(l => <span key={l} className={'badge ' + (has(l) ? 'ok' : 'bad')}>{l.toUpperCase()}</span>)}</div>;
}

// ---------- Login ----------
function Login({ onOk }: { onOk(): void }) {
  const [p, setP] = useState(''); const [err, setErr] = useState('');
  const go = async (e: React.FormEvent) => {
    e.preventDefault(); setErr('');
    try { const r = await call<{ token: string }>('POST', '/login', { password: p }); token = r.token; sessionStorage.setItem('yaqin.admin', token); onOk(); }
    catch { setErr("Parol noto'g'ri"); }
  };
  return <div className="login"><form className="box" onSubmit={go}>
    <div className="h" style={{ fontSize: 20, fontWeight: 700 }}>Juftlik.app <span style={{ color: '#C2412B', fontSize: 13 }}>admin</span></div>
    <label className="field"><span>Parol</span><input className="in" type="password" value={p} onChange={e => setP(e.target.value)} autoFocus /></label>
    {err && <div style={{ color: '#B42318' }}>{err}</div>}
    <button className="btn primary" style={{ justifyContent: 'center' }}>Kirish</button>
    <div className="muted" style={{ fontSize: 12 }}>Parol .env dagi ADMIN_PASSWORD (local default: admin)</div>
  </form></div>;
}

// ---------- Dashboard ----------
function Dashboard() {
  const [range, setRange] = useState(7);
  const [topKind, setTopKind] = useState<Kind | 'all'>('all');
  const [s, setS] = useState<any>(null);
  useEffect(() => { call('GET', `/stats?days=${range}`).then(setS); }, [range]);
  if (!s) return null;
  const prem = s.premium || 1;
  return <>
    <div className="head"><div><h1>Boshqaruv paneli</h1><p>{s.devMode ? 'DEV rejim: bot ulanmagan, to\'lovlar sinov' : 'Bot ulangan'}</p></div>
      <div className="tabs darkOn">{[[1, 'Bugun'], [7, '7 kun'], [30, '30 kun']].map(([d, l]) => <button key={d} className={range === d ? 'on' : ''} onClick={() => setRange(d as number)}>{l}</button>)}</div></div>
    <div className="kpis">
      <div className="box kpi"><small>Foydalanuvchilar</small><b>{fmt(s.users)}</b><small>+{s.newUsers} shu davrda</small></div>
      <div className="box kpi"><small>Bugun faol</small><b>{fmt(s.activeToday)}</b><small>Ulangan juftlar: {s.couples}</small></div>
      <div className="box kpi"><small>Premium obunalar</small><b>{fmt(s.premium)}</b><small>Yillik {Math.round(s.premiumYear / prem * 100)}% · Oylik {Math.round(s.premiumMonth / prem * 100)}%</small></div>
      <div className="box kpi"><small>Daromad (Stars)</small><b>{fmt(s.revenue)}</b><small>Jami: {fmt(s.revenueAll)}</small></div>
    </div>
    <div className="grid2" style={{ alignItems: 'start' }}>
      <div className="box scroll"><div className="boxTitle">Qo'llanma bo'limlari</div>
        <table><thead><tr><th>Bo'lim</th><th>Faol kartalar</th><th>Ochildi</th><th>Bajarildi</th><th>Sevimli</th></tr></thead>
          <tbody>{s.kinds.map((k: any) => <tr key={k.kind}><td><b>{KIND[k.kind as Kind]}</b></td><td>{k.active} <span className="muted">({k.free} bepul{k.drafts ? `, ${k.drafts} qoralama` : ''})</span></td><td>{fmt(k.opened)}</td><td>{fmt(k.done)}</td><td>{fmt(k.fav)}</td></tr>)}</tbody></table></div>
      <div className="box scroll"><div className="boxTitle">Eng ko'p ko'rilgan videolar</div>
        <table><thead><tr><th>Video</th><th>Bo'lim</th><th>Ko'rildi</th><th>Like</th><th>Javoblar</th></tr></thead>
          <tbody>{s.topVideos.length === 0 && <tr><td colSpan={5} className="muted">Hozircha video yo'q</td></tr>}
            {s.topVideos.map((v: any) => <tr key={v.id}><td>{v.title}</td><td>{VCAT[v.cat as VideoCat]}</td><td>{fmt(v.views)}</td><td>{fmt(v.likes)}</td><td>{fmt(v.answers)}</td></tr>)}</tbody></table></div>
      <div className="box scroll"><div className="boxTitle">Eng ko'p ochilgan kartalar</div>
        <div className="tabs" style={{ margin: '6px 14px' }}>{(['all', ...KINDS] as const).map(k => <button key={k} className={topKind === k ? 'on' : ''} onClick={() => setTopKind(k)}>{k === 'all' ? 'Hammasi' : KIND[k]}</button>)}</div>
        <table><thead><tr><th>Karta</th><th>Turi</th><th>Ochildi</th><th>Bajarildi</th></tr></thead>
          <tbody>{s.topCards[topKind].map((p: any) => <tr key={p.id}><td><b>{p.num}.</b> {p.name}</td><td>{KIND[p.kind as Kind]}</td><td>{p.opened}</td><td>{p.done}</td></tr>)}</tbody></table></div>
      <div className="box scroll"><div className="boxTitle">So'nggi to'lovlar</div>
        <table><thead><tr><th>Foydalanuvchi</th><th>Tarif</th><th>Stars</th><th>Holat</th></tr></thead>
          <tbody>{s.recentPayments.length === 0 && <tr><td colSpan={4} className="muted">Hozircha to'lov yo'q</td></tr>}
            {s.recentPayments.map((p: any) => <tr key={p.id}><td>@{p.user}</td><td>{PLAN[p.plan]}</td><td>{p.stars}</td><td><PayBadge s={p.status} dev={p.dev} /></td></tr>)}</tbody></table></div>
    </div>
  </>;
}
const PayBadge = ({ s, dev }: { s: Payment['status']; dev?: boolean }) =>
  <span className={'badge ' + (s === 'paid' ? 'ok' : s === 'refunded' ? 'bad' : 'warn')}>{s === 'paid' ? "To'landi" : s === 'refunded' ? 'Qaytarildi' : 'Kutilmoqda'}{dev ? ' · test' : ''}</span>;

// ---------- Qo'llanma (pozalar, o'pish, quchoqlash) ----------
type CardFilter = 'all' | Level | 'free' | 'premium' | 'draft';
const FILTER: Record<CardFilter, string> = { all: 'Hammasi', ...LVL, free: 'Bepul', premium: 'Premium', draft: 'Qoralama' };
const filtersFor = (k: Kind): CardFilter[] => (k === 'position' ? ['all', 'beginner', 'intermediate', 'advanced', 'special', 'draft'] : ['all', 'free', 'premium', 'draft']);
const matches = (p: Position, f: CardFilter) => f === 'all' || (f === 'free' ? !p.premium : f === 'premium' ? p.premium : f === 'draft' ? !p.active : p.level === f);

const emptyPT = (): PositionText => ({ name: '', desc: '', steps: [], tip: '' });

function Positions({ toast }: { toast(s: string): void }) {
  const [list, setList] = useState<Position[]>([]);
  const [kind, setKind] = useState<Kind>('position');
  const [filter, setFilter] = useState<CardFilter>('all');
  const [edit, setEdit] = useState<Position | null>(null);
  const [videos, setVideos] = useState<Video[]>([]);
  useEffect(() => { call<Video[]>('GET', '/videos').then(setVideos); }, []);
  const [lang, setLang] = useState<Lang>('uz');
  const load = useCallback(() => call<Position[]>('GET', '/positions').then(setList), []);
  useEffect(() => { load(); }, [load]);

  const create = async () => { const p = await call<Position>('POST', '/positions', { kind }); await load(); setEdit(p); setLang('uz'); };
  const saveIt = async () => { if (!edit) return; await call('PUT', `/positions/${edit.id}`, edit); await load(); toast('Saqlandi'); };
  const remove = async () => { if (!edit || !confirm(`"${edit.tr.uz?.name}" o'chirilsinmi?`)) return; await call('DELETE', `/positions/${edit.id}`); setEdit(null); load(); };
  const tr = edit ? (edit.tr[lang] || emptyPT()) : emptyPT();
  const setTr = (patch: Partial<PositionText>) => edit && setEdit({ ...edit, tr: { ...edit.tr, [lang]: { ...tr, ...patch } } });
  const upload = async (f?: File) => {
    if (!f || !edit) return;
    const dataUrl = await readDataUrl(f);
    const { url } = await call<{ url: string }>('POST', '/upload', { dataUrl }); setEdit({ ...edit, image: url });
  };
  const shown = list.filter(p => p.kind === kind && matches(p, filter));

  return <>
    <div className="head"><div><h1>Qo'llanma</h1><p>{KINDS.map(k => `${KIND[k]}: ${list.filter(p => p.kind === k).length}`).join(' · ')} · 3 tilda</p></div><button className="btn primary" onClick={create}>+ {kind === 'position' ? 'Yangi poza' : "Yangi qo'llanma"}</button></div>
    <div className="tabs darkOn">{KINDS.map(k => <button key={k} className={kind === k ? 'on' : ''} onClick={() => { setKind(k); setFilter('all'); setEdit(null); }}>{KIND[k]}</button>)}</div>
    <div className="tabs darkOn">{filtersFor(kind).map(f => <button key={f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>{FILTER[f]}</button>)}</div>
    <div className="split">
      <div className="box scroll"><table><thead><tr><th>№</th><th>Nomi</th>{kind === 'position' ? <th>Daraja</th> : <><th>Vaqti</th><th>Video</th></>}<th>Tarjimalar</th><th>Kirish</th><th>Holat</th></tr></thead>
        <tbody>{shown.length === 0 && <tr><td colSpan={7} className="muted">Bu yerda karta yo'q</td></tr>}
          {shown.map(p => <tr key={p.id} className={'click' + (edit?.id === p.id ? ' sel' : '')} onClick={() => { setEdit(structuredClone(p)); }}>
          <td><b>{p.num}</b></td>
          <td><div className="row"><div className="art">{p.image ? <img src={p.image} alt="" width={48} /> : <PosArt rot={p.rot} size={48} />}</div>{p.tr.uz?.name || p.tr.en?.name}</div></td>
          {kind === 'position' ? <td>{LVL[p.level]}</td> : <><td style={{ whiteSpace: 'nowrap' }}>{p.duration ? `${p.duration} son` : '—'}</td><td>{videos.some(v => v.id === p.videoId) ? <span className="badge ok">Bor</span> : <span className="muted">Yo'q</span>}</td></>}
          <td><LangBadges has={l => !!p.tr[l]?.name} /></td>
          <td>{p.premium ? 'Premium' : <span className="badge warn">Bepul</span>}</td>
          <td><span className={'badge ' + (p.active ? 'ok' : '')}>{p.active ? 'Faol' : 'Qoralama'}</span></td>
        </tr>)}</tbody></table></div>
      {edit ? <div className="box form">
        <div className="row" style={{ justifyContent: 'space-between' }}><b className="h">Tahrirlash: {edit.tr.uz?.name || 'yangi'}</b><span className="badge">№ {edit.num}</span></div>
        <div className="row"><div className="art" style={{ width: 90, height: 90 }}>{edit.image ? <img src={edit.image} alt="" width={84} /> : <PosArt rot={edit.rot} size={84} />}</div>
          <div className="col" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label className="btn" style={{ cursor: 'pointer' }}>Rasmni almashtirish<input type="file" accept="image/png,image/svg+xml,image/webp,image/jpeg" hidden onChange={e => upload(e.target.files?.[0])} /></label>
            <span className="muted" style={{ fontSize: 12 }}>SVG yoki PNG, abstrakt uslubda (aniq tasvir taqiqlanadi)</span>
            {edit.image && <button className="btn" onClick={() => setEdit({ ...edit, image: undefined })}>Standart tasvir</button>}
          </div></div>
        {!edit.image && <label className="field"><span>Tasvir burchagi: {edit.rot}°</span><input type="range" min={-270} max={270} value={edit.rot} onChange={e => setEdit({ ...edit, rot: Number(e.target.value) })} /></label>}
        <LangTabs lang={lang} set={setLang} has={l => !!edit.tr[l]?.name} />
        <label className="field"><span>Nomi</span><input className="in" value={tr.name} onChange={e => setTr({ name: e.target.value })} /></label>
        <label className="field"><span>Tavsif</span><textarea className="in" value={tr.desc} onChange={e => setTr({ desc: e.target.value })} /></label>
        <label className="field"><span>Qadamlar (har biri yangi qatorda)</span><textarea className="in" value={tr.steps.join('\n')} onChange={e => setTr({ steps: e.target.value.split('\n') })} /></label>
        <label className="field"><span>Maslahat</span><input className="in" value={tr.tip} onChange={e => setTr({ tip: e.target.value })} /></label>
        <div className="grid2">
          <label className="field"><span>№ (karta raqami)</span><input className="in" type="number" value={edit.num} onChange={e => setEdit({ ...edit, num: Number(e.target.value) })} /></label>
          <label className="field"><span>Daraja</span><select className="in" value={edit.level} onChange={e => setEdit({ ...edit, level: e.target.value as Level })}>{Object.entries(LVL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          {edit.kind === 'position' ? <label className="field"><span>G'ildirak toifasi</span><select className="in" value={edit.place} onChange={e => setEdit({ ...edit, place: e.target.value as Place })}>{Object.entries(PLACE).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
            : <label className="field"><span>Davomiyligi (soniya)</span><input className="in" type="number" min={1} value={edit.duration ?? ''} onChange={e => setEdit({ ...edit, duration: Number(e.target.value) || undefined })} /></label>}
          <label className="field"><span>Kayfiyat</span><select className="in" value={edit.mood} onChange={e => setEdit({ ...edit, mood: e.target.value as Mood })}>{Object.entries(MOOD).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          {edit.kind === 'position' && <label className="field"><span>Kuch</span><select className="in" value={edit.effort} onChange={e => setEdit({ ...edit, effort: e.target.value as Effort })}>{Object.entries(EFFORT).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>}
          {edit.kind !== 'position' && <label className="field"><span>Video</span><select className="in" value={edit.videoId || ''} onChange={e => setEdit({ ...edit, videoId: Number(e.target.value) })}><option value="">Yo'q</option>{videos.filter(v => v.cat === edit.kind || v.id === edit.videoId).map(v => <option key={v.id} value={v.id}>{v.tr.uz?.title || v.tr.en?.title}</option>)}</select></label>}
          {edit.level === 'special' && <label className="field"><span>Tadbir nomi</span><input className="in" value={edit.event || ''} onChange={e => setEdit({ ...edit, event: e.target.value })} /></label>}
        </div>
        <Sw label="Faqat Premium uchun" on={edit.premium} set={v => setEdit({ ...edit, premium: v })} />
        <Sw label="Ilovada ko'rinadi" on={edit.active} set={v => setEdit({ ...edit, active: v })} />
        <div className="row"><button className="btn primary" onClick={saveIt}>Saqlash</button><button className="btn" onClick={() => setEdit(null)}>Bekor qilish</button><span style={{ flex: 1 }} /><button className="btn danger" onClick={remove}>O'chirish</button></div>
      </div> : <div className="box form muted">Tahrirlash uchun jadvaldan kartani tanlang.</div>}
    </div>
  </>;
}

// ---------- Maqolalar ----------
const emptyAT = (): ArticleText => ({ title: '', sub: '', intro: '', sections: [] });
const COLORS = ['#7FB8E8', '#7FD1C1', '#FFC96B', '#F2A7C3', '#B79CFF', '#FF7A59'];

function Articles({ toast }: { toast(s: string): void }) {
  const [list, setList] = useState<Article[]>([]);
  const [tab, setTab] = useState<Section>('men');
  const [edit, setEdit] = useState<Article | null>(null);
  const [lang, setLang] = useState<Lang>('uz');
  const load = useCallback(() => call<Article[]>('GET', '/articles').then(setList), []);
  useEffect(() => { load(); }, [load]);
  const tr = edit ? (edit.tr[lang] || emptyAT()) : emptyAT();
  const setTr = (patch: Partial<ArticleText>) => edit && setEdit({ ...edit, tr: { ...edit.tr, [lang]: { ...tr, ...patch } } });
  const setSec = (i: number, patch: Partial<{ t: string; b: string }>) => setTr({ sections: tr.sections.map((s, k) => (k === i ? { ...s, ...patch } : s)) });
  const persist = async (status?: Article['status']) => { if (!edit) return; const a = { ...edit, status: status || edit.status }; await call('PUT', `/articles/${a.id}`, a); setEdit(a); await load(); toast(status === 'published' ? 'Nashr qilindi' : 'Saqlandi'); };
  const create = async () => { const a = await call<Article>('POST', '/articles', { section: tab }); await load(); setEdit(a); setLang('uz'); };
  const remove = async () => { if (!edit || !confirm("Maqola o'chirilsinmi?")) return; await call('DELETE', `/articles/${edit.id}`); setEdit(null); load(); };

  return <>
    <div className="head"><div><h1>Maqolalar</h1><p>Ta'lim bo'limi: erkaklar, ayollar va juftlik uchun</p></div><button className="btn primary" onClick={create}>+ Yangi maqola</button></div>
    <div className="tabs darkOn">{(Object.keys(SEC) as Section[]).map(s => <button key={s} className={tab === s ? 'on' : ''} onClick={() => setTab(s)}>{SEC[s]}</button>)}</div>
    <div className="split">
      <div className="box"><table><thead><tr><th>Sarlavha</th><th>Muallif</th><th>O'qish</th><th>O'qildi</th><th>Holat</th></tr></thead>
        <tbody>{list.filter(a => a.section === tab).map(a => <tr key={a.id} className={'click' + (edit?.id === a.id ? ' sel' : '')} onClick={() => setEdit(structuredClone(a))}>
          <td><div className="row"><span style={{ width: 10, height: 36, borderRadius: 4, background: a.color, flex: 'none' }} />{a.tr.uz?.title || a.tr.en?.title}</div></td>
          <td>{a.author}</td><td>{a.minutes} daq</td><td>{a.reads} · +{a.votes.up}/−{a.votes.down}</td>
          <td><span className={'badge ' + (a.status === 'published' ? 'ok' : '')}>{a.status === 'published' ? 'Nashr etilgan' : 'Qoralama'}</span></td></tr>)}</tbody></table></div>
      {edit ? <div className="box form">
        <div className="row" style={{ justifyContent: 'space-between' }}><b className="h">Maqola muharriri</b><span className={'badge ' + (edit.status === 'published' ? 'ok' : '')}>{edit.status === 'published' ? 'Nashr etilgan' : 'Qoralama'}</span></div>
        <LangTabs lang={lang} set={setLang} has={l => !!edit.tr[l]?.title} />
        <label className="field"><span>Sarlavha</span><input className="in" value={tr.title} onChange={e => setTr({ title: e.target.value })} /></label>
        <label className="field"><span>Qisqa tavsif</span><input className="in" value={tr.sub} onChange={e => setTr({ sub: e.target.value })} /></label>
        <div className="grid2">
          <label className="field"><span>Bo'lim</span><select className="in" value={edit.section} onChange={e => setEdit({ ...edit, section: e.target.value as Section })}>{Object.entries(SEC).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          <label className="field"><span>O'qish vaqti (daq)</span><input className="in" type="number" value={edit.minutes} onChange={e => setEdit({ ...edit, minutes: Number(e.target.value) })} /></label>
          <label className="field"><span>Muallif</span><input className="in" value={edit.author} onChange={e => setEdit({ ...edit, author: e.target.value })} /></label>
          <label className="field"><span>Mutaxassisligi</span><input className="in" value={edit.authorRole} onChange={e => setEdit({ ...edit, authorRole: e.target.value })} /></label>
        </div>
        <div className="field"><span>Muqova rangi</span><div className="row">{COLORS.map(c => <button key={c} aria-label={c} onClick={() => setEdit({ ...edit, color: c })} style={{ width: 30, height: 30, borderRadius: 8, background: c, border: edit.color === c ? '3px solid #1A1420' : '1px solid #0002' }} />)}</div></div>
        <label className="field"><span>Kirish matni</span><textarea className="in" value={tr.intro} onChange={e => setTr({ intro: e.target.value })} /></label>
        <div className="field"><span>Bo'limlar</span>
          {tr.sections.map((s, i) => <div key={i} className="box" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div className="row"><b>{i + 1}.</b><input className="in" value={s.t} placeholder="Sarlavha" onChange={e => setSec(i, { t: e.target.value })} /><button className="btn danger" aria-label="O'chirish" onClick={() => setTr({ sections: tr.sections.filter((_, k) => k !== i) })}>×</button></div>
            <textarea className="in" value={s.b} placeholder="Matn" onChange={e => setSec(i, { b: e.target.value })} />
          </div>)}
          <button className="btn" onClick={() => setTr({ sections: [...tr.sections, { t: '', b: '' }] })}>+ Bo'lim qo'shish</button>
        </div>
        <div className="note">Eslatma: tibbiy maqolalarni shifokor tekshirishi kerak. Ilovada har maqola ostida "faqat ma'lumot uchun" ogohlantirishi ko'rsatiladi.</div>
        <div className="row"><button className="btn primary" onClick={() => persist('published')}>Nashr qilish</button><button className="btn" onClick={() => persist('draft')}>Qoralama</button><span style={{ flex: 1 }} /><button className="btn danger" onClick={remove}>O'chirish</button></div>
      </div> : <div className="box form muted">Tahrirlash uchun maqolani tanlang.</div>}
    </div>
  </>;
}

// ---------- Qisqa videolar ----------
const VCAT: Record<VideoCat, string> = { men: 'Erkaklar', women: 'Ayollar', both: 'Hammaga (juftlik)', kiss: "O'pish", hug: 'Quchoqlash' };
const VCOLORS = ['#3A2030', '#1E2C33', '#2B1F3D', '#3A2B1E', '#1F3328'];
const emptyVT = (): VideoText => ({ title: '', topic: '', sub1: '', sub2: '', q: '', opts: ['', '', ''], ok: 0 });

const readDataUrl = (f: File) => new Promise<string>(r => { const fr = new FileReader(); fr.onload = () => r(String(fr.result)); fr.readAsDataURL(f); });

/** Videoning 2-soniyasidagi kadr (muqova uchun). Brauzer formatni o'qiy olmasa: undefined */
function videoFrame(file: File): Promise<string | undefined> {
  return new Promise(resolve => {
    const v = document.createElement('video');
    const done = (r?: string) => { clearTimeout(timer); URL.revokeObjectURL(v.src); resolve(r); };
    const timer = setTimeout(() => done(), 15_000);
    v.muted = true; v.preload = 'auto';
    v.onloadeddata = () => { v.currentTime = Math.min(2, v.duration / 2 || 0); };
    v.onerror = () => done();
    v.onseeked = () => {
      const c = document.createElement('canvas');
      c.width = 540; c.height = Math.round(540 * v.videoHeight / v.videoWidth) || 960;
      c.getContext('2d')!.drawImage(v, 0, 0, c.width, c.height);
      done(c.toDataURL('image/jpeg', 0.85));
    };
    v.src = URL.createObjectURL(file);
  });
}
const uploadPoster = (dataUrl?: string) => (dataUrl ? call<{ url: string }>('POST', '/upload', { dataUrl }).then(r => r.url, () => undefined) : Promise.resolve(undefined));

function uploadVideo(file: File, onProgress: (p: number) => void): Promise<string> {
  return new Promise((resolve, reject) => {
    const x = new XMLHttpRequest();
    x.open('POST', '/api/admin/upload-video');
    x.setRequestHeader('authorization', `Bearer ${token}`);
    x.setRequestHeader('content-type', file.type || 'video/mp4');
    x.upload.onprogress = e => e.lengthComputable && onProgress(e.loaded / e.total);
    x.onload = () => { try { const d = JSON.parse(x.responseText); x.status < 300 ? resolve(d.url) : reject(new Error(d.error)); } catch { reject(new Error('upload')); } };
    x.onerror = () => reject(new Error('network'));
    x.send(file);
  });
}

function Videos({ toast }: { toast(s: string): void }) {
  const [list, setList] = useState<Video[]>([]);
  const [edit, setEdit] = useState<Video | null>(null);
  const [cat, setCat] = useState<VideoCat | 'all'>('all');
  const [cards, setCards] = useState<Position[]>([]);
  useEffect(() => { call<Position[]>('GET', '/positions').then(setCards); }, []);
  const [lang, setLang] = useState<Lang>('uz');
  const [up, setUp] = useState<number | null>(null);
  const load = useCallback(() => call<Video[]>('GET', '/videos').then(setList), []);
  useEffect(() => { load(); }, [load]);
  const tr = edit ? (edit.tr[lang] || emptyVT()) : emptyVT();
  const setTr = (patch: Partial<VideoText>) => edit && setEdit({ ...edit, tr: { ...edit.tr, [lang]: { ...tr, ...patch } } });
  const setOpt = (k: number, val: string) => { const o = [...tr.opts] as VideoText['opts']; o[k] = val; setTr({ opts: o }); };
  const create = async () => { const v = await call<Video>('POST', '/videos', cat === 'all' ? {} : { cat }); await load(); setEdit(v); setLang('uz'); };
  const saveIt = async () => { if (!edit) return; await call('PUT', `/videos/${edit.id}`, edit); await load(); toast('Saqlandi'); };
  const remove = async () => { if (!edit || !confirm("Video o'chirilsinmi?")) return; await call('DELETE', `/videos/${edit.id}`); setEdit(null); load(); };
  const pickFile = async (f?: File) => {
    if (!f || !edit) return;
    if (!/^video\/(mp4|webm|quicktime)$/.test(f.type)) return toast('Faqat MP4, WebM yoki MOV');
    setUp(0);
    try {
      const url = await uploadVideo(f, setUp);
      const poster = await uploadPoster(await videoFrame(f)); // eski muqova yangi videoga mos kelmaydi
      setEdit(e => e && { ...e, src: url, poster }); toast(poster ? 'Video va muqova yuklandi. Saqlashni bosing.' : 'Video yuklandi, muqovani qo\'lda yuklang. Saqlashni bosing.');
    }
    catch (e: any) { toast('Yuklashda xato: ' + e.message); }
    setUp(null);
  };

  const pickPoster = async (f?: File) => {
    if (!f) return;
    const poster = await uploadPoster(await readDataUrl(f));
    if (poster) setEdit(e => e && { ...e, poster }); else toast('Muqovani yuklab bo\'lmadi: PNG, JPG yoki WebP');
  };
  const linked = (id: number) => cards.filter(p => p.videoId === id).map(p => p.tr.uz?.name || p.tr.en?.name).join(', ');
  const shown = list.filter(v => cat === 'all' || v.cat === cat);

  return <>
    <div className="head"><div><h1>Qisqa videolar</h1><p>{list.length} ta video · vertikal 9:16, 15–60 soniya tavsiya etiladi</p></div><button className="btn primary" onClick={create}>+ Yangi video</button></div>
    <div className="tabs darkOn">{(['all', ...Object.keys(VCAT)] as (VideoCat | 'all')[]).map(c => <button key={c} className={cat === c ? 'on' : ''} onClick={() => { setCat(c); setEdit(null); }}>{c === 'all' ? 'Hammasi' : VCAT[c]} · {c === 'all' ? list.length : list.filter(v => v.cat === c).length}</button>)}</div>
    <div className="split">
      <div className="box scroll"><table><thead><tr><th>№</th><th>Video</th><th>Bo'lim</th><th>Tarjimalar</th><th>Kirish</th><th>Statistika</th><th>Holat</th></tr></thead>
        <tbody>{shown.length === 0 && <tr><td colSpan={7} className="muted">Bu bo'limda video yo'q</td></tr>}
          {shown.map(v => <tr key={v.id} className={'click' + (edit?.id === v.id ? ' sel' : '')} onClick={() => setEdit(structuredClone(v))}>
          <td><b>{v.order}</b></td>
          <td><div className="row"><span style={{ width: 30, height: 48, borderRadius: 6, background: v.poster ? `url(${v.poster}) center / cover` : v.color, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 10, fontWeight: 800 }}>{v.src ? '▶' : ''}</span>
            <div><div style={{ fontWeight: 700 }}>{v.tr.uz?.title || v.tr.en?.title}</div><div className="muted" style={{ fontSize: 12 }}>{[v.ep, !v.src && "fayl yo'q (namuna)", linked(v.id) && `qo'llanma: ${linked(v.id)}`].filter(Boolean).join(' · ')}</div></div></div></td>
          <td>{VCAT[v.cat]}</td>
          <td><LangBadges has={l => !!v.tr[l]?.title} /></td>
          <td>{v.free ? <span className="badge warn">Bepul</span> : 'Premium'}</td>
          <td className="muted" style={{ fontSize: 12 }}>{v.views} ko'rish<br />{v.likes} like</td>
          <td><span className={'badge ' + (v.active ? 'ok' : '')}>{v.active ? 'Faol' : 'Qoralama'}</span></td>
        </tr>)}</tbody></table></div>
      {edit ? <div className="box form">
        <div className="row" style={{ justifyContent: 'space-between' }}><b className="h">Video: {edit.tr.uz?.title || 'yangi'}</b><span className="badge">№ {edit.order}</span></div>
        <div className="row" style={{ alignItems: 'flex-start' }}>
          <div style={{ width: 110, height: 196, borderRadius: 12, background: edit.color, overflow: 'hidden', flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, textAlign: 'center' }}>
            {edit.src ? <video src={edit.src} poster={edit.poster} controls muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : 'Fayl yo\'q: ilovada maskot animatsiyasi'}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label className="btn" style={{ cursor: 'pointer' }}>{edit.src ? 'Videoni almashtirish' : 'Video yuklash'}<input type="file" accept="video/mp4,video/webm,video/quicktime" hidden onChange={e => pickFile(e.target.files?.[0])} /></label>
            {up !== null && <div style={{ width: 180, height: 8, background: '#EFEBF2', borderRadius: 99 }}><div style={{ width: `${up * 100}%`, height: 8, background: '#C2412B', borderRadius: 99 }} /></div>}
            {edit.src && <label className="btn" style={{ cursor: 'pointer' }}>{edit.poster ? 'Muqovani almashtirish' : 'Muqova yuklash'}<input type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={e => pickPoster(e.target.files?.[0])} /></label>}
            {edit.src && <button className="btn" onClick={() => setEdit({ ...edit, src: undefined, poster: undefined })}>Faylni olib tashlash</button>}
            <span className="muted" style={{ fontSize: 12, maxWidth: 220, lineHeight: 1.4 }}>MP4 (H.264) eng yaxshi ishlaydi, 300 MB gacha. Kontent ochiq (explicit) bo'lmasligi shart.</span>
          </div>
        </div>
        <div className="field"><span>Fon rangi</span><div className="row">{VCOLORS.map(c => <button key={c} aria-label={c} onClick={() => setEdit({ ...edit, color: c })} style={{ width: 30, height: 30, borderRadius: 8, background: c, border: edit.color === c ? '3px solid #C2412B' : '1px solid #0002' }} />)}</div></div>
        <div className="grid2">
          <label className="field"><span>Bo'lim</span><select className="in" value={edit.cat} onChange={e => setEdit({ ...edit, cat: e.target.value as VideoCat })}>{Object.entries(VCAT).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          <label className="field"><span>Belgi (masalan "12-dars")</span><input className="in" value={edit.ep} onChange={e => setEdit({ ...edit, ep: e.target.value })} /></label>
          <label className="field"><span>Tartib raqami</span><input className="in" type="number" value={edit.order} onChange={e => setEdit({ ...edit, order: Number(e.target.value) })} /></label>
        </div>
        {(edit.cat === 'kiss' || edit.cat === 'hug') && <div className="note">{linked(edit.id) ? `Bog'langan qo'llanma: ${linked(edit.id)}.` : "Hali hech bir qo'llanmaga bog'lanmagan."} Bog'lash: Qo'llanma bo'limida kartani ochib, «Video» maydonidan tanlang.</div>}
        <LangTabs lang={lang} set={setLang} has={l => !!edit.tr[l]?.title} />
        <label className="field"><span>Sarlavha (pastda)</span><input className="in" value={tr.title} onChange={e => setTr({ title: e.target.value })} /></label>
        <label className="field"><span>Mavzu (tepadagi yorliq)</span><input className="in" value={tr.topic} onChange={e => setTr({ topic: e.target.value })} /></label>
        <div className="grid2">
          <label className="field"><span>Subtitr: oq qism</span><input className="in" value={tr.sub1} onChange={e => setTr({ sub1: e.target.value })} /></label>
          <label className="field"><span>Subtitr: sariq qism</span><input className="in" value={tr.sub2} onChange={e => setTr({ sub2: e.target.value })} /></label>
        </div>
        <div className="box" style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <b>Savol (to'g'ri javob +5 XP)</b>
          <input className="in" value={tr.q} placeholder="Savol matni" onChange={e => setTr({ q: e.target.value })} />
          {[0, 1, 2].map(k => <label key={k} className="row">
            <input type="radio" name="ok" checked={tr.ok === k} onChange={() => setTr({ ok: k })} aria-label={`${k + 1}-javob to'g'ri`} />
            <input className="in" value={tr.opts[k] || ''} placeholder={`${k + 1}-javob`} onChange={e => setOpt(k, e.target.value)} style={tr.ok === k ? { borderColor: '#1F7A55' } : undefined} />
          </label>)}
          <span className="muted" style={{ fontSize: 12 }}>Doira bilan to'g'ri javobni belgilang. Har bir tilda alohida.</span>
        </div>
        <Sw label="Bepul (Premium'siz ko'rinadi)" on={edit.free} set={v => setEdit({ ...edit, free: v })} />
        <Sw label="Ilovada ko'rinadi" on={edit.active} set={v => setEdit({ ...edit, active: v })} />
        <div className="row"><button className="btn primary" disabled={up !== null} onClick={saveIt}>Saqlash</button><button className="btn" onClick={() => setEdit(null)}>Bekor qilish</button><span style={{ flex: 1 }} /><button className="btn danger" onClick={remove}>O'chirish</button></div>
      </div> : <div className="box form muted">Tahrirlash uchun videoni tanlang yoki yangisini qo'shing.</div>}
    </div>
  </>;
}

// ---------- Foydalanuvchilar + bildirishnoma ----------
function Users({ toast }: { toast(s: string): void }) {
  const [list, setList] = useState<any[]>([]);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState<any>(null);
  const load = useCallback(() => call<any[]>('GET', `/users?q=${encodeURIComponent(q)}`).then(l => { setList(l); setSel((s: any) => s && l.find(x => x.id === s.id)); }), [q]);
  useEffect(() => { load(); }, [load]);
  const patch = async (body: object, msg: string) => { await call('PATCH', `/users/${sel.id}`, body); await load(); toast(msg); };
  const del = async () => { if (!confirm(`${sel.firstName} ma'lumotlari butunlay o'chirilsinmi?`)) return; await call('DELETE', `/users/${sel.id}`); setSel(null); load(); };

  return <>
    <div className="head"><div><h1>Foydalanuvchilar</h1><p>{list.length} ta foydalanuvchi</p></div><input className="in" style={{ width: 260 }} placeholder="Ism, @username yoki ID" value={q} onChange={e => setQ(e.target.value)} /></div>
    <div className="split">
      <div className="box"><table><thead><tr><th>Foydalanuvchi</th><th>Til</th><th>Juft</th><th>Tarif</th><th>Faol kunlar</th><th>Oxirgi kirish</th></tr></thead>
        <tbody>{list.length === 0 && <tr><td colSpan={6} className="muted">Hali foydalanuvchi yo'q. Mini App'ni oching.</td></tr>}
          {list.map(u => <tr key={u.id} className={'click' + (sel?.id === u.id ? ' sel' : '')} onClick={() => setSel(u)}>
            <td><b>{u.firstName}</b>{u.username && <span className="muted"> @{u.username}</span>}{u.blocked && <span className="badge bad" style={{ marginLeft: 6 }}>Bloklangan</span>}</td>
            <td>{u.lang.toUpperCase()}</td><td>{u.partner || <span className="muted">Ulanmagan</span>}</td>
            <td>{u.premium ? <span className="badge ok">{PLAN[u.plan] || 'Premium'}</span> : <span className="badge">Bepul</span>}</td>
            <td>{u.streak}</td><td>{date(u.lastSeen)}</td></tr>)}</tbody></table></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {sel && <div className="box form" style={{ position: 'static' }}>
          <b className="h">{sel.firstName}</b>
          <div className="muted">Telegram ID: {sel.id} · {sel.lang.toUpperCase()} · ro'yxat: {date(sel.createdAt)}</div>
          <div className="grid2"><div><span className="muted">Tarif</span><div><b>{sel.premium ? (sel.premiumUntil ? `Premium (${date(sel.premiumUntil)} gacha)` : 'Premium (juft orqali)') : 'Bepul'}</b></div></div>
            <div><span className="muted">Ochilgan / bajarilgan</span><div><b>{sel.opened} / {sel.done}</b></div>
              <div className="muted" style={{ fontSize: 12, lineHeight: 1.5 }}>{sel.kinds.map((k: any) => <div key={k.kind}>{KIND[k.kind as Kind]}: {k.opened} / {k.done}</div>)}</div></div></div>
          <div className="row" style={{ flexWrap: 'wrap' }}>
            <button className="btn primary" onClick={() => patch({ premiumDays: 30 }, 'Premium +30 kun')}>Premium berish (30 kun)</button>
            {sel.premium && <button className="btn" onClick={() => patch({ removePremium: true }, 'Premium olib tashlandi')}>Premiumni olish</button>}
            <button className="btn" onClick={() => patch({ blocked: !sel.blocked }, sel.blocked ? 'Blokdan chiqarildi' : 'Bloklandi')}>{sel.blocked ? 'Blokdan chiqarish' : 'Bloklash'}</button>
            <button className="btn danger" onClick={del}>Ma'lumotlarini o'chirish</button>
          </div>
        </div>}
        <BroadcastBox toast={toast} />
      </div>
    </div>
  </>;
}

function BroadcastBox({ toast }: { toast(s: string): void }) {
  const [seg, setSeg] = useState<Broadcast['segment']>('all');
  const [lang, setLang] = useState<Lang>('uz');
  const [text, setText] = useState<Partial<Record<Lang, string>>>({ uz: "Bugun yangi qo'llanmalar qo'shildi. Birga sinab ko'ring!" });
  const [busy, setBusy] = useState(false);
  const [hist, setHist] = useState<Broadcast[]>([]);
  useEffect(() => { call<Broadcast[]>('GET', '/broadcasts').then(setHist); }, []);
  const send = async () => {
    if (!confirm('Xabar tanlangan foydalanuvchilarga yuborilsinmi?')) return;
    setBusy(true);
    try { const b = await call<Broadcast>('POST', '/broadcast', { segment: seg, text }); setHist([b, ...hist]); toast(`${b.sent} ta yuborildi${b.dryRun ? ' (sinov: bot ulanmagan, server logiga yozildi)' : ''}`); }
    catch { toast('Xatolik'); }
    setBusy(false);
  };
  return <div className="box form" style={{ position: 'static' }}>
    <b className="h">Bildirishnoma yuborish</b>
    <div className="tabs darkOn">{([['all', 'Hammaga'], ['premium', 'Premium'], ['inactive3', '3 kun kirmaganlar']] as const).map(([k, l]) => <button key={k} className={seg === k ? 'on' : ''} onClick={() => setSeg(k)}>{l}</button>)}</div>
    <LangTabs lang={lang} set={setLang} has={l => !!text[l]} />
    <textarea className="in" value={text[lang] || ''} onChange={e => setText({ ...text, [lang]: e.target.value })} placeholder={`Matn (${LANG_LABEL[lang]})`} />
    <div className="muted" style={{ fontSize: 12, lineHeight: 1.45 }}>Matn har bir foydalanuvchining tilida (UZ, RU, EN) yuboriladi; tarjima bo'lmasa o'zbekchasi. Maxfiylik uchun ochiq so'zlar ishlatmang. Bildirishnomani o'chirganlarga yuborilmaydi.</div>
    <button className="btn dark" disabled={busy} onClick={send}>Bot orqali yuborish</button>
    {hist.length > 0 && <div style={{ fontSize: 12 }} className="muted">{hist.slice(0, 3).map(h => <div key={h.id}>{date(h.createdAt)} · {h.segment} · {h.sent} yuborildi{h.failed ? `, ${h.failed} xato` : ''}{h.dryRun ? ' · sinov' : ''}</div>)}</div>}
  </div>;
}

function Payments({ toast }: { toast(s: string): void }) {
  const [list, setList] = useState<any[]>([]);
  const load = () => call<any[]>('GET', '/payments').then(setList);
  useEffect(() => { load(); }, []);
  const refund = async (p: any) => { if (!confirm(`${p.stars} Stars qaytarilsinmi? Premium ham olib tashlanadi.`)) return; try { await call('POST', `/payments/${p.id}/refund`); toast('Qaytarildi'); load(); } catch (e: any) { toast('Xatolik: ' + e.message); } };
  return <>
    <div className="head"><div><h1>To'lovlar</h1><p>Telegram Stars (XTR)</p></div></div>
    <div className="box"><table><thead><tr><th>#</th><th>Foydalanuvchi</th><th>Tarif</th><th>Stars</th><th>Sana</th><th>Holat</th><th /></tr></thead>
      <tbody>{list.length === 0 && <tr><td colSpan={7} className="muted">Hozircha to'lov yo'q</td></tr>}
        {list.map(p => <tr key={p.id}><td>{p.id}</td><td>@{p.user}</td><td>{PLAN[p.plan]}</td><td>{p.stars}</td><td>{date(p.createdAt)}</td><td><PayBadge s={p.status} dev={p.dev} /></td>
          <td>{p.status === 'paid' && <button className="btn" onClick={() => refund(p)}>Qaytarish</button>}</td></tr>)}</tbody></table></div>
  </>;
}

// ---------- Ilova ----------
type Page = 'dash' | 'pos' | 'vid' | 'art' | 'users' | 'pay';
export function AdminApp() {
  const [authed, setAuthed] = useState(!!token);
  const [page, setPage] = useState<Page>('dash');
  const [msg, setMsg] = useState('');
  const toast = (s: string) => { setMsg(s); setTimeout(() => setMsg(''), 2600); };
  if (!authed) return <Login onOk={() => setAuthed(true)} />;
  const NAV: [Page, string][] = [['dash', 'Boshqaruv paneli'], ['pos', "Qo'llanma"], ['vid', 'Qisqa videolar'], ['art', 'Maqolalar'], ['users', 'Foydalanuvchilar va xabar'], ['pay', "To'lovlar"]];
  return <div className="layout">
    <aside className="side">
      <div className="logo">Juftlik.app<span>admin</span></div>
      {NAV.map(([k, l]) => <button key={k} className={page === k ? 'on' : ''} onClick={() => setPage(k)}>{l}</button>)}
      <div className="foot">Raqamlar haqiqiy bazadan.<br /><a href="/" style={{ color: '#FF7A59' }}>Mini App'ni ochish</a><br />
        <button style={{ padding: 0, marginTop: 8, color: '#8A7F96' }} onClick={() => { sessionStorage.removeItem('yaqin.admin'); location.reload(); }}>Chiqish</button></div>
    </aside>
    <main className="main">
      {page === 'dash' && <Dashboard />}
      {page === 'pos' && <Positions toast={toast} />}
      {page === 'vid' && <Videos toast={toast} />}
      {page === 'art' && <Articles toast={toast} />}
      {page === 'users' && <Users toast={toast} />}
      {page === 'pay' && <Payments toast={toast} />}
    </main>
    {msg && <div className="toastA">{msg}</div>}
  </div>;
}
