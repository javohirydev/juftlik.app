import { useEffect, useState } from 'react';
import type { PositionFull } from '../../../shared/types';
import { IBack, IBulb, IHeart, IPlay, PosArt } from '../components/Icons';
import { Spinner } from '../components/ui';
import { durationLabel } from '../i18n';
import { ApiError } from '../shared/api';
import { useApp } from '../store';
import { haptic } from '../telegram';

/** Bitta o'pish yoki quchoqlash qo'llanmasi */
export function Tutorial({ id }: { id: number }) {
  const { api, t, go, back, refreshMe, toast, me } = useApp();
  const [p, setP] = useState<PositionFull | null>(null);
  const [justDone, setJustDone] = useState(false);
  useEffect(() => {
    api.openPosition(id).then(x => { setP(x); refreshMe(); }).catch(e => {
      back();
      if (e instanceof ApiError && e.status === 402) go({ name: 'paywall' }); else toast(t('error'));
    });
  }, [api, id, me.lang]);
  if (!p) return <div className="screen noNav"><Spinner /></div>;

  const fav = async () => {
    try { const r = await api.toggleFav(p.id); setP({ ...p, fav: r.fav }); haptic.tap(); } catch { toast(t('error')); }
  };
  const done = async () => {
    try { const r = await api.toggleDone(p.id); setP({ ...p, done: r.done }); setJustDone(r.done); if (r.done) haptic.ok(); refreshMe(); } catch { toast(t('error')); }
  };

  return (
    <div className="screen noNav">
      <div className="tutHero">
        <div className="privBlur"><PosArt rot={p.rot} image={p.image} height="100%" /></div>
        <div className="row" style={{ position: 'absolute', top: 12, left: 12, right: 12, justifyContent: 'space-between' }}>
          <button className="iconBtn glass" aria-label={t('back')} onClick={back}><IBack size={22} /></button>
          <button className="iconBtn glass" aria-label={t('favAria')} aria-pressed={p.fav} onClick={fav}><IHeart size={22} color="#FF5C7A" filled={p.fav} /></button>
        </div>
      </div>
      <div className="col" style={{ gap: 10 }}>
        <div className="h privBlur" style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.25 }}>{p.name}</div>
        <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
          <span className="pill tag" style={{ color: 'var(--lav)' }}>{t(`mood_${p.mood}`)}</span>
          <span className="pill tag" style={{ color: 'var(--mint)' }}>{p.level === 'beginner' ? t('easy') : t(`lvl_${p.level}`)}</span>
          {!!p.duration && <span className="pill tag" style={{ color: 'var(--gold)' }}>{durationLabel(p.duration, t)}</span>}
        </div>
      </div>
      <div style={{ color: 'var(--muted2)', lineHeight: 1.55, fontSize: 15 }}>{p.desc}</div>
      <div className="col" style={{ gap: 12 }}>
        {p.steps.map((s, i) => (
          <div key={i} className="row" style={{ alignItems: 'flex-start' }}>
            <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--coral)', color: 'var(--ink)', fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>{i + 1}</span>
            <span style={{ fontSize: 15, lineHeight: 1.5, paddingTop: 3 }}>{s}</span>
          </div>
        ))}
      </div>
      {p.tip && <div className="card row" style={{ padding: 14, gap: 10, alignItems: 'flex-start', borderRadius: 16 }}>
        <IBulb size={22} color="#FFC96B" style={{ flex: 'none' }} />
        <span style={{ fontSize: 14, lineHeight: 1.5, color: 'var(--muted2)' }}><b style={{ color: 'var(--text)' }}>{t('tipLabel')}</b> {p.tip}</span>
      </div>}
      {justDone && <div role="status" style={{ textAlign: 'center', fontWeight: 700, color: 'var(--mint)' }}>{t('triedXp')}</div>}
      <div className="row" style={{ gap: 10 }}>
        {p.videoId && <button className="btn" style={{ background: 'var(--card2)' }} onClick={() => go({ name: 'videos', id: p.videoId })}><IPlay size={18} />{t('navVideo')}</button>}
        <button className="btn coral" aria-pressed={p.done} onClick={done} style={p.done ? { background: 'var(--mint)' } : undefined}>{p.done ? t('tried') : t('markTried')}</button>
      </div>
    </div>
  );
}
