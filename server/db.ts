// Oddiy JSON-fayl ombori. Local test uchun yetarli; prod'da shu modulni PostgreSQL bilan almashtiring
// (qolgan kod faqat shu funksiyalar orqali ishlaydi).
import fs from 'node:fs';
import path from 'node:path';
import type { Article, Broadcast, Payment, Position, User, Video } from '../shared/types';
import { config } from './config';
import { POSITIONS_VERSION, seedArticles, seedPositions, seedTutorials, seedVideos, TUTORIALS_VERSION } from './seed';

export interface Data {
  users: User[];
  positions: Position[];
  articles: Article[];
  videos: Video[];
  payments: Payment[];
  broadcasts: Broadcast[];
  seq: { position: number; article: number; payment: number; broadcast: number; video: number };
  meta?: { positionsV?: number; tutorialsV?: number };
}

const file = path.resolve(config.dataFile);
let data: Data;

function fresh(): Data {
  const positions = seedPositions();
  const articles = seedArticles();
  const videos = seedVideos();
  const t = seedTutorials(positions.length + 1, videos.length + 1);
  positions.push(...t.tutorials);
  prependVideos(videos, t.videos);
  return {
    users: [],
    positions,
    articles,
    videos,
    payments: [],
    broadcasts: [],
    seq: { position: positions.length, article: articles.length, payment: 0, broadcast: 0, video: videos.length },
    meta: { positionsV: POSITIONS_VERSION, tutorialsV: TUTORIALS_VERSION },
  };
}

// Yangi videolar ro'yxat boshiga qo'yiladi, eskilarining tartibi suriladi
function prependVideos(list: Video[], added: Video[]) {
  for (const v of list) v.order += added.length;
  list.push(...added);
}

export function loadDb() {
  if (fs.existsSync(file)) {
    data = JSON.parse(fs.readFileSync(file, 'utf8'));
    migrate();
  } else {
    data = fresh();
    fs.mkdirSync(path.dirname(file), { recursive: true });
    writeNow();
    console.log(`[db] yangi baza yaratildi: ${file} (${data.positions.length} karta, ${data.articles.length} maqola)`);
  }
}

// Eski bazaga yangi maydonlarni qo'shish
function migrate() {
  data.meta ??= {};
  if (!data.videos) { data.videos = seedVideos(); data.seq.video = data.videos.length; save(); console.log(`[db] ${data.videos.length} ta namuna video qo'shildi`); }
  for (const u of data.users) {
    u.likedVideos ??= []; u.savedVideos ??= []; u.quiz ??= {};
  }
  if ((data.meta.positionsV ?? 1) < POSITIONS_VERSION) replaceSamplePositions();
  if ((data.meta.tutorialsV ?? 0) < TUTORIALS_VERSION) addTutorials();
}

// Eski kartalarga kind = 'position' yoziladi va o'pish/quchoqlash qo'llanmalari videolari bilan yangi id'da qo'shiladi.
// Pozalar va foydalanuvchilar progressi o'zgarmaydi. Oldin bazaning nusxasi olinadi: <fayl>.v2.bak
function addTutorials() {
  if (fs.existsSync(file)) fs.copyFileSync(file, file + '.v2.bak');
  for (const p of data.positions) p.kind ??= 'position';
  const firstId = Math.max(data.seq.position, ...data.positions.map(p => p.id)) + 1;
  const firstVideoId = Math.max(data.seq.video, ...data.videos.map(v => v.id)) + 1;
  const { tutorials, videos } = seedTutorials(firstId, firstVideoId);
  data.positions.push(...tutorials);
  prependVideos(data.videos, videos);
  data.seq.position = firstId + tutorials.length - 1;
  data.seq.video = firstVideoId + videos.length - 1;
  data.meta = { ...data.meta, tutorialsV: TUTORIALS_VERSION };
  writeNow();
  console.log(`[db] ${tutorials.length} ta qo'llanma (o'pish, quchoqlash) va ${videos.length} ta video qo'shildi (nusxa: ${path.basename(file)}.v2.bak)`);
}

// v1 -> v2: dastlabki 24 ta namuna poza (id 1..24, rasmsiz) o'rniga 50 ta rasmli karta.
// Admin o'zi qo'shgan pozalar (id > 24) saqlanadi. Eski kartalar yo'qolgani uchun foydalanuvchilarning
// ochilgan/bajarilgan/sevimli/oxirgi ro'yxatidan ular olib tashlanadi (XP saqlanadi).
// Oldin bazaning nusxasi olinadi: <fayl>.v1.bak
function replaceSamplePositions() {
  const OLD_SAMPLE_MAX_ID = 24;
  if (fs.existsSync(file)) fs.copyFileSync(file, file + '.v1.bak');
  const kept = data.positions.filter(p => p.id > OLD_SAMPLE_MAX_ID);
  const keptIds = new Set(kept.map(p => p.id));
  const next = seedPositions();
  const start = kept.length ? Math.max(data.seq.position, ...kept.map(p => p.id)) : 0;
  next.forEach((p, i) => { p.id = start + i + 1; });
  kept.sort((a, b) => a.num - b.num).forEach((p, i) => { p.num = next.length + i + 1; });
  data.positions = [...next, ...kept];
  data.seq.position = Math.max(start + next.length, ...kept.map(p => p.id));
  let touched = 0;
  for (const u of data.users) {
    const before = u.opened.length + u.done.length + u.fav.length + u.recent.length;
    const keep = (ids: number[]) => ids.filter(id => keptIds.has(id));
    u.opened = keep(u.opened); u.done = keep(u.done); u.fav = keep(u.fav); u.recent = keep(u.recent);
    if (u.opened.length + u.done.length + u.fav.length + u.recent.length !== before) touched++;
  }
  data.meta = { ...data.meta, positionsV: POSITIONS_VERSION };
  writeNow();
  console.log(`[db] pozalar yangilandi: ${next.length} ta karta, ${kept.length} ta admin pozasi saqlandi, ${touched} ta foydalanuvchi progressi tozalandi (nusxa: ${path.basename(file)}.v1.bak)`);
}

let timer: NodeJS.Timeout | null = null;
function writeNow() {
  const tmp = file + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, file);
}
export function save() {
  if (timer) return;
  timer = setTimeout(() => { timer = null; writeNow(); }, 150);
}
export function flush() { if (timer) { clearTimeout(timer); timer = null; } writeNow(); }

export const db = {
  get d() { return data; },
  user: (id: number) => data.users.find(u => u.id === id),
  userByInvite: (code: string) => data.users.find(u => u.inviteCode.toUpperCase() === code.toUpperCase()),
  position: (id: number) => data.positions.find(p => p.id === id),
  article: (id: number) => data.articles.find(a => a.id === id),
  video: (id: number) => data.videos.find(v => v.id === id),
  nextId(kind: keyof Data['seq']) { data.seq[kind] += 1; return data.seq[kind]; },
};
