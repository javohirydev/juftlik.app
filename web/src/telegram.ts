// Telegram WebApp SDK o'rami. Telegram tashqarisida (oddiy brauzerda) DEV uchun soxta (mock) obyekt beradi.
type Haptic = { impactOccurred(s: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft'): void; notificationOccurred(t: 'error' | 'success' | 'warning'): void; selectionChanged(): void };
export interface TgWebApp {
  initData: string;
  initDataUnsafe: { user?: { id: number; first_name: string; username?: string; language_code?: string }; start_param?: string };
  platform: string;
  ready(): void; expand(): void;
  setHeaderColor?(c: string): void; setBackgroundColor?(c: string): void; setBottomBarColor?(c: string): void;
  disableVerticalSwipes?(): void;
  BackButton: { show(): void; hide(): void; onClick(cb: () => void): void; offClick(cb: () => void): void };
  HapticFeedback: Haptic;
  openInvoice(url: string, cb?: (status: 'paid' | 'cancelled' | 'failed' | 'pending') => void): void;
  openTelegramLink(url: string): void;
  openLink(url: string): void;
  showConfirm(msg: string, cb: (ok: boolean) => void): void;
  showAlert(msg: string, cb?: () => void): void;
  close(): void;
}

const real = (window as any).Telegram?.WebApp as TgWebApp | undefined;
export const insideTelegram = !!real?.initData;

function devUser() {
  // ?dev_user=2 bilan ikkinchi foydalanuvchi (juftni sinash uchun ikki oynada oching)
  const q = new URLSearchParams(location.search);
  const n = Number(q.get('dev_user') || localStorage.getItem('yaqin.devUser') || 1);
  localStorage.setItem('yaqin.devUser', String(n));
  const names = ['Sardor', 'Madina', 'Jasur', 'Dilnoza'];
  return { id: 1000 + n, first_name: names[(n - 1) % names.length] || 'Test', username: `dev_user_${n}`, language_code: 'uz' };
}

function mock(): TgWebApp {
  const q = new URLSearchParams(location.search);
  const user = devUser();
  const start_param = q.get('startapp') || q.get('tgWebAppStartParam') || undefined;
  const backHandlers = new Set<() => void>();
  return {
    initData: 'dev:' + JSON.stringify({ user, start_param }),
    initDataUnsafe: { user, start_param },
    platform: 'browser-dev',
    ready() {}, expand() {},
    BackButton: { show() {}, hide() {}, onClick: cb => backHandlers.add(cb), offClick: cb => backHandlers.delete(cb) },
    HapticFeedback: { impactOccurred() {}, notificationOccurred() {}, selectionChanged() {} },
    openInvoice(_url, cb) { cb?.('pending'); },
    openTelegramLink(url) { window.open(url, '_blank'); },
    openLink(url) { window.open(url, '_blank'); },
    showConfirm(msg, cb) { cb(window.confirm(msg)); },
    showAlert(msg, cb) { window.alert(msg); cb?.(); },
    close() {},
  };
}

export const tg: TgWebApp = insideTelegram ? real! : mock();

export function initTelegram() {
  try {
    tg.ready(); tg.expand();
    tg.setHeaderColor?.('#130F1A'); tg.setBackgroundColor?.('#130F1A'); tg.setBottomBarColor?.('#1A1522');
    tg.disableVerticalSwipes?.();
  } catch { /* eski klientlar */ }
}

export const haptic = {
  tap: () => { try { tg.HapticFeedback.impactOccurred('light'); } catch {} },
  ok: () => { try { tg.HapticFeedback.notificationOccurred('success'); } catch {} },
  err: () => { try { tg.HapticFeedback.notificationOccurred('error'); } catch {} },
  sel: () => { try { tg.HapticFeedback.selectionChanged(); } catch {} },
};

export function confirmDialog(msg: string): Promise<boolean> {
  return new Promise(res => { try { tg.showConfirm(msg, res); } catch { res(window.confirm(msg)); } });
}
