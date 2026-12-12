import 'dotenv/config';
import type { PlanId } from '../shared/types';

const botToken = (process.env.BOT_TOKEN || '').trim();

export const config = {
  port: Number(process.env.PORT || 8787),
  production: process.env.NODE_ENV === 'production',
  botToken,
  // DEV rejim: brauzerda Telegram'siz kirish (soxta initData). Token bo'lmasa avtomatik yoqiladi.
  devMode: process.env.DEV_MODE ? process.env.DEV_MODE === '1' : !botToken,
  sessionSecret: process.env.SESSION_SECRET || 'dev-secret-change-me',
  adminPassword: process.env.ADMIN_PASSWORD || 'admin',
  webAppUrl: (process.env.WEBAPP_URL || 'http://localhost:5173').replace(/\/$/, ''),
  botUsername: (process.env.BOT_USERNAME || '').replace(/^@/, ''),
  appShortName: process.env.APP_SHORT_NAME || 'app',
  dataFile: process.env.DATA_FILE || 'data/db.json',
  uploadsDir: process.env.UPLOADS_DIR || 'data/uploads',
  // initData qancha vaqt amal qiladi (soniya)
  initDataMaxAge: 24 * 60 * 60,
  plans: {
    year: { stars: Number(process.env.PRICE_YEAR || 1), days: 365 },
    month: { stars: Number(process.env.PRICE_MONTH || 1), days: 30 },
    day: { stars: Number(process.env.PRICE_DAY || 1), days: 1 },
  } as Record<PlanId, { stars: number; days: number }>,
};

// Prod'da xavfli standart qiymatlar bilan ishga tushmaslik
if (config.production) {
  const bad: string[] = [];
  if (!config.botToken) bad.push('BOT_TOKEN');
  if (config.devMode) bad.push('DEV_MODE (prod\'da 0 bo\'lishi kerak)');
  if (config.sessionSecret === 'dev-secret-change-me' || config.sessionSecret.length < 24) bad.push('SESSION_SECRET (kamida 24 belgi)');
  if (config.adminPassword === 'admin' || config.adminPassword.length < 10) bad.push('ADMIN_PASSWORD (kamida 10 belgi)');
  if (bad.length) { console.error('[config] Prod uchun sozlanmagan: ' + bad.join(', ')); process.exit(1); }
}
