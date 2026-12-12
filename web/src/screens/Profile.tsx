import { useState } from 'react';
import type { Lang } from '../../../shared/types';
import { LANG_NAMES } from '../i18n';
import { IChevron, IGlobe, IHelp, IShield, IStar, ITrash } from '../components/Icons';
import { Sheet, Toggle } from '../components/ui';
import { useApp } from '../store';
import { confirmDialog, tg } from '../telegram';
import { PinPad, pinKey } from './PinLock';

export function Profile({ onDeleted }: { onDeleted(): void }) {
  const { me, setMe, api, t, go, toast } = useApp();
  const [pinSetup, setPinSetup] = useState(false);
  const [info, setInfo] = useState<'' | 'help' | 'privacy'>('');
  const [, force] = useState(0);
  const hasPin = !!localStorage.getItem(pinKey(me.id));
  const levelNames = t('levelNames').split(',');

  const cycleLang = async () => {
    const order: Lang[] = ['uz', 'ru', 'en'];
    const next = order[(order.indexOf(me.lang) + 1) % 3];
    setMe({ ...me, lang: next }); setMe(await api.updateMe({ lang: next }));
  };
  const setSetting = async (k: 'notifications' | 'privateMode', v: boolean) => {
    setMe({ ...me, settings: { ...me.settings, [k]: v } });
    setMe(await api.updateMe({ settings: { [k]: v } }));
  };
  const togglePin = (v: boolean) => { if (v) setPinSetup(true); else { localStorage.removeItem(pinKey(me.id)); force(x => x + 1); } };
  const del = async () => {
    if (!(await confirmDialog(t('deleteConfirm')))) return;
    await api.deleteMe(); localStorage.removeItem(pinKey(me.id)); toast(t('deleted')); onDeleted();
  };

  const toggles = [
    { k: 'pin', t: t('pinLock'), s: t('pinLockSub'), on: hasPin, set: togglePin },
    { k: 'n', t: t('notif'), s: t('notifSub'), on: me.settings.notifications, set: (v: boolean) => setSetting('notifications', v) },
    { k: 'p', t: t('privateMode'), s: t('privateModeSub'), on: me.settings.privateMode, set: (v: boolean) => setSetting('privateMode', v) },
  ];

  return (
    <div className="screen">
      <div className="col" style={{ alignItems: 'center', gap: 8, paddingTop: 10 }}>
        <div style={{ width: 84, height: 84, borderRadius: '50%', background: 'var(--card2)', border: '3px solid var(--coral)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 30 }}>{me.firstName[0]}</div>
        <div className="h" style={{ fontSize: 22, fontWeight: 700 }}>{me.firstName}</div>
        <div className="muted small">{t('levelN', { n: me.level })} · {levelNames[Math.min(me.level, levelNames.length) - 1]}</div>
        <div className="progress" style={{ width: 160 }}><div style={{ width: `${me.levelProgress * 100}%`, background: 'var(--gold)' }} /></div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {[[me.stats.done, t('doneCount')], [me.streak.current, t('streakDays')], [me.stats.read, t('articles')]].map(([n, l]) => (
          <div key={String(l)} className="card col" style={{ padding: '14px 8px', alignItems: 'center', gap: 4 }}><span className="h" style={{ fontSize: 22, fontWeight: 700 }}>{n}</span><span className="muted small">{l}</span></div>
        ))}
      </div>
      <button className="card row" style={{ padding: 16, textAlign: 'left' }} onClick={() => go({ name: 'partner' })}>
        <svg width="36" height="36" viewBox="0 0 48 48" aria-hidden="true"><circle cx="18" cy="24" r="13" fill="#B79CFF" /><circle cx="30" cy="24" r="13" fill="#FF7A59" opacity=".85" /></svg>
        <span style={{ flex: 1, fontWeight: 700 }}>{me.partner ? t('connectedWith', { name: me.partner.firstName }) : t('notConnected')}</span>
        <span className="muted small">{me.partner ? '' : t('inviteSend')}</span><IChevron size={18} color="#B3A8BD" />
      </button>
      <div className="card">
        <button className="listItem" onClick={cycleLang}><IGlobe size={20} color="#B3A8BD" /><span style={{ flex: 1, fontWeight: 600 }}>{t('language')}</span><span className="muted">{LANG_NAMES[me.lang]}</span><IChevron size={18} color="#B3A8BD" /></button>
        {toggles.map(x => (
          <div key={x.k} className="listItem">
            <div className="col" style={{ flex: 1, gap: 3 }}><span style={{ fontWeight: 600 }}>{x.t}</span><span className="muted small">{x.s}</span></div>
            <Toggle on={x.on} onChange={x.set} label={x.t} />
          </div>
        ))}
      </div>
      <button className="card row" style={{ padding: 16, textAlign: 'left', background: 'linear-gradient(90deg,#2B1F3D,#1F1928)' }} onClick={() => go({ name: 'paywall' })}>
        <IStar size={22} color="#FFC96B" /><span style={{ flex: 1, fontWeight: 700 }}>{t('premium')}</span>
        <span className="pill" style={{ background: me.premium ? 'var(--mint)' : 'var(--gold)', color: 'var(--ink)' }}>{me.premium ? t('active') : t('activate')}</span>
      </button>
      <div className="card">
        <button className="listItem" onClick={() => setInfo('help')}><IHelp size={20} color="#B3A8BD" /><span style={{ flex: 1, fontWeight: 600 }}>{t('help')}</span><IChevron size={18} color="#B3A8BD" /></button>
        <button className="listItem" onClick={() => setInfo('privacy')}><IShield size={20} color="#B3A8BD" /><span style={{ flex: 1, fontWeight: 600 }}>{t('privacy')}</span><IChevron size={18} color="#B3A8BD" /></button>
        <button className="listItem" onClick={del} style={{ color: '#FF8A8A' }}><ITrash size={20} /><span style={{ flex: 1, fontWeight: 600 }}>{t('deleteAll')}</span></button>
      </div>
      {me.devMode && <div className="muted small" style={{ textAlign: 'center' }}>DEV · Telegram ID {me.id} · <a href="?dev_user=2" onClick={() => localStorage.setItem('yaqin.devUser', '2')} style={{ textDecoration: 'underline' }}>2-foydalanuvchi</a></div>}
      {pinSetup && <Sheet onClose={() => setPinSetup(false)}><PinPad t={t} userId={me.id} mode="set" onDone={() => { setPinSetup(false); force(x => x + 1); }} onCancel={() => setPinSetup(false)} /></Sheet>}
      {info && <Sheet onClose={() => setInfo('')}>
        <div className="h" style={{ fontWeight: 700, fontSize: 18 }}>{info === 'help' ? t('help') : t('privacy')}</div>
        <div className="muted" style={{ lineHeight: 1.5 }}>{info === 'help' ? t('helpText') : t('privacyText')}</div>
        <button className="btn light" onClick={() => setInfo('')}>OK</button>
      </Sheet>}
    </div>
  );
}
// tg import ishlatilmasa ham, kelajakda support chat uchun kerak bo'ladi
void tg;
