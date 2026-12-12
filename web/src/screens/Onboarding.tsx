import { useState } from 'react';
import type { Lang } from '../../../shared/types';
import { LANG_NAMES } from '../i18n';
import { Mascot, ICheck } from '../components/Icons';
import { useApp } from '../store';
import { haptic } from '../telegram';

export function Onboarding() {
  const { me, setMe, api, t, toast } = useApp();
  const [step, setStep] = useState(0);
  const [years, setYears] = useState(1);
  const [busy, setBusy] = useState(false);

  const pickLang = async (l: Lang) => { haptic.sel(); setMe({ ...me, lang: l }); api.updateMe({ lang: l }).catch(() => {}); };
  const finish = async () => {
    setBusy(true);
    try { setMe(await api.updateMe({ years, onboarded: true })); haptic.ok(); } catch { toast(t('error')); setBusy(false); }
  };
  const total = me.stats.totalPositions;

  return (
    <div className="screen noNav" style={{ minHeight: '100vh', justifyContent: 'space-between' }}>
      <div className="row" style={{ justifyContent: 'center', gap: 6, paddingTop: 4 }}>
        {[0, 1, 2].map(i => <div key={i} style={{ width: i === step ? 28 : 8, height: 8, borderRadius: 99, background: i <= step ? 'var(--coral)' : '#3A3046', transition: 'width .2s' }} />)}
      </div>

      {step === 0 && (
        <div className="col" style={{ gap: 18 }}>
          <div className="col" style={{ gap: 8, alignItems: 'center', textAlign: 'center' }}>
            <Mascot size={90} />
            <div className="h" style={{ fontSize: 24, fontWeight: 700 }}>{t('chooseLang')}</div>
            <div className="muted" style={{ fontSize: 14 }}>{t('chooseLangSub')}</div>
          </div>
          <div className="col" style={{ gap: 10 }}>
            {(['uz', 'ru', 'en'] as Lang[]).map(l => {
              const on = me.lang === l;
              return (
                <button key={l} onClick={() => pickLang(l)} className="row" style={{ height: 64, borderRadius: 18, padding: '0 18px', background: on ? 'var(--plum)' : 'var(--card)', border: `2px solid ${on ? 'var(--coral)' : 'var(--line)'}` }}>
                  <span className="h" style={{ width: 40, fontWeight: 700, color: 'var(--gold)', fontSize: 14 }}>{l.toUpperCase()}</span>
                  <span style={{ flex: 1, textAlign: 'left', fontWeight: 700, fontSize: 16 }}>{LANG_NAMES[l]}</span>
                  <span style={{ width: 22, height: 22, borderRadius: '50%', border: `2px solid ${on ? 'var(--coral)' : '#3A3046'}`, background: on ? 'var(--coral)' : 'transparent' }} />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="col" style={{ gap: 18, alignItems: 'center', textAlign: 'center' }}>
          <Mascot size={130} />
          <div className="h" style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.2 }}>{t('helloTitle')}</div>
          <div className="muted" style={{ fontSize: 15, lineHeight: 1.5 }}>{t('helloSub')}</div>
          <div className="col" style={{ gap: 10, width: '100%', textAlign: 'left' }}>
            {[t('feat1', { n: total }), t('feat2'), t('feat3')].map(f => (
              <div key={f} className="card row" style={{ padding: '14px 16px' }}>
                <span style={{ width: 28, height: 28, borderRadius: 9, background: 'var(--coral)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ICheck size={16} color="#1A0F14" sw={3} /></span>
                <span style={{ fontWeight: 600 }}>{f}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="col" style={{ gap: 18 }}>
          <div className="col" style={{ gap: 8 }}>
            <div className="h" style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.25 }}>{t('yearsTitle')}</div>
            <div className="muted">{t('yearsSub')}</div>
          </div>
          <div className="col" style={{ gap: 10 }}>
            {(['years0', 'years1', 'years2', 'years3'] as const).map((k, i) => (
              <button key={k} onClick={() => { haptic.sel(); setYears(i); }} style={{ height: 60, borderRadius: 18, padding: '0 18px', textAlign: 'left', fontWeight: 700, fontSize: 16, background: i === years ? '#3A2430' : 'var(--card)', border: `2px solid ${i === years ? 'var(--coral)' : 'var(--line)'}` }}>{t(k)}</button>
            ))}
          </div>
        </div>
      )}

      <div className="col" style={{ gap: 12 }}>
        {step === 0 && <button className="btn light" onClick={() => setStep(1)}>{t('continue')}</button>}
        {step === 1 && <>
          <button className="btn coral" onClick={() => setStep(2)}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="#1A0F14" d="M21.9 4.6l-3.1 14.7c-.2 1-.9 1.3-1.7.8l-4.7-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.8 8.8-8c.4-.3-.1-.5-.6-.2L6.7 13.2 2 11.7c-1-.3-1-1 .2-1.5L20.6 3.1c.9-.3 1.6.2 1.3 1.5z" /></svg>
            {t('tgContinue')}
          </button>
          <div className="muted small" style={{ textAlign: 'center', lineHeight: 1.4 }}>{t('consent')}</div>
        </>}
        {step === 2 && <button className="btn light" disabled={busy} onClick={finish}>{t('start')}</button>}
      </div>
    </div>
  );
}
