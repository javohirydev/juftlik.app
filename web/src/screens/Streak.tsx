import { Flame } from '../components/Icons';
import { TopBar } from '../components/ui';
import { useApp } from '../store';
import { WeekDots } from './Home';

export function Streak() {
  const { me, t, go } = useApp();
  const s = me.streak;
  return (
    <div className="screen noNav">
      <TopBar title={t('myFlame')} />
      <div className="col" style={{ alignItems: 'center', gap: 6, padding: '10px 0' }}>
        <div style={{ position: 'relative' }}>
          <Flame size={120} />
          <div className="h" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 50, fontSize: 40, fontWeight: 700, color: 'var(--ink)' }}>{s.current}</div>
        </div>
        <div className="h" style={{ fontSize: 22, fontWeight: 700 }}>{s.current} {t('dayFlame')}</div>
        <div className="muted">{t('tomorrow', { n: s.current + 1 })}</div>
      </div>
      <div className="card col" style={{ padding: 16, gap: 14 }}>
        <div style={{ fontWeight: 700 }}>{t('thisWeek')}</div>
        <WeekDots week={s.week} todayIndex={s.todayIndex} labels={t('days').split(',')} size={34} />
      </div>
      <div className="card col" style={{ padding: 16, gap: 10 }}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div style={{ fontWeight: 700 }}>{t('coupleTask')}</div>
          <span className="muted small">{t('together7')}</span>
        </div>
        <div className="progress"><div style={{ width: `${(s.together / 7) * 100}%`, background: 'var(--lav)' }} /></div>
        <div className="muted small">{s.together} / 7</div>
        {!me.partner && <button className="btn light small" onClick={() => go({ name: 'partner' })}>{t('connectToUnlock')}</button>}
      </div>
      <div className="col" style={{ gap: 10 }}>
        <div className="h" style={{ fontWeight: 700 }}>{t('results')}</div>
        <div className="grid2">
          <div className="card col" style={{ padding: 16, gap: 6 }}><span className="muted small">{t('bestStreak')}</span><span className="h" style={{ fontSize: 22, fontWeight: 700 }}>{t('nDays', { n: s.best })}</span></div>
          <div className="card col" style={{ padding: 16, gap: 6 }}><span className="muted small">{t('totalFlame')}</span><span className="h" style={{ fontSize: 22, fontWeight: 700 }}>{s.total}</span></div>
        </div>
      </div>
    </div>
  );
}
