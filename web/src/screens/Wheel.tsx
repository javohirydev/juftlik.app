import { useState } from 'react';
import type { Place, PositionFull } from '../../../shared/types';
import { PosArt } from '../components/Icons';
import { TopBar } from '../components/ui';
import { useApp } from '../store';
import { haptic } from '../telegram';

const PLACES: Place[] = ['bedroom', 'bath', 'travel', 'quiet'];
const SEG = 12;

export function Wheel() {
  const { api, t, go, back, refreshMe, toast } = useApp();
  const [place, setPlace] = useState<Place>('bedroom');
  const [rot, setRot] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<PositionFull | null>(null);

  const spin = async () => {
    if (spinning) return;
    setSpinning(true); haptic.tap();
    try {
      const p = await api.wheel(place);
      const k = Math.floor(Math.random() * SEG);
      setRot(r => r - (r % 360) + 360 * 5 + (360 - (k * 30 + 15)));
      setTimeout(() => { setResult(p); setSpinning(false); haptic.ok(); refreshMe(); }, 3200);
    } catch { toast(t('error')); setSpinning(false); }
  };

  return (
    <div className="screen noNav">
      <TopBar title={t('wheelTitle')} />
      {!result ? <>
        <div className="row" style={{ gap: 8, overflowX: 'auto', paddingBottom: 2 }}>
          {PLACES.map(p => (
            <button key={p} onClick={() => { haptic.sel(); setPlace(p); }} style={{ flex: 'none', height: 40, padding: '0 16px', borderRadius: 99, fontWeight: 700, fontSize: 13, background: place === p ? 'var(--coral)' : 'transparent', color: place === p ? 'var(--ink)' : 'var(--text)', border: `1px solid ${place === p ? 'var(--coral)' : '#3A3046'}` }}>{t(`place_${p}` as any)}</button>
          ))}
        </div>
        <div style={{ position: 'relative', width: '100%', maxWidth: 340, aspectRatio: '1', margin: '10px auto' }}>
          <svg viewBox="0 0 200 200" width="100%" height="100%" style={{ transform: `rotate(${rot}deg)`, transition: spinning ? 'transform 3.2s cubic-bezier(.17,.67,.2,1)' : 'none' }} aria-hidden="true">
            {Array.from({ length: SEG }, (_, i) => {
              const a0 = (i * 30 - 90) * Math.PI / 180, a1 = ((i + 1) * 30 - 90) * Math.PI / 180;
              const x0 = 100 + 96 * Math.cos(a0), y0 = 100 + 96 * Math.sin(a0), x1 = 100 + 96 * Math.cos(a1), y1 = 100 + 96 * Math.sin(a1);
              const am = (i * 30 + 15 - 90) * Math.PI / 180;
              return (
                <g key={i}>
                  <path d={`M100 100 L${x0} ${y0} A96 96 0 0 1 ${x1} ${y1} Z`} fill={i % 2 ? '#2B1F3D' : '#3A2030'} stroke="#130F1A" strokeWidth="1.5" />
                  <g transform={`translate(${100 + 66 * Math.cos(am) - 13} ${100 + 66 * Math.sin(am) - 13})`}><PosArt rot={(i * 47) % 180 - 90} size={26} /></g>
                </g>
              );
            })}
            <circle cx="100" cy="100" r="22" fill="#130F1A" stroke="#FFC96B" strokeWidth="4" />
          </svg>
          <div style={{ position: 'absolute', top: -6, left: '50%', transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '14px solid transparent', borderRight: '14px solid transparent', borderTop: '24px solid #FFC96B' }} />
        </div>
        <button className="btn light" disabled={spinning} onClick={spin}>{spinning ? t('spinning') : t('spin')}</button>
      </> : (
        <div className="col" style={{ gap: 14, alignItems: 'center', textAlign: 'center' }}>
          <div className="privBlur" style={{ width: '100%', height: 280, borderRadius: 24, background: 'var(--text)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><PosArt rot={result.rot} size={250} image={result.image} /></div>
          <div className="h privBlur" style={{ fontSize: 26, fontWeight: 700 }}>{result.name}</div>
          <div className="muted">{t(`place_${result.place}` as any)} · {t(`mood_${result.mood}` as any)}</div>
          <button className="btn coral" onClick={() => { back(); go({ name: 'position', id: result.id }); }}>{t('tryNow')}</button>
          <button className="btn ghost" onClick={() => setResult(null)}>{t('spinAgain')}</button>
        </div>
      )}
    </div>
  );
}
