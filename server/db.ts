// Oddiy JSON-fayl ombori. Local test uchun yetarli; prod'da shu modulni PostgreSQL bilan almashtiring
// (qolgan kod faqat shu funksiyalar orqali ishlaydi).
import fs from 'node:fs';
import path from 'node:path';
import type { Article, Broadcast, Payment, Position, User, Video } from '../shared/types';
import { config } from './config';
import { seedArticles, seedPositions, seedVideos } from './seed';

export interface Data {
  users: User[];
  positions: Position[];
  articles: Article[];
  videos: Video[];
  payments: Payment[];
  broadcasts: Broadcast[];
  seq: { position: number; article: number; payment: number; broadcast: number; video: number };
}

const file = path.resolve(config.dataFile);
let data: Data;

function fresh(): Data {
  const positions = seedPositions();
  const articles = seedArticles();
  const videos = seedVideos();
  return {
    users: [],
    positions,
    articles,
    videos,
    payments: [],
    broadcasts: [],
    seq: { position: positions.length, article: articles.length, payment: 0, broadcast: 0, video: videos.length },
  };
}

export function loadDb() {
  if (fs.existsSync(file)) {
    data = JSON.parse(fs.readFileSync(file, 'utf8'));
    migrate();
  } else {
    data = fresh();
    fs.mkdirSync(path.dirname(file), { recursive: true });
    writeNow();
    console.log(`[db] yangi baza yaratildi: ${file} (${data.positions.length} poza, ${data.articles.length} maqola)`);
  }
}

// Eski bazaga yangi maydonlarni qo'shish
function migrate() {
  if (!data.videos) { data.videos = seedVideos(); data.seq.video = data.videos.length; save(); console.log(`[db] ${data.videos.length} ta namuna video qo'shildi`); }
  for (const u of data.users) {
    u.likedVideos ??= []; u.savedVideos ??= []; u.quiz ??= {};
  }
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
