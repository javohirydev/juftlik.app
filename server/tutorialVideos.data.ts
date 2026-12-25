// O'pish va quchoqlash qo'llanmalarining qisqa videolari (web/public/videos/*.mp4, ovozi o'zbekcha).
// kind + num qaysi qo'llanmaga tegishli ekanini bildiradi. Bu faylni qo'lda emas, admin orqali o'zgartiring.
import type { Lang, TutorialKind, VideoText } from '../shared/types';

export interface TutorialVideoSeed { kind: TutorialKind; num: number; file: string; color: string; tr: Record<Lang, VideoText> }

const text = (title: string, topic: string, q: string, opts: [string, string, string], ok: number): VideoText => ({ title, topic, sub1: '', sub2: '', q, opts, ok });

export const TUTORIAL_VIDEOS: TutorialVideoSeed[] = [
  { kind: 'kiss', num: 1, file: 'k01', color: '#3A2030', tr: {
    uz: text("Peshonadan o'pish", "O'pish: 3 qadamda", "Peshonadan o'pishda necha soniya to'xtab turamiz?", ['Umuman emas', '3 soniya', '1 daqiqa'], 1),
    ru: text('Поцелуй в лоб', 'Поцелуи: 3 шага', 'Сколько секунд задержаться при поцелуе в лоб?', ['Нисколько', '3 секунды', '1 минуту'], 1),
    en: text('Forehead kiss', 'Kisses: 3 steps', 'How long do you pause during a forehead kiss?', ['Not at all', '3 seconds', '1 minute'], 1),
  } },
  { kind: 'hug', num: 3, file: 'h03', color: '#1E2C33', tr: {
    uz: text('20 soniyalik quchoq', 'Birga bajaramiz', "Quchoqlashganda yelkalar qanday bo'lsin?", ['Tarang', "Bo'shashgan", "Ko'tarilgan"], 1),
    ru: text('Объятие на 20 секунд', 'Делаем вместе', 'Какими должны быть плечи во время объятия?', ['Напряжёнными', 'Расслабленными', 'Поднятыми'], 1),
    en: text('20-second hug', "Let's do it together", 'How should your shoulders be during the hug?', ['Tense', 'Relaxed', 'Raised'], 1),
  } },
  { kind: 'kiss', num: 3, file: 'k03', color: '#33291B', tr: {
    uz: text('Burun burunga', "O'pish: 4 qadamda", 'Kulgi kelsa, nima qilamiz?', ['Birga kulamiz', "To'xtatamiz", 'Xafa bo\'lamiz'], 0),
    ru: text('Носик к носику', 'Поцелуи: 4 шага', 'Что делать, если стало смешно?', ['Смеяться вместе', 'Остановиться', 'Обидеться'], 0),
    en: text('Nose to nose', 'Kisses: 4 steps', 'What do you do if you start laughing?', ['Laugh together', 'Stop', 'Get upset'], 0),
  } },
  { kind: 'hug', num: 1, file: 'h01', color: '#3A2030', tr: {
    uz: text('Orqadan quchoqlash', 'Quchoqlash: 3 qadamda', 'Orqadan qanday quchoqlaymiz?', ['Juda qattiq', 'Yumshoq, nafas erkin', 'Tez va kutilmaganda'], 1),
    ru: text('Объятие сзади', 'Объятия: 3 шага', 'Как правильно обнимать сзади?', ['Очень крепко', 'Мягко, чтобы дышалось свободно', 'Быстро и внезапно'], 1),
    en: text('Hug from behind', 'Hugs: 3 steps', 'How do you hug from behind?', ['Very tightly', 'Softly, leaving room to breathe', 'Fast and by surprise'], 1),
  } },
];
