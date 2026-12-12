import { useEffect, useRef, useState } from 'react';
import type { PositionFull } from '../../../shared/types';
import { ApiError } from '../shared/api';
import { PosArt } from '../components/Icons';
import { TopBar } from '../components/ui';
import { useApp } from '../store';
import { haptic } from '../telegram';

/** Tirnaladigan karta: canvas qatlamini barmoq bilan o'chirib, pozani ochish */
export function Scratch({ id, num }: { id: number; num: number }) {
  const { api, t, go, back, refreshMe, toast } = useApp();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [pos, setPos] = useState<PositionFull | null>(null);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const started = useRef(false);
  const moves = useRef(0);

  useEffect(() => {
    const c = canvas.current!; const ctx = c.getContext('2d')!;
    const dpr = window.devicePixelRatio || 1; const w = c.clientWidth, h = c.clientHeight;
    c.width = w * dpr; c.height = h * dpr; ctx.scale(dpr, dpr);
    // Konik naqsh
    const cx = w / 2, cy = h / 2, r = Math.hypot(w, h);
    for (let i = 0; i < 24; i++) {
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, (i * 15 * Math.PI) / 180, ((i + 1) * 15 * Math.PI) / 180);
      ctx.fillStyle = i % 2 ? '#3A2030' : '#FF7A59'; ctx.fill();
    }
    ctx.beginPath(); ctx.arc(cx, cy, 62, 0, Math.PI * 2); ctx.fillStyle = '#130F1A'; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = '#FFC96B'; ctx.stroke();
    ctx.fillStyle = '#FFC96B'; ctx.font = '700 40px Unbounded, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(num), cx, cy + 2);
    ctx.font = '800 13px Manrope, sans-serif'; ctx.fillStyle = '#F6F1F7'; ctx.fillText(t('scratch'), cx, cy + 92);
  }, [num, t]);

  const ensureOpened = async () => {
    if (started.current) return; started.current = true;
    try { setPos(await api.openPosition(id)); refreshMe(); }
    catch (e) {
      if (e instanceof ApiError && e.status === 402) { back(); go({ name: 'paywall' }); }
      else { toast(t('error')); started.current = false; }
    }
  };

  const measure = () => {
    const c = canvas.current!; const ctx = c.getContext('2d')!;
    const { data } = ctx.getImageData(0, 0, c.width, c.height);
    let clear = 0, n = 0;
    for (let i = 3; i < data.length; i += 4 * 40) { n++; if (data[i] === 0) clear++; }
    const p = clear / n; setProgress(p);
    if (p > 0.5 && !open) { setOpen(true); haptic.ok(); }
  };

  const scratchAt = (e: React.PointerEvent) => {
    if (open) return;
    if (e.pointerType === 'mouse' && !e.buttons) return;
    ensureOpened();
    const c = canvas.current!; const rect = c.getBoundingClientRect(); const ctx = c.getContext('2d')!;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath(); ctx.arc(e.clientX - rect.left, e.clientY - rect.top, 26, 0, Math.PI * 2); ctx.fill();
    if (++moves.current % 6 === 0) { measure(); haptic.sel(); }
  };

  const markDone = async () => { if (!pos) return; const r = await api.toggleDone(pos.id); setDone(r.done); haptic.ok(); refreshMe(); };
  const hint = open ? t('scratchOpen') : progress > 0 ? t('scratchMore') : t('scratchHint');

  return (
    <div className="screen noNav">
      <TopBar title={t('cardN', { n: num })} />
      <div className="col" style={{ gap: 4, textAlign: 'center', minHeight: 50 }}>
        {pos && open && <>
          <div className="h" style={{ fontSize: 22, fontWeight: 700 }}>{pos.name}</div>
          <div className="muted small">{t(`lvl_${pos.level}` as any)} · {t(`mood_${pos.mood}` as any)}</div>
        </>}
      </div>
      <div style={{ position: 'relative', height: 380, borderRadius: 24, overflow: 'hidden', background: 'var(--text)', touchAction: 'none' }}>
        {pos && <div className="privBlur" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><PosArt rot={pos.rot} size={300} image={pos.image} /></div>}
        <canvas ref={canvas} onPointerDown={e => { (e.target as HTMLElement).setPointerCapture(e.pointerId); ensureOpened(); scratchAt({ ...e, buttons: 1 } as any); }} onPointerMove={scratchAt}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', transition: 'opacity .5s', opacity: open ? 0 : 1, pointerEvents: open ? 'none' : 'auto', cursor: 'grab' }} />
      </div>
      <div className="muted" style={{ textAlign: 'center', fontWeight: 600 }}>{hint}</div>
      {open && pos && (
        <div className="col" style={{ gap: 10 }}>
          <button className="btn coral" onClick={markDone} style={done ? { background: 'var(--mint)' } : undefined}>{done ? t('markedDone') : t('markDone')}</button>
          <div className="row">
            <button className="btn light" onClick={() => { back(); go({ name: 'position', id: pos.id }); }}>{t('details')}</button>
            <button className="btn ghost" onClick={back}>{t('later')}</button>
          </div>
        </div>
      )}
    </div>
  );
}
