// Umumiy turlar: server, Mini App, admin va keyingi React Native ilova uchun.
export type Lang = 'uz' | 'ru' | 'en';
export const LANGS: Lang[] = ['uz', 'ru', 'en'];

export type Level = 'beginner' | 'intermediate' | 'advanced' | 'special';
export type Place = 'bedroom' | 'bath' | 'travel' | 'quiet';
export type Mood = 'romantic' | 'playful' | 'rhythmic' | 'calm';
export type Effort = 'low' | 'medium' | 'high';
export type Section = 'men' | 'women' | 'both';
// Qo'llanma turlari: poza (tirnab ochiladigan karta), o'pish va quchoqlash (darhol ko'rinadigan qo'llanma)
export type Kind = 'position' | 'kiss' | 'hug';
export type TutorialKind = Exclude<Kind, 'position'>;
export const KINDS: Kind[] = ['position', 'kiss', 'hug'];
export type PlanId = 'year' | 'month' | 'day';

export interface PositionText { name: string; desc: string; steps: string[]; tip: string }
export interface Position {
  id: number;
  kind: Kind;
  num: number; // har bir tur ichida alohida raqamlanadi
  level: Level;
  place: Place;
  mood: Mood;
  effort: Effort;
  premium: boolean;
  active: boolean;
  rot: number;
  duration?: number; // soniya, faqat o'pish va quchoqlash uchun
  videoId?: number; // shu qo'llanmaning qisqa videosi, 0 yoki bo'sh: yo'q
  image?: string;
  event?: string;
  tr: Partial<Record<Lang, PositionText>>;
  createdAt: string;
}

export interface ArticleSection { t: string; b: string }
export interface ArticleText { title: string; sub: string; intro: string; sections: ArticleSection[] }
export interface Article {
  id: number;
  section: Section;
  author: string;
  authorRole: string;
  minutes: number;
  color: string;
  status: 'published' | 'draft';
  tr: Partial<Record<Lang, ArticleText>>;
  votes: { up: number; down: number };
  reads: number;
  createdAt: string;
}

export type VideoCat = 'men' | 'women' | 'both' | TutorialKind;
export interface VideoText { title: string; topic: string; sub1: string; sub2: string; q: string; opts: [string, string, string]; ok: number }
export interface Video {
  id: number;
  order: number;
  cat: VideoCat;
  ep: string; // masalan "12-dars"
  free: boolean;
  active: boolean;
  color: string; // fon rangi (video bo'lmasa yoki yuklanayotganda)
  src?: string; // /uploads/... mp4/webm
  poster?: string;
  tr: Partial<Record<Lang, VideoText>>;
  likes: number;
  views: number;
  createdAt: string;
}

export interface UserSettings { notifications: boolean; privateMode: boolean }
export interface User {
  id: number; // Telegram user id
  firstName: string;
  lastName?: string;
  username?: string;
  lang: Lang;
  years?: number;
  onboarded: boolean;
  createdAt: string;
  lastSeen: string;
  tzOffset: number; // daqiqalarda, Date.getTimezoneOffset() kabi
  activeDays: string[]; // YYYY-MM-DD
  xp: number;
  inviteCode: string;
  partnerId?: number;
  partnerSince?: string;
  premiumUntil?: string;
  plan?: PlanId;
  opened: number[];
  done: number[];
  fav: number[];
  recent: number[];
  readArticles: number[];
  votes: Record<string, 1 | -1>;
  daily: Record<string, string>; // sana -> javob
  likedVideos: number[];
  savedVideos: number[];
  quiz: Record<string, number>; // videoId -> tanlangan javob
  settings: UserSettings;
  blocked: boolean;
}

export interface Payment {
  id: number;
  userId: number;
  plan: PlanId;
  stars: number;
  status: 'pending' | 'paid' | 'refunded';
  chargeId?: string;
  dev?: boolean;
  createdAt: string;
}

export interface Broadcast {
  id: number;
  segment: 'all' | 'premium' | 'inactive3';
  text: Partial<Record<Lang, string>>;
  sent: number;
  failed: number;
  dryRun: boolean;
  createdAt: string;
}

// ---- API javoblari (Mini App) ----
export interface MeView {
  id: number;
  firstName: string;
  username?: string;
  lang: Lang;
  years?: number;
  onboarded: boolean;
  xp: number;
  level: number;
  levelProgress: number; // 0..1
  inviteCode: string;
  inviteLink: string;
  partner?: { id: number; firstName: string; username?: string; since?: string };
  premium: boolean;
  premiumUntil?: string;
  plan?: PlanId;
  streak: { current: number; best: number; total: number; week: boolean[]; todayIndex: number; together: number };
  stats: { opened: number; done: number; fav: number; read: number; totalPositions: number; totalTutorials: Record<TutorialKind, number> }; // opened va totalPositions faqat pozalar
  recent: { id: number; kind: Kind; name: string; rot: number; image?: string }[];
  settings: UserSettings;
  devMode: boolean;
}

export interface PositionCard {
  id: number; kind: Kind; num: number; level: Level; mood: Mood; duration?: number; premium: boolean; event?: string;
  opened: boolean; done: boolean; fav: boolean; locked: boolean;
  name?: string; rot: number; image?: string;
}

export interface PositionFull extends PositionCard {
  place: Place; effort: Effort;
  desc: string; steps: string[]; tip: string; videoId?: number;
}

export interface ArticleCard { id: number; section: Section; title: string; sub: string; minutes: number; color: string; read: boolean }
export interface ArticleFull extends ArticleCard { author: string; authorRole: string; intro: string; sections: ArticleSection[]; vote: 0 | 1 | -1; related: ArticleCard[] }

export interface VideoView {
  id: number; cat: VideoCat; ep: string; free: boolean; locked: boolean; color: string; src?: string; poster?: string;
  title: string; topic: string; sub1: string; sub2: string; q: string; opts: string[];
  likes: number; liked: boolean; saved: boolean;
  answer?: number; ok?: number; // ok faqat javob berilgandan keyin
}

export interface PlanView { id: PlanId; stars: number; days: number }

export interface DailyView { date: string; question: string; mine?: string; partner?: string; partnerAnswered: boolean; locked: boolean }
