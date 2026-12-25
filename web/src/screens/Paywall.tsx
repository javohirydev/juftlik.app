import { useEffect, useState } from 'react';
import type { PlanId, PlanView } from '../../../shared/types';
import { ICheck, IClose, IStar, Mascot } from '../components/Icons';
import { useApp } from '../store';
import { haptic, tg } from '../telegram';

export function Paywall() {
  const { me, setMe, api, t, toast, back, refreshMe, lang } = useApp();
  const [plans, setPlans] = useState<PlanView[]>([]);
  const [sel, setSel] = useState<PlanId>('year');
  const [busy, setBusy] = useState(false);
  useEffect(() => { api.plans().then(setPlans).catch(() => {}); }, [api]);

  const meta: Record<PlanId, [string, string]> = { year: [t('planYear'), t('planYearSub')], month: [t('planMonth'), t('planMonthSub')], day: [t('planDay'), t('planDaySub')] };

  const pay = async () => {
    setBusy(true);
    try {
      const inv = await api.invoice(sel);
      if (inv.dev) {
        const stars = plans.find(p => p.id === sel)?.stars ?? 0;
        if (window.confirm(t('devPayConfirm', { n: stars }))) { setMe(await api.devConfirm(inv.paymentId)); haptic.ok(); toast(t('paid')); back(); }
      } else if (inv.invoiceLink) {
        tg.openInvoice(inv.invoiceLink, async status => {
          if (status === 'paid') {
            // Bot successful_payment ni qabul qilguncha biroz kutamiz
            for (let i = 0; i < 6; i++) { await new Promise(r => setTimeout(r, 1000)); await refreshMe(); }
            haptic.ok(); toast(t('paid')); back();
          } else if (status === 'failed') { haptic.err(); toast(t('payFailed')); }
        });
      }
    } catch { toast(t('error')); }
    setBusy(false);
  };

  if (me.premium) {
    return (
      <div className="screen noNav" style={{ alignItems: 'center', textAlign: 'center', paddingTop: 80 }}>
        <Mascot size={110} />
        <div className="h" style={{ fontSize: 24, fontWeight: 700 }}>Juftlik Premium</div>
        <div className="muted">{t('premiumActive', { date: me.premiumUntil ? new Date(me.premiumUntil).toLocaleDateString(lang) : '' })}</div>
        <button className="btn light" onClick={back}>{t('back')}</button>
      </div>
    );
  }

  return (
    <div className="screen noNav" style={{ background: 'radial-gradient(circle at 50% 0%, #3A2B52, transparent 60%)' }}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <button className="iconBtn" aria-label={t('back')} onClick={back}><IClose size={20} /></button>
        <button onClick={() => refreshMe().then(m => toast(m.premium ? t('paid') : t('payFailed')))} style={{ background: 'none', border: 0, color: 'var(--muted)', fontSize: 13, fontWeight: 600 }}>{t('restore')}</button>
      </div>
      <div className="col" style={{ alignItems: 'center', gap: 8, textAlign: 'center' }}>
        <Mascot size={86} />
        <div className="h" style={{ fontSize: 26, fontWeight: 700 }}>Juftlik <span style={{ color: 'var(--gold)' }}>Premium</span></div>
        <div className="muted">{t('oneSub')}</div>
      </div>
      <div className="col" style={{ gap: 10 }}>
        {[t('pw1', { n: me.stats.totalPositions, m: me.stats.totalTutorials.kiss + me.stats.totalTutorials.hug }), t('pw2'), t('pw3'), t('pw4')].map(f => (
          <div key={f} className="row" style={{ gap: 10 }}><ICheck size={18} color="#FFC96B" sw={3} style={{ flex: 'none' }} /><span style={{ fontSize: 14, fontWeight: 600 }}>{f}</span></div>
        ))}
      </div>
      <div className="col" style={{ gap: 10 }}>
        {(['year', 'month', 'day'] as PlanId[]).map(id => {
          const on = sel === id; const p = plans.find(x => x.id === id);
          return (
            <button key={id} onClick={() => { haptic.sel(); setSel(id); }} className="row" style={{ position: 'relative', padding: '16px 16px', borderRadius: 18, background: on ? 'var(--plum)' : 'var(--card)', border: `2px solid ${on ? 'var(--gold)' : 'var(--line)'}`, textAlign: 'left' }}>
              <span style={{ width: 22, height: 22, borderRadius: '50%', border: `2px solid ${on ? 'var(--gold)' : '#3A3046'}`, background: on ? 'var(--gold)' : 'transparent', flex: 'none' }} />
              <div className="col" style={{ flex: 1, gap: 3 }}><span style={{ fontWeight: 700 }}>{meta[id][0]}</span><span className="muted small">{meta[id][1]}</span></div>
              <span className="row" style={{ gap: 4, fontWeight: 800 }}><IStar size={16} color="#FFC96B" />{p ? p.stars : '[NARX]'}</span>
              {id === 'year' && <span className="pill" style={{ position: 'absolute', top: -10, right: 14, background: 'var(--gold)', color: 'var(--ink)' }}>{t('best')}</span>}
            </button>
          );
        })}
      </div>
      <button className="btn coral" disabled={busy} onClick={pay}><IStar size={18} color="#1A0F14" />{t('payStars')}</button>
      <div className="muted small" style={{ textAlign: 'center', lineHeight: 1.4 }}>{t('payNote')}</div>
    </div>
  );
}
