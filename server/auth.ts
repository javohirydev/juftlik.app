import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { config } from './config';

export interface TgUser { id: number; first_name: string; last_name?: string; username?: string; language_code?: string }

/**
 * Telegram Mini App initData tekshiruvi (core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app).
 * secret = HMAC_SHA256(key="WebAppData", bot_token); hash = HMAC_SHA256(key=secret, data_check_string)
 */
export function verifyInitData(initData: string, botToken: string, maxAgeSec: number) {
  const params = new URLSearchParams(initData);
  const hash = params.get('hash');
  if (!hash) return null;
  params.delete('hash');
  const dataCheckString = [...params.entries()]
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([k, v]) => `${k}=${v}`)
    .join('\n');
  const secret = crypto.createHmac('sha256', 'WebAppData').update(botToken).digest();
  const calc = crypto.createHmac('sha256', secret).update(dataCheckString).digest('hex');
  const a = Buffer.from(calc, 'hex');
  const b = Buffer.from(hash, 'hex');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  const authDate = Number(params.get('auth_date') || 0);
  if (!authDate || Date.now() / 1000 - authDate > maxAgeSec) return null;
  const userRaw = params.get('user');
  if (!userRaw) return null;
  return { user: JSON.parse(userRaw) as TgUser, startParam: params.get('start_param') || undefined };
}

/** DEV rejim: "dev:{json}" ko'rinishidagi soxta initData (faqat DEV_MODE=1 da qabul qilinadi). */
export function parseDevInitData(initData: string) {
  if (!initData.startsWith('dev:')) return null;
  try {
    const obj = JSON.parse(initData.slice(4));
    if (!obj.user?.id) return null;
    return { user: obj.user as TgUser, startParam: obj.start_param as string | undefined };
  } catch { return null; }
}

// ---- Qisqa muddatli sessiya tokeni (HMAC imzoli) ----
const b64 = (s: string) => Buffer.from(s).toString('base64url');
function sign(payload: string) { return crypto.createHmac('sha256', config.sessionSecret).update(payload).digest('base64url'); }

export function issueToken(sub: string, ttlSec: number) {
  const body = b64(JSON.stringify({ sub, exp: Math.floor(Date.now() / 1000) + ttlSec }));
  return `${body}.${sign(body)}`;
}
export function readToken(token: string): string | null {
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  const good = sign(body);
  if (good.length !== sig.length || !crypto.timingSafeEqual(Buffer.from(good), Buffer.from(sig))) return null;
  const { sub, exp } = JSON.parse(Buffer.from(body, 'base64url').toString());
  if (exp < Date.now() / 1000) return null;
  return sub;
}

function bearer(req: Request) {
  const h = req.headers.authorization || '';
  return h.startsWith('Bearer ') ? h.slice(7) : '';
}

export function requireUser(req: Request, res: Response, next: NextFunction) {
  const sub = readToken(bearer(req));
  if (!sub || !sub.startsWith('u:')) return res.status(401).json({ error: 'unauthorized' });
  (req as any).userId = Number(sub.slice(2));
  next();
}
export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const sub = readToken(bearer(req));
  if (sub !== 'admin') return res.status(401).json({ error: 'unauthorized' });
  next();
}
