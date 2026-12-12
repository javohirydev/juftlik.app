// Telegram bot (grammY): /start tugmasi, Stars to'lovlari va xabar yuborish.
// BOT_TOKEN bo'lmasa bot ishga tushmaydi (DEV rejim).
import { Bot, InlineKeyboard } from 'grammy';
import type { Lang, PlanId } from '../shared/types';
import { config } from './config';
import { db, save } from './db';
import { grantPremium } from './users';

let bot: Bot | null = null;

const PLAN_TITLE: Record<Lang, Record<PlanId, string>> = {
  uz: { year: 'Juftlik Premium: 1 yil', month: 'Juftlik Premium: 1 oy', day: 'Juftlik Premium: 1 kun' },
  ru: { year: 'Juftlik Premium: 1 год', month: 'Juftlik Premium: 1 месяц', day: 'Juftlik Premium: 1 день' },
  en: { year: 'Juftlik Premium: 1 year', month: 'Juftlik Premium: 1 month', day: 'Juftlik Premium: 1 day' },
};
const PLAN_DESC: Record<Lang, string> = {
  uz: "Barcha pozalar, to'liq ta'lim bo'limi va g'ildirakning barcha kayfiyatlari. Ikkovingiz uchun.",
  ru: 'Все позиции, полный раздел обучения и все настроения колеса. Для вас двоих.',
  en: 'All positions, the full education section and every wheel mood. For both of you.',
};
const START_TEXT: Record<Lang, string> = {
  uz: "Salom! Juftlik.app: er-xotinlar uchun yaqinlik o'yinlari va sog'lom munosabatlar haqida bilimlar. Ilovani ochish uchun tugmani bosing.",
  ru: 'Привет! Juftlik.app: игры для близости и знания о здоровых отношениях для супругов. Нажмите кнопку, чтобы открыть приложение.',
  en: 'Hi! Juftlik.app: closeness games and healthy-relationship tips for married couples. Tap the button to open the app.',
};
const OPEN_BTN: Record<Lang, string> = { uz: 'Ilovani ochish', ru: 'Открыть приложение', en: 'Open the app' };

export async function startBot() {
  if (!config.botToken) {
    console.log('[bot] BOT_TOKEN yo\'q: bot o\'chiq, DEV rejim (brauzerda soxta Telegram bilan test).');
    return;
  }
  bot = new Bot(config.botToken);

  bot.command('start', async ctx => {
    const lc = (ctx.from?.language_code || 'uz').slice(0, 2) as Lang;
    const lang: Lang = (['uz', 'ru', 'en'] as Lang[]).includes(lc) ? lc : 'uz';
    const param = ctx.match ? `?startapp=${encodeURIComponent(ctx.match)}` : '';
    const isHttps = config.webAppUrl.startsWith('https://');
    if (!isHttps) {
      await ctx.reply(START_TEXT[lang] + '\n\n(WEBAPP_URL https:// bilan boshlanishi kerak: tunnel manzilini .env ga yozing.)');
      return;
    }
    await ctx.reply(START_TEXT[lang], { reply_markup: new InlineKeyboard().webApp(OPEN_BTN[lang], config.webAppUrl + '/' + param) });
  });

  // Stars: pre_checkout_query ga 10 soniya ichida javob berish shart
  bot.on('pre_checkout_query', async ctx => {
    const pay = db.d.payments.find(p => String(p.id) === ctx.preCheckoutQuery.invoice_payload);
    await ctx.answerPreCheckoutQuery(!!pay && pay.status === 'pending', pay ? undefined : { error_message: 'Payment not found' });
  });

  bot.on('message:successful_payment', async ctx => {
    const sp = ctx.message.successful_payment;
    const pay = db.d.payments.find(p => String(p.id) === sp.invoice_payload);
    if (!pay) return;
    pay.status = 'paid';
    pay.chargeId = sp.telegram_payment_charge_id;
    const u = db.user(pay.userId);
    if (u) grantPremium(u, config.plans[pay.plan].days, pay.plan);
    save();
    await ctx.reply('Premium faollashtirildi. Rahmat!');
  });

  bot.catch(err => console.error('[bot]', err.message));

  // Bot menyusidagi tugma Mini App'ni ochadi (faqat HTTPS manzilda)
  if (config.webAppUrl.startsWith('https://')) {
    await bot.api.setChatMenuButton({ menu_button: { type: 'web_app', text: 'Juftlik', web_app: { url: config.webAppUrl } } }).catch(e => console.warn('[bot] menu button:', e.message));
  }
  bot.start({ onStart: me => console.log(`[bot] @${me.username} ishga tushdi (long polling)`) });
}

export async function createStarsInvoice(paymentId: number, plan: PlanId, stars: number, lang: Lang) {
  if (!bot) throw new Error('bot not running');
  // Raqamli tovarlar uchun: provider_token bo'sh, valyuta XTR (Telegram Stars)
  return bot.api.createInvoiceLink(PLAN_TITLE[lang][plan], PLAN_DESC[lang], String(paymentId), '', 'XTR', [{ label: PLAN_TITLE[lang][plan], amount: stars }]);
}

export async function refundStars(userId: number, chargeId: string) {
  if (!bot) throw new Error('bot not running');
  await bot.api.refundStarPayment(userId, chargeId);
}

export async function broadcastMessage(userId: number, text: string) {
  if (!bot) throw new Error('bot not running');
  const kb = config.webAppUrl.startsWith('https://') ? { reply_markup: new InlineKeyboard().webApp('Juftlik', config.webAppUrl) } : {};
  await bot.api.sendMessage(userId, text, kb);
}

export function stopBot() { bot?.stop(); }
