import { useEffect, useState } from 'react';
import type { DailyView, PositionCard, VideoView } from '../../../shared/types';
import { Flame, IBell, IBook, ILock, IPlay, PosArt } from '../components/Icons';
import { durationLabel } from '../i18n';
import { cardRoute, useApp } from '../store';

export function WeekDots({ week, todayIndex, labels, size = 36 }: { week: boolean[]; todayIndex: number; labels: string[]; size?: number }) {
  return (
    <div className="row" style={{ justifyContent: 'space-between' }}>
      {week.map((done, i) => (
        <div key={i} className="col" style={{ alignItems: 'center', gap: 5 }}>
          <div style={{ width: size, height: size, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: done ? 'var(--coral)' : 'var(--card)', border: `2px solid ${i === todayIndex ? 'var(--gold)' : done ? 'var(--coral)' : 'var(--line)'}` }}>
            {done && <Flame size={14} inner="#1A0F14" outer="#1A0F14" />}
          </div>
          <div style={{ fontSize: 11, fontWeight: 600, color: i === todayIndex ? 'var(--gold)' : 'var(--muted)' }}>{labels[i]}</div>
        </div>
      ))}
    </div>
  );
}

function DailyCard() {
  const { api, t, me, go, toast } = useApp();
  const [d, setD] = useState<DailyView | null>(null);
  const [text, setText] = useState('');
  useEffect(() => { api.daily().then(setD).catch(() => {}); }, [api, me.partner?.id, me.lang]);
  if (!d) return null;
  if (d.locked) {
    return (
      <button onClick={() => go({ name: 'partner' })} className="card" style={{ padding: 16, display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', minHeight: 76, width: '100%', textAlign: 'left' }}>
        <div className="col" style={{ flex: 1, gap: 6, filter: 'blur(3px)', opacity: .6 }} aria-hidden="true">
          <div style={{ fontWeight: 700 }}>{t('dailyTitle')}</div>
          <div className="muted" style={{ fontSize: 13 }}>{d.question}</div>
        </div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 13, fontWeight: 700 }}><ILock size={16} sw={2.5} />{t('dailyLocked')}</div>
      </button>
    );
  }
  const send = async () => { if (!text.trim()) return; try { setD(await api.answerDaily(text)); setText(''); } catch { toast(t('error')); } };
  return (
    <div className="card col" style={{ padding: 16, gap: 10 }}>
      <div style={{ fontWeight: 700 }}>{t('dailyTitle')}</div>
      <div style={{ fontSize: 15, lineHeight: 1.4 }}>{d.question}</div>
      {!d.mine ? (
        <div className="row">
          <input className="input" style={{ height: 46 }} value={text} placeholder={t('dailyPlaceholder')} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} />
          <button className="btn coral small" style={{ width: 'auto' }} onClick={send}>{t('dailySend')}</button>
        </div>
      ) : (
        <div className="col" style={{ gap: 8 }}>
          <div style={{ fontSize: 13 }}><b style={{ color: 'var(--coral)' }}>{t('dailyYou')}:</b> {d.mine}</div>
          {d.partner ? <div style={{ fontSize: 13 }}><b style={{ color: 'var(--lav)' }}>{me.partner?.firstName || t('dailyPartner')}:</b> {d.partner}</div>
            : <div className="muted small">{t('dailyWaiting')}</div>}
        </div>
      )}
    </div>
  );
}

function DailyTutorialCard() {
  const { api, t, go, me } = useApp();
  const [c, setC] = useState<PositionCard | null>(null);
  useEffect(() => { api.dailyTutorial().then(setC).catch(() => {}); }, [api, me.lang]);
  if (!c) return null;
  return (
    <button onClick={() => go(cardRoute(c))} className="row" style={{ gap: 14, borderRadius: 20, background: '#3A2030', overflow: 'hidden', minHeight: 112, border: 0, padding: 0, textAlign: 'left' }}>
      <span className="privBlur" style={{ flex: 'none', width: 124, height: 112 }}>{c.image && <img src={c.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />}</span>
      <span className="col" style={{ flex: 1, gap: 5, padding: '14px 14px 14px 0' }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--gold)' }}>{t(c.kind === 'hug' ? 'todayHug' : 'todayKiss')}</span>
        <span className="privBlur" style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.3 }}>{c.name}</span>
        <span style={{ fontSize: 13, color: c.done ? 'var(--mint)' : 'var(--muted2)' }}>{c.done ? t('tried') : t('todayTry', { d: durationLabel(c.duration ?? 0, t) })}</span>
      </span>
    </button>
  );
}

function VideoRow() {
  const { api, t, tab, me } = useApp();
  const [list, setList] = useState<VideoView[]>([]);
  useEffect(() => { api.videos().then(l => setList(l.slice(0, 3))).catch(() => {}); }, [api, me.lang]);
  if (!list.length) return null;
  return (
    <div className="col" style={{ gap: 10 }}>
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div className="h" style={{ fontSize: 16, fontWeight: 700 }}>{t('shortVideos')}</div>
        <button onClick={() => tab({ name: 'videos' })} style={{ background: 'none', border: 0, padding: 0, fontSize: 13, fontWeight: 700, color: 'var(--gold)' }}>{t('seeAll')}</button>
      </div>
      <div className="row" style={{ gap: 10, alignItems: 'stretch' }}>
        {list.map(v => (
          <button key={v.id} onClick={() => tab({ name: 'videos', id: v.id })} style={{ flex: 1, minWidth: 0, height: 170, borderRadius: 16, background: v.poster ? `linear-gradient(180deg, #130F1A22 40%, #130F1AE6), url(${v.poster}) center / cover` : `linear-gradient(180deg, ${v.color}, #1A1522)`, position: 'relative', overflow: 'hidden', padding: 10, display: 'flex', alignItems: 'flex-end', fontSize: 12, fontWeight: 700, lineHeight: 1.3, border: 0, textAlign: 'left' }}>
            <span style={{ position: 'absolute', top: '38%', left: '50%', transform: 'translate(-50%,-50%)', width: 36, height: 36, borderRadius: '50%', background: '#0006', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{v.locked ? <ILock size={16} color="#FFC96B" /> : <IPlay size={16} color="#fff" />}</span>
            {v.free && <span className="pill" style={{ position: 'absolute', top: 8, left: 8, background: 'var(--gold)', color: 'var(--ink)', fontSize: 10, padding: '2px 7px' }}>{t('freeBadge')}</span>}
            <span style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{v.cat === 'kiss' || v.cat === 'hug' ? v.title : v.topic || v.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function Home() {
  const { me, t, go, tab } = useApp();
  const levelNames = t('levelNames').split(',');
  return (
    <div className="screen">
      <div className="row">
        <button onClick={() => tab({ name: 'profile' })} className="row" style={{ flex: 1, background: 'none', border: 0, padding: 0, textAlign: 'left' }}>
          <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'var(--card2)', border: '2px solid var(--coral)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{me.firstName[0]}</div>
          <div className="col" style={{ gap: 3 }}>
            <div className="h" style={{ fontSize: 16, fontWeight: 700 }}>{me.firstName}</div>
            <div className="row" style={{ gap: 6 }}>
              <span className="chip" title={levelNames[Math.min(me.level, levelNames.length) - 1]}>{t('levelN', { n: me.level })}</span>
              <span className="muted small">{me.partner ? t('connectedWith', { name: me.partner.firstName }) : t('notConnected')}</span>
            </div>
          </div>
        </button>
        <button onClick={() => go({ name: 'streak' })} aria-label={t('streakAria', { n: me.streak.current })} className="row" style={{ gap: 6, height: 40, padding: '0 12px', borderRadius: 99, background: 'var(--card2)', border: 0, fontWeight: 700 }}>
          <Flame size={18} />{me.streak.current}
        </button>
        <button className="iconBtn round" aria-label={t('notifications')} onClick={() => go({ name: 'streak' })}><IBell size={20} /></button>
      </div>

      <button onClick={() => go({ name: 'streak' })} style={{ background: 'none', border: 0, padding: 0 }}>
        <WeekDots week={me.streak.week} todayIndex={me.streak.todayIndex} labels={t('days').split(',')} />
      </button>

      {!me.partner && (
        <button onClick={() => go({ name: 'partner' })} className="row" style={{ padding: '12px 12px 12px 14px', borderRadius: 18, background: 'var(--text)', color: 'var(--ink)', border: 0, textAlign: 'left' }}>
          <svg width="36" height="36" viewBox="0 0 48 48" aria-hidden="true"><circle cx="18" cy="24" r="13" fill="#B79CFF" /><circle cx="30" cy="24" r="13" fill="#FF7A59" opacity=".85" /></svg>
          <div style={{ flex: 1, fontSize: 13, fontWeight: 600, lineHeight: 1.35 }}>{t('connectBanner')}</div>
          <span style={{ padding: '10px 14px', borderRadius: 12, background: 'var(--ink)', color: 'var(--text)', fontSize: 13, fontWeight: 700 }}>{t('connect')}</span>
        </button>
      )}

      <DailyTutorialCard />

      <div style={{ borderRadius: 24, overflow: 'hidden', background: 'var(--plum)', position: 'relative', height: 280, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 18 }}>
        <div style={{ position: 'absolute', inset: 0, background: 'repeating-radial-gradient(circle at 78% 30%, #3A2B52 0 10px, #2B1F3D 10px 22px)' }} />
        <div style={{ position: 'absolute', right: -10, top: -6 }}><PosArt rot={-20} size={190} /></div>
        <div className="col" style={{ position: 'relative', gap: 12 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--gold)' }}>{t('guideCounts', { p: me.stats.totalPositions, k: me.stats.totalTutorials.kiss, h: me.stats.totalTutorials.hug })}</div>
          <div className="h" style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.15 }}>{t('guides')}</div>
          <button className="btn light" onClick={() => tab({ name: 'positions' })}>{t('guidesOpen')}</button>
        </div>
      </div>

      <div className="col" style={{ gap: 10 }}>
        <div className="h" style={{ fontSize: 16, fontWeight: 700 }}>{t('recent')}</div>
        <div className="grid2">
          {me.recent.slice(0, 3).map(r => (
            <button key={r.id} onClick={() => go(cardRoute(r))} style={{ height: 84, borderRadius: 18, background: '#3A2030', padding: 14, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'flex-end', border: 0, textAlign: 'left' }}>
              {r.kind === 'position' || !r.image
                ? <div className="privBlur" style={{ position: 'absolute', right: r.image ? -6 : -14, top: r.image ? 2 : -4 }}><PosArt rot={r.rot} size={r.image ? 84 : 90} image={r.image} /></div>
                : <><img className="privBlur" src={r.image} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 25%' }} />
                    <span style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #130F1A22 20%, #130F1AE6)' }} /></>}
              <span className="privBlur" style={{ position: 'relative', fontWeight: 700, fontSize: 14 }}>{r.name}</span>
            </button>
          ))}
          {me.recent.length === 0 && (
            <button onClick={() => tab({ name: 'positions' })} style={{ height: 84, borderRadius: 18, background: '#3A2030', padding: 14, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'flex-end', border: 0, textAlign: 'left' }}>
              <div style={{ position: 'absolute', right: -14, top: -4 }}><PosArt rot={30} size={90} /></div>
              <span className="pill" style={{ position: 'absolute', top: 10, left: 10, background: 'var(--text)', color: 'var(--ink)' }}>{t('newBadge')}</span>
              <span style={{ position: 'relative', fontWeight: 700, fontSize: 14 }}>{t('guides')}</span>
            </button>
          )}
          <button onClick={() => tab({ name: 'education' })} style={{ height: 84, borderRadius: 18, background: '#1E2C33', padding: 14, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'flex-end', border: 0, textAlign: 'left' }}>
            <span style={{ position: 'absolute', right: 8, top: 8 }}><IBook size={56} color="#7FB8E8" sw={1.5} /></span>
            <span style={{ position: 'relative', fontWeight: 700, fontSize: 14 }}>{t('education')}</span>
          </button>
        </div>
      </div>

      <VideoRow />

      <DailyCard />
    </div>
  );
}
