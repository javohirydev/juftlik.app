import { useEffect, useState } from 'react';
import type { Mood, PositionCard, TutorialKind } from '../../../shared/types';
import { IHeart, ILock, PosArt } from '../components/Icons';
import { Spinner } from '../components/ui';
import { durationLabel } from '../i18n';
import { useApp } from '../store';
import { haptic } from '../telegram';

type Filter = Mood | 'all' | 'fav';

/** O'pish yoki quchoqlash kartalari: pozalardan farqli, tirnalmaydi va darhol ko'rinadi */
export function Tutorials({ kind }: { kind: TutorialKind }) {
  const { api, t, go, me } = useApp();
  const [list, setList] = useState<PositionCard[] | null>(null);
  const [filter, setFilter] = useState<Filter>('all');
  useEffect(() => { api.positions(kind).then(setList).catch(() => setList([])); }, [api, kind, me.lang, me.premium]);

  if (!list) return <Spinner />;

  const done = list.filter(c => c.done).length;
  const pct = list.length ? Math.round((done / list.length) * 100) : 0;
  const moods = (['romantic', 'playful', 'rhythmic', 'calm'] as Mood[]).filter(m => list.some(c => c.mood === m));
  const chips: [Filter, string][] = [['all', t('tabAll')], ...moods.map(m => [m, t(`mood_${m}`)] as [Filter, string]), ['fav', t('tabFav')]];
  const items = list.filter(c => filter === 'all' || (filter === 'fav' ? c.fav : c.mood === filter));

  return (
    <>
      <div className="col" style={{ gap: 6 }}>
        <div className="progress"><div style={{ width: `${pct}%` }} /></div>
        <div className="row muted small" style={{ justifyContent: 'space-between' }}><span>{t('triedOf', { a: done, b: list.length })}</span><span>{pct}%</span></div>
      </div>
      <div className="chipRow">
        {chips.map(([id, label]) => <button key={id} className={'chipBtn' + (filter === id ? ' on' : '')} aria-pressed={filter === id} onClick={() => { haptic.sel(); setFilter(id); }}>{label}</button>)}
      </div>
      {items.length === 0 && <div className="muted" style={{ textAlign: 'center', padding: 40 }}>{t('empty')}</div>}
      <div className="grid2">
        {items.map(c => (
          <button key={c.id} className="tutCard" onClick={() => go(c.locked ? { name: 'paywall' } : { name: 'tutorial', id: c.id })}>
            <span className="privBlur tutArt"><PosArt rot={c.rot} image={c.image} height={132} /></span>
            <span className="col" style={{ padding: '11px 12px 13px', gap: 3 }}>
              <span className="privBlur" style={{ fontWeight: 700, fontSize: 14, lineHeight: 1.3 }}>{c.name}</span>
              <span className="small" style={{ color: c.done ? 'var(--mint)' : 'var(--muted)' }}>{c.done ? t('tried') : durationLabel(c.duration ?? 0, t)}</span>
            </span>
            {c.locked && <span className="tutBadge" style={{ left: 10, background: 'var(--gold)' }} aria-label="Premium" role="img"><ILock size={12} color="#1A0F14" sw={3} /></span>}
            {c.fav && <span className="tutBadge" style={{ right: 10, background: '#130F1A99' }}><IHeart size={15} color="#FF5C7A" filled /></span>}
          </button>
        ))}
      </div>
    </>
  );
}
