import crypto from 'node:crypto';
import type { Kind, Lang, MeView, User } from '../shared/types';
import { LANGS } from '../shared/types';
import { config } from './config';
import { db, save } from './db';
import type { TgUser } from './auth';

export const XP_PER_LEVEL = 100;

/** Foydalanuvchining mahalliy sanasi (YYYY-MM-DD) */
export function dayKey(tzOffset: number, d = new Date()) {
  const local = new Date(d.getTime() - tzOffset * 60_000);
  return local.toISOString().slice(0, 10);
}
function addDays(key: string, n: number) {
  const d = new Date(key + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function newInviteCode() {
  let code = '';
  do { code = 'YQ-' + crypto.randomInt(1000, 9999); } while (db.userByInvite(code));
  return code;
}

export function upsertTelegramUser(tg: TgUser, tzOffset: number): User {
  let u = db.user(tg.id);
  const now = new Date().toISOString();
  if (!u) {
    const lc = (tg.language_code || '').slice(0, 2) as Lang;
    u = {
      id: tg.id, firstName: tg.first_name, lastName: tg.last_name, username: tg.username,
      lang: LANGS.includes(lc) ? lc : 'uz', onboarded: false, createdAt: now, lastSeen: now, tzOffset,
      activeDays: [], xp: 0, inviteCode: newInviteCode(), opened: [], done: [], fav: [], recent: [],
      readArticles: [], votes: {}, daily: {}, likedVideos: [], savedVideos: [], quiz: {}, settings: { notifications: true, privateMode: false }, blocked: false,
    };
    db.d.users.push(u);
  } else {
    u.firstName = tg.first_name; u.lastName = tg.last_name; u.username = tg.username;
  }
  u.tzOffset = Number.isFinite(tzOffset) ? tzOffset : u.tzOffset;
  u.lastSeen = now;
  touchStreak(u);
  save();
  return u;
}

export function touchStreak(u: User) {
  const today = dayKey(u.tzOffset);
  if (!u.activeDays.includes(today)) {
    u.activeDays.push(today);
    u.activeDays.sort();
  }
}

function streakOf(u: User) {
  const set = new Set(u.activeDays);
  const today = dayKey(u.tzOffset);
  let cur = 0;
  let k = set.has(today) ? today : addDays(today, -1);
  while (set.has(k)) { cur++; k = addDays(k, -1); }
  let best = 0, run = 0, prev = '';
  for (const d of u.activeDays) {
    run = prev && addDays(prev, 1) === d ? run + 1 : 1;
    best = Math.max(best, run); prev = d;
  }
  // Hafta: dushanbadan boshlab
  const t = new Date(today + 'T00:00:00Z');
  const dow = (t.getUTCDay() + 6) % 7; // 0 = Du
  const monday = addDays(today, -dow);
  const week = Array.from({ length: 7 }, (_, i) => set.has(addDays(monday, i)));
  // Juft vazifasi: ulangandan beri ikkovi ham kirgan kunlar (oxirgi 7 kun ichida)
  let together = 0;
  const p = u.partnerId ? db.user(u.partnerId) : undefined;
  if (p) {
    const ps = new Set(p.activeDays);
    for (let i = 0; i < 7; i++) { const d = addDays(today, -i); if (set.has(d) && ps.has(d)) together++; }
  }
  return { current: cur, best, total: u.activeDays.length, week, todayIndex: dow, together };
}

export function isPremium(u: User): boolean {
  const own = !!u.premiumUntil && new Date(u.premiumUntil) > new Date();
  if (own) return true;
  // Bitta Premium ikkovingizga yetadi
  const p = u.partnerId ? db.user(u.partnerId) : undefined;
  return !!p?.premiumUntil && new Date(p.premiumUntil) > new Date();
}

export function inviteLink(u: User) {
  if (config.botUsername) return `https://t.me/${config.botUsername}/${config.appShortName}?startapp=inv_${u.inviteCode}`;
  return `${config.webAppUrl}/?startapp=inv_${u.inviteCode}`;
}

export function posName(id: number, lang: Lang) {
  const p = db.position(id);
  return p ? (p.tr[lang]?.name || p.tr.uz?.name || p.tr.en?.name || `#${p.num}`) : '';
}

export function meView(u: User): MeView {
  const p = u.partnerId ? db.user(u.partnerId) : undefined;
  const premium = isPremium(u);
  const activeOf = (kind: Kind) => db.d.positions.filter(x => x.active && x.kind === kind).length;
  const openedPositions = u.opened.filter(id => db.position(id)?.kind === 'position').length;
  return {
    id: u.id, firstName: u.firstName, username: u.username, lang: u.lang, years: u.years, onboarded: u.onboarded,
    xp: u.xp, level: Math.floor(u.xp / XP_PER_LEVEL) + 1, levelProgress: (u.xp % XP_PER_LEVEL) / XP_PER_LEVEL,
    inviteCode: u.inviteCode, inviteLink: inviteLink(u),
    partner: p ? { id: p.id, firstName: p.firstName, username: p.username, since: u.partnerSince } : undefined,
    premium, premiumUntil: u.premiumUntil || p?.premiumUntil, plan: u.plan,
    streak: streakOf(u),
    stats: { opened: openedPositions, done: u.done.length, fav: u.fav.length, read: u.readArticles.length, totalPositions: activeOf('position'), totalTutorials: { kiss: activeOf('kiss'), hug: activeOf('hug') } },
    recent: u.recent.slice(0, 4).flatMap(id => { const x = db.position(id); return x ? [{ id, kind: x.kind, name: posName(id, u.lang), rot: x.rot, image: x.image }] : []; }),
    settings: u.settings, devMode: config.devMode,
  };
}

export function linkPartners(a: User, b: User) {
  const now = new Date().toISOString();
  a.partnerId = b.id; b.partnerId = a.id; a.partnerSince = now; b.partnerSince = now;
  save();
}
export function unlinkPartner(u: User) {
  const p = u.partnerId ? db.user(u.partnerId) : undefined;
  if (p) { p.partnerId = undefined; p.partnerSince = undefined; }
  u.partnerId = undefined; u.partnerSince = undefined;
  save();
}

export function grantPremium(u: User, days: number, plan?: User['plan']) {
  const base = u.premiumUntil && new Date(u.premiumUntil) > new Date() ? new Date(u.premiumUntil) : new Date();
  base.setDate(base.getDate() + days);
  u.premiumUntil = base.toISOString();
  if (plan) u.plan = plan;
  save();
}

export function deleteUser(id: number) {
  const u = db.user(id);
  if (!u) return;
  unlinkPartner(u);
  db.d.users = db.d.users.filter(x => x.id !== id);
  // To'lov yozuvlari (Stars qaytarish va hisob uchun) saqlanib qoladi, boshqa hamma narsa o'chadi.
  save();
}
