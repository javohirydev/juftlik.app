import { useEffect, useState } from 'react';
import type { Level, PositionCard } from '../../../shared/types';
import { ICheck, IHeart, ILock, IReset, IWheel, PosArt } from '../components/Icons';
import { Spinner, TopBar } from '../components/ui';
import { useApp } from '../store';
import { confirmDialog } from '../telegram';
import { eventLabel } from '../i18n';

type Tab = 'all' | 'done' | 'fav' | 'ev';
const LEVELS: Level[] = ['beginner', 'intermediate', 'advanced'];

export function Positions() {
  const { api, t, go, setMe, me } = useApp();
  const [list, setList] = useState<PositionCard[] | null>(null);
  const [tab, setTab] = useState<Tab>('all');
  useEffect(() => { api.positions().then(setList).catch(() => setList([])); }, [api, me.lang, me.premium]);

  if (!list) return <div className="screen"><Spinner /></div>;

  const opened = list.filter(p => p.opened).length;
  const pct = list.length ? Math.round((opened / list.length) * 100) : 0;
  const filter = (p: PositionCard) => tab === 'done' ? p.done : tab === 'fav' ? p.fav : true;
  const specials = list.filter(p => p.level === 'special');
  const groups = tab === 'ev'
    // Maxsus kunlar: har bir tadbir (Yangi yil, 8-mart...) alohida guruh
    ? [...new Set(specials.map(p => p.event || ''))].map(ev => {
        const all = specials.filter(p => (p.event || '') === ev);
        return { key: 'ev:' + ev, name: ev ? eventLabel(ev, me.lang) : t('lvl_special'), all, items: all };
      })
    : LEVELS.map(l => { const all = list.filter(p => p.level === l); return { key: l, name: t(`lvl_${l}` as any), all, items: all.filter(filter) }; }).filter(g => g.items.length);

  const reset = async () => { if (await confirmDialog(t('restartConfirm'))) { setMe(await api.resetPositions()); setList(await api.positions()); } };
  const openCard = (p: PositionCard) => p.opened ? go({ name: 'position', id: p.id }) : go({ name: 'scratch', id: p.id, num: p.num });

  return (
    <div className="screen">
      <TopBar title={t('posGame')} right={<button className="iconBtn" aria-label={t('restart')} onClick={reset}><IReset size={20} /></button>} />
      <div className="col" style={{ gap: 6 }}>
        <div className="progress"><div style={{ width: `${pct}%` }} /></div>
        <div className="row muted small" style={{ justifyContent: 'space-between' }}><span>{t('openedOfLong', { a: opened, b: list.length })}</span><span>{pct}%</span></div>
      </div>
      <div className="seg">
        {([['all', t('tabAll')], ['done', t('tabDone')], ['fav', t('tabFav')], ['ev', t('tabEvent')]] as [Tab, string][]).map(([id, l]) => (
          <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{l}</button>
        ))}
      </div>
      {groups.length === 0 && <div className="muted" style={{ textAlign: 'center', padding: 40 }}>{t('empty')}</div>}
      {groups.map(g => {
        const src = g.all;
        return (
          <div key={g.key} className="col" style={{ gap: 12 }}>
            <div className="row" style={{ justifyContent: 'center', gap: 8, height: 44, borderRadius: 14, border: '1px solid var(--line)', fontSize: 15, fontWeight: 700 }}>
              {g.name} <span style={{ color: 'var(--gold)' }}>{src.filter(p => p.done).length} / {src.length}</span>
              {src.some(p => p.locked) && <ILock size={14} color="#FFC96B" />}
            </div>
            <div className="grid2">
              {g.items.map(p => (
                <button key={p.id} className="posCard" onClick={() => openCard(p)} style={{ background: p.opened ? 'var(--text)' : '#3A2030' }}>
                  {p.opened ? <>
                    <div className="privBlur"><PosArt rot={p.rot} height={160} image={p.image} /></div>
                    <div className="privBlur" style={{ position: 'absolute', left: 12, bottom: 12, right: 12, fontWeight: 700, fontSize: 14, color: 'var(--ink)' }}>{p.name}</div>
                    <span style={{ position: 'absolute', top: 10, right: 10 }}><IHeart size={20} color="#FF5C7A" filled={p.fav} /></span>
                    {p.done && <span className="pill row" style={{ position: 'absolute', top: 10, left: 10, gap: 4, background: 'var(--coral)', color: 'var(--ink)' }}><ICheck size={11} color="#1A0F14" sw={3.5} />{t('doneBadge')}</span>}
                  </> : (
                    <div className="scratchCover" style={p.locked ? { filter: 'saturate(.5) brightness(.8)' } : undefined}>
                      <div className="numBadge h">{p.num}</div>
                      {p.locked && <span className="pill row" style={{ position: 'absolute', top: 10, left: 10, gap: 4, background: 'var(--bg)', color: 'var(--gold)' }}><ILock size={11} color="#FFC96B" sw={3} />Premium</span>}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        );
      })}
      <button aria-label={t('wheelAria')} onClick={() => go({ name: 'wheel' })} style={{ position: 'fixed', right: 'max(20px, calc(50vw - 220px))', bottom: 'calc(100px + var(--safe-bottom))', width: 60, height: 60, borderRadius: '50%', background: 'var(--text)', border: 0, boxShadow: '0 6px 24px #0008', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 15 }}>
        <IWheel size={30} color="#1A0F14" />
      </button>
    </div>
  );
}
