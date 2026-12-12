import { useState } from 'react';
import { ICheck } from '../components/Icons';
import { Sheet, TopBar } from '../components/ui';
import { useApp } from '../store';
import { confirmDialog, haptic, tg } from '../telegram';

export function Partner() {
  const { me, setMe, api, t, toast } = useApp();
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [code, setCode] = useState('');
  const [err, setErr] = useState('');

  const invite = () => {
    const url = `https://t.me/share/url?url=${encodeURIComponent(me.inviteLink)}&text=${encodeURIComponent(t('inviteText'))}`;
    tg.openTelegramLink(url); setSent(true); haptic.ok();
  };
  const copy = async () => { try { await navigator.clipboard.writeText(me.inviteCode); } catch {} setCopied(true); haptic.tap(); };
  const join = async () => {
    setErr('');
    try { setMe(await api.joinPartner(code)); setSheet(false); toast(t('joinedToast')); haptic.ok(); }
    catch { setErr(t('codeWrong')); haptic.err(); }
  };
  const unlink = async () => { if (await confirmDialog(t('unlinkConfirm'))) setMe(await api.unlinkPartner()); };

  const p = me.partner;
  return (
    <div className="screen noNav">
      <TopBar title="" />
      <div className="row" style={{ justifyContent: 'center', gap: 0, padding: '10px 0' }}>
        <div style={{ width: 84, height: 84, borderRadius: '50%', background: 'var(--card2)', border: '3px solid var(--coral)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 28 }}>{me.firstName[0]}</div>
        <div style={{ width: 40, height: 3, background: p || sent ? 'var(--lav)' : '#3A3046' }} />
        <div style={{ width: 84, height: 84, borderRadius: '50%', background: p ? 'var(--card2)' : sent ? 'var(--plum)' : 'transparent', border: `3px ${p ? 'solid' : 'dashed'} ${p || sent ? 'var(--lav)' : '#4A3A66'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 28, color: 'var(--lav)' }}>{p ? p.firstName[0] : sent ? '?' : '+'}</div>
      </div>
      <div className="col" style={{ gap: 8, textAlign: 'center' }}>
        <div className="h" style={{ fontSize: 24, fontWeight: 700 }}>{p ? t('connectedTitle') : sent ? t('partnerSent') : t('partnerTitle')}</div>
        <div className="muted" style={{ lineHeight: 1.5 }}>{p ? t('connectedSub', { name: p.firstName }) : sent ? t('partnerSentSub') : t('partnerSub')}</div>
      </div>
      <div className="card col" style={{ padding: '6px 0' }}>
        {[t('pf1'), t('pf2'), t('pf3')].map(f => (
          <div key={f} className="listItem"><span style={{ width: 26, height: 26, borderRadius: 8, background: 'var(--lav)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><ICheck size={14} color="#1A0F14" sw={3} /></span><span style={{ fontSize: 14, fontWeight: 600 }}>{f}</span></div>
        ))}
      </div>
      {p ? (
        <button className="btn danger" onClick={unlink}>{t('unlink')}</button>
      ) : (
        <>
          <div className="card row" style={{ padding: 16, justifyContent: 'space-between' }}>
            <div className="col" style={{ gap: 4 }}>
              <span className="muted small">{t('yourCode')}</span>
              <span className="h" style={{ fontSize: 22, fontWeight: 700, color: 'var(--gold)', letterSpacing: 1 }}>{me.inviteCode}</span>
            </div>
            <button className="btn ghost small" style={{ width: 'auto' }} onClick={copy}>{copied ? t('copied') : t('copy')}</button>
          </div>
          <button className="btn coral" onClick={invite}>{t('sendInvite')}</button>
          <button className="btn ghost" onClick={() => setSheet(true)}>{t('haveCode')}</button>
        </>
      )}
      {sheet && (
        <Sheet onClose={() => setSheet(false)}>
          <div className="h" style={{ fontWeight: 700, fontSize: 18 }}>{t('enterCode')}</div>
          <input className="input" autoFocus value={code} onChange={e => setCode(e.target.value.toUpperCase())} placeholder="YQ-0000" aria-label={t('enterCode')} />
          {err && <div style={{ color: '#FF8A8A', fontSize: 14 }}>{err}</div>}
          <button className="btn coral" disabled={code.length < 4} onClick={join}>{t('join')}</button>
        </Sheet>
      )}
    </div>
  );
}
