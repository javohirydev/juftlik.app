import { useEffect, useState } from 'react';
import type { PositionFull } from '../../../shared/types';
import { IHeart, PosArt } from '../components/Icons';
import { Spinner, TopBar } from '../components/ui';
import { useApp } from '../store';
import { haptic } from '../telegram';

export function Position({ id }: { id: number }) {
  const { api, t, back, refreshMe, toast, me } = useApp();
  const [p, setP] = useState<PositionFull | null>(null);
  const [justDone, setJustDone] = useState(false);
  useEffect(() => { api.position(id).then(setP).catch(() => { toast(t('error')); back(); }); }, [api, id, me.lang]);
  if (!p) return <div className="screen noNav"><Spinner /></div>;

  const fav = async () => { const r = await api.toggleFav(p.id); setP({ ...p, fav: r.fav }); haptic.tap(); };
  const done = async () => { const r = await api.toggleDone(p.id); setP({ ...p, done: r.done }); setJustDone(r.done); if (r.done) haptic.ok(); refreshMe(); };

  return (
    <div className="screen noNav">
      <TopBar title="" right={<button className="iconBtn" aria-label={t('favAria')} aria-pressed={p.fav} onClick={fav}><IHeart size={22} color="#FF5C7A" filled={p.fav} /></button>} />
      <div className="privBlur" style={{ height: 260, borderRadius: 24, background: 'var(--text)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><PosArt rot={p.rot} size={240} image={p.image} /></div>
      <div className="col" style={{ gap: 10 }}>
        <div className="h privBlur" style={{ fontSize: 26, fontWeight: 700 }}>{p.name}</div>
        <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
          <span className="pill" style={{ background: 'var(--plum)', color: 'var(--gold)' }}>{t(`lvl_${p.level}` as any)}</span>
          <span className="pill" style={{ background: '#3A2030', color: 'var(--coral)' }}>{t(`mood_${p.mood}` as any)}</span>
          <span className="pill" style={{ background: '#1E2C33', color: '#7FB8E8' }}>{t(`effort_${p.effort}` as any)}</span>
        </div>
        <div className="muted" style={{ lineHeight: 1.55, fontSize: 15 }}>{p.desc}</div>
      </div>
      <div className="col" style={{ gap: 10 }}>
        {p.steps.map((s, i) => (
          <div key={i} className="card row" style={{ padding: 14, alignItems: 'flex-start' }}>
            <span className="h" style={{ width: 28, height: 28, borderRadius: 9, background: 'var(--coral)', color: 'var(--ink)', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', fontSize: 13 }}>{i + 1}</span>
            <span style={{ lineHeight: 1.45, fontSize: 14 }}>{s}</span>
          </div>
        ))}
      </div>
      {p.tip && <div style={{ padding: 14, borderRadius: 16, background: '#2A2416', color: 'var(--gold)', fontSize: 14, lineHeight: 1.45 }}><b>{t('tipLabel')}</b> {p.tip}</div>}
      {justDone && <div style={{ textAlign: 'center', fontWeight: 700, color: 'var(--mint)' }}>{t('doneXp')}</div>}
      <button className="btn coral" onClick={done} style={p.done ? { background: 'var(--mint)' } : undefined}>{p.done ? t('markedDone') : t('markDone')}</button>
      <button className="btn ghost" onClick={back}>{t('later')}</button>
    </div>
  );
}
