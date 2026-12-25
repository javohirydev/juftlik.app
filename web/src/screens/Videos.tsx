import { useCallback, useEffect, useRef, useState } from 'react';
import type { VideoCat, VideoView } from '../../../shared/types';
import { Flame, IBookmark, IDown, IHeart, ILock, IPlay, IShare, ISound, IUp } from '../components/Icons';
import { Spinner } from '../components/ui';
import { useApp } from '../store';
import { haptic, tg } from '../telegram';

const PLACEHOLDER_SECONDS = 15; // video fayli bo'lmagan namuna uchun

/** To'liq ekranli qisqa videolar (Shorts uslubida): kategoriya, ovoz, like, saqlash, ulashish, quiz */
export function Videos({ startId }: { startId?: number }) {
  const { api, t, me, go, refreshMe, toast } = useApp();
  const [cat, setCat] = useState<VideoCat | 'all'>('all');
  const [list, setList] = useState<VideoView[] | null>(null);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true); // brauzerlar avtoijroga faqat ovozsiz ruxsat beradi
  const [quizOpen, setQuizOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [justGained, setJustGained] = useState(false);
  const videoEl = useRef<HTMLVideoElement>(null);
  const swipe = useRef<{ y: number; t: number } | null>(null);
  const firstLoad = useRef(true);
  const chips = useRef<HTMLDivElement>(null);

  // Ro'yxat yangilanganda kategoriyalar qatori qayta chiziladi, tanlangani ko'rinib tursin
  useEffect(() => { chips.current?.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: 'nearest', inline: 'center' }); }, [cat, list]);

  useEffect(() => {
    setList(null);
    api.videos(cat === 'all' ? undefined : cat).then(l => {
      setList(l);
      const idx = firstLoad.current && startId ? Math.max(0, l.findIndex(v => v.id === startId)) : 0;
      firstLoad.current = false;
      setI(idx);
    }).catch(() => setList([]));
  }, [api, cat, me.lang, me.premium]);

  const v = list?.[i];

  // Video almashganda holatni tiklash va ko'rishni hisoblash
  useEffect(() => {
    if (!v) return;
    setPaused(false); setQuizOpen(false); setProgress(0); setJustGained(false);
    if (!v.locked) api.videoView(v.id).catch(() => {});
  }, [v?.id]);

  // Video fayli yo'q namunalar uchun soxta progress
  useEffect(() => {
    if (!v || v.src || v.locked || paused) return;
    const id = setInterval(() => setProgress(p => (p >= 1 ? 0 : p + 0.1 / PLACEHOLDER_SECONDS)), 100);
    return () => clearInterval(id);
  }, [v?.id, v?.src, v?.locked, paused]);

  useEffect(() => {
    const el = videoEl.current; if (!el) return;
    if (paused) el.pause(); else el.play().catch(() => {});
  }, [paused, v?.id]);

  const patch = (p: Partial<VideoView>) => setList(l => l && l.map((x, k) => (k === i ? { ...x, ...p } : x)));
  const next = useCallback(() => { if (list?.length) { haptic.sel(); setI(k => (k + 1) % list.length); } }, [list]);
  const prev = useCallback(() => { if (list?.length) { haptic.sel(); setI(k => (k - 1 + list.length) % list.length); } }, [list]);

  if (!list) return <div className="videoScreen"><Spinner /></div>;

  const like = async () => { if (!v) return; haptic.tap(); const r = await api.likeVideo(v.id); patch({ liked: r.liked, likes: r.likes }); };
  const save = async () => { if (!v) return; haptic.tap(); const r = await api.saveVideo(v.id); patch({ saved: r.saved }); };
  const share = () => {
    if (!v) return;
    const link = me.inviteLink.replace(/inv_[^&]+/, `v_${v.id}`);
    tg.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(t('vidShareText') + ' ' + v.title)}`);
  };
  const answer = async (k: number) => {
    if (!v || v.answer !== undefined) return;
    try {
      const r = await api.answerVideo(v.id, k);
      patch({ answer: r.answer, ok: r.ok });
      if (r.correct) haptic.ok(); else haptic.err();
      if (r.gained) { setJustGained(true); refreshMe(); }
    } catch { toast(t('error')); }
  };

  const onDown = (e: React.PointerEvent) => { swipe.current = { y: e.clientY, t: Date.now() }; };
  const onUp = (e: React.PointerEvent) => {
    const s = swipe.current; swipe.current = null; if (!s) return;
    const dy = e.clientY - s.y;
    if (dy < -60) next(); else if (dy > 60) prev();
    else if (Math.abs(dy) < 10 && !v?.locked) setPaused(p => !p);
  };

  const cats: [VideoCat | 'all', string][] = [['all', t('vidAll')], ['men', t('vidMen')], ['women', t('vidWomen')], ['kiss', t('kind_kiss')], ['hug', t('kind_hug')]];
  const feedback = v?.answer === undefined ? '' : v.answer === v.ok ? (justGained ? t('quizRight') : t('quizRightAgain')) : t('quizWrong');

  return (
    <div className="videoScreen">
      <div className="vStage" style={{ background: v ? `linear-gradient(180deg, ${v.color}, #130F1A)` : undefined }}>
        <div className="vRings" />
        {v && !v.locked && (v.src ? (
          <video ref={videoEl} key={v.id} src={v.src} poster={v.poster} className="vMedia" playsInline loop muted={muted} autoPlay
            onTimeUpdate={e => { const el = e.currentTarget; if (el.duration) setProgress(el.currentTime / el.duration); }}
            onEnded={next} />
        ) : (
          <div className={'vMascot' + (paused ? ' still' : '')} aria-hidden="true">
            <svg width="160" height="186" viewBox="0 0 120 140"><ellipse cx="60" cy="134" rx="34" ry="5" fill="#000" opacity=".35" /><path d="M60 6C80 40 108 58 108 90a48 48 0 01-96 0C12 60 40 44 60 6z" fill="#FF7A59" /><path d="M60 44c11 17 26 28 26 50a26 26 0 01-52 0c0-19 15-31 26-50z" fill="#FFC96B" /><circle cx="49" cy="92" r="6" fill="#1A0F14" /><circle cx="71" cy="92" r="6" fill="#1A0F14" /><circle cx="51" cy="90" r="2" fill="#fff" /><circle cx="73" cy="90" r="2" fill="#fff" /><path d="M52 104q8 7 16 0" stroke="#1A0F14" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
          </div>
        ))}
        <button className="vTap" aria-label={t('vidPlayPause')} onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={() => (swipe.current = null)} />
        {paused && !v?.locked && <div className="vPaused" aria-hidden="true"><IPlay size={34} color="#fff" /></div>}

        {/* Yuqori panel */}
        <div className="vTop">
          <div className="h" style={{ fontSize: 19, fontWeight: 700, marginRight: 2 }}>{t('navVideo')}</div>
          <div className="vChips" ref={chips}>
            {cats.map(([id, label]) => (
              <button key={id} className="vChip" aria-pressed={cat === id} onClick={() => { haptic.sel(); setCat(id); }} style={cat === id ? { background: 'var(--text)', color: 'var(--ink)' } : undefined}>{label}</button>
            ))}
          </div>
          <button className="vRound" aria-label={t('vidSound')} aria-pressed={!muted} onClick={() => setMuted(m => !m)}><ISound muted={muted} /></button>
        </div>

        {!v ? <div className="vEmpty muted">{t('vidEmpty')}</div> : <>
          <div className="vMeta">
            <div className="row" style={{ gap: 8 }}>
              <span className="vAvatar"><Flame size={16} inner="#FF7A59" /></span>
              <div style={{ fontSize: 13, fontWeight: 800, lineHeight: 1.15 }}>Juftlik<br />Uchqun</div>
            </div>
            {v.ep && <span className="pill" style={{ background: 'var(--gold)', color: 'var(--ink)', fontSize: 12, padding: '6px 12px' }}>{v.ep}</span>}
          </div>
          <div className="vTopic">{v.topic}</div>

          {v.locked ? (
            <div className="vLocked">
              <ILock size={34} color="#FFC96B" sw={2.2} />
              <div className="h" style={{ fontSize: 18, fontWeight: 700 }}>{t('vidLocked')}</div>
              <button className="btn coral" style={{ width: 'auto' }} onClick={() => go({ name: 'paywall' })}>{t('vidUnlock')}</button>
            </div>
          ) : (v.sub1 || v.sub2) && (
            <div className="vSubs" style={{ opacity: quizOpen ? 0 : 1 }}>{v.sub1} <span style={{ color: 'var(--gold)' }}>{v.sub2}</span></div>
          )}

          <div className="vRail">
            <button className="vRailBtn" aria-label={t('vidLike')} aria-pressed={v.liked} onClick={like}>
              <span style={{ background: v.liked ? 'var(--text)' : '#FFFFFF22' }}><IHeart size={26} color={v.liked ? '#FF5C7A' : '#fff'} filled={v.liked} /></span>{v.likes}
            </button>
            <button className="vRailBtn" aria-pressed={v.saved} onClick={save}><span><IBookmark size={22} color="#fff" filled={v.saved} /></span>{t('vidSave')}</button>
            <button className="vRailBtn" onClick={share}><span><IShare size={22} color="#fff" /></span>{t('vidShare')}</button>
            <button className="vRailBtn" onClick={next}><span><IDown size={22} color="#fff" sw={2.5} /></span>{t('vidNext')}</button>
          </div>

          <div className="vBottom">
            <div style={{ fontSize: 17, fontWeight: 800, textShadow: '0 2px 8px #000' }}>{v.title}</div>
            {!v.locked && v.q && (
              <div className="vQuiz">
                <button className="vQuizHead" aria-expanded={quizOpen} onClick={() => setQuizOpen(o => !o)}>
                  {t('quizOpen')}<span style={{ transform: quizOpen ? 'rotate(180deg)' : undefined, display: 'flex', transition: 'transform .2s' }}><IUp size={18} color="#F6F1F7" sw={2.5} /></span>
                </button>
                {quizOpen && (
                  <div className="col" style={{ padding: '0 12px 12px', gap: 8 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, padding: '0 4px 4px' }}>{v.q}</div>
                    {v.opts.map((o, k) => {
                      const answered = v.answer !== undefined;
                      const right = answered && k === v.ok; const wrong = answered && k === v.answer && k !== v.ok;
                      return (
                        <button key={k} className="vOpt" disabled={answered} onClick={() => answer(k)}
                          style={{ background: right ? '#1F4A3E' : wrong ? '#4A1F1F' : '#FFFFFF10', borderColor: right ? 'var(--mint)' : wrong ? '#FF8A8A' : '#FFFFFF22' }}>{o}</button>
                      );
                    })}
                    <div style={{ fontSize: 13, fontWeight: 700, color: v.answer === v.ok ? 'var(--mint)' : '#FF8A8A', minHeight: 16, padding: '0 4px' }}>{feedback}</div>
                  </div>
                )}
              </div>
            )}
          </div>
        </>}
        <div className="vProgress"><div style={{ width: `${progress * 100}%` }} /></div>
      </div>
    </div>
  );
}
