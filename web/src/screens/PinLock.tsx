import { useState } from 'react';
import { Mascot } from '../components/Icons';
import type { T } from '../i18n';
import { haptic } from '../telegram';

export async function hashPin(userId: number, pin: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`yaqin:${userId}:${pin}`));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
export const pinKey = (userId: number) => `yaqin.pin.${userId}`;

/** 4 xonali PIN klaviaturasi. mode=verify: tekshiradi; mode=set: ikki marta so'raydi. */
export function PinPad({ t, userId, mode, onDone, onForgot, onCancel }: { t: T; userId: number; mode: 'verify' | 'set'; onDone(): void; onForgot?(): void; onCancel?(): void }) {
  const [pin, setPin] = useState('');
  const [first, setFirst] = useState<string | null>(null);
  const [err, setErr] = useState('');

  const title = mode === 'verify' ? t('pinEnter') : first ? t('pinRepeat') : t('pinNew');

  const press = async (d: string) => {
    haptic.tap(); setErr('');
    const next = (pin + d).slice(0, 4);
    setPin(next);
    if (next.length < 4) return;
    if (mode === 'verify') {
      const ok = (await hashPin(userId, next)) === localStorage.getItem(pinKey(userId));
      if (ok) { haptic.ok(); onDone(); } else { haptic.err(); setErr(t('pinWrong')); setPin(''); }
    } else if (!first) { setFirst(next); setPin(''); }
    else if (first === next) { localStorage.setItem(pinKey(userId), await hashPin(userId, next)); haptic.ok(); onDone(); }
    else { haptic.err(); setErr(t('pinMismatch')); setFirst(null); setPin(''); }
  };

  return (
    <div className="col" style={{ alignItems: 'center', gap: 22, padding: '40px 20px' }}>
      <Mascot size={70} />
      <div className="h" style={{ fontSize: 20, fontWeight: 700 }}>{title}</div>
      <div className="row" style={{ gap: 14 }}>
        {[0, 1, 2, 3].map(i => <span key={i} style={{ width: 16, height: 16, borderRadius: '50%', background: i < pin.length ? 'var(--coral)' : '#3A3046' }} />)}
      </div>
      <div style={{ minHeight: 18, color: '#FF8A8A', fontSize: 14, fontWeight: 600 }}>{err}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 72px)', gap: 14 }}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '<'].map((k, i) => k === '' ? <span key={i} /> : (
          <button key={i} aria-label={k === '<' ? 'delete' : k} onClick={() => (k === '<' ? setPin(pin.slice(0, -1)) : press(k))}
            style={{ height: 72, borderRadius: '50%', background: k === '<' ? 'transparent' : 'var(--card)', border: k === '<' ? 0 : '1px solid var(--line)', fontSize: 24, fontWeight: 700 }}>{k === '<' ? '⌫' : k}</button>
        ))}
      </div>
      {onForgot && <button onClick={onForgot} style={{ background: 'none', border: 0, color: 'var(--muted)', fontSize: 13, textDecoration: 'underline' }}>{t('pinForgot')}</button>}
      {onCancel && <button onClick={onCancel} className="btn ghost small" style={{ width: 200 }}>{t('cancel')}</button>}
    </div>
  );
}
