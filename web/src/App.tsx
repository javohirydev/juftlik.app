import { useEffect, useState } from 'react';
import type { MeView } from '../../shared/types';
import { makeT } from './i18n';
import { BottomNav, Spinner } from './components/ui';
import { api, AppProvider, setToken, useApp } from './store';
import { insideTelegram, tg } from './telegram';
import { Onboarding } from './screens/Onboarding';
import { PinPad, pinKey } from './screens/PinLock';
import { Home } from './screens/Home';
import { Streak } from './screens/Streak';
import { Partner } from './screens/Partner';
import { Paywall } from './screens/Paywall';
import { Profile } from './screens/Profile';
import { Guide } from './screens/Guide';
import { Scratch } from './screens/Scratch';
import { Position } from './screens/Position';
import { Tutorial } from './screens/Tutorial';
import { Wheel } from './screens/Wheel';
import { Article, Education } from './screens/Education';
import { Videos } from './screens/Videos';
import type { Route } from './store';

function Router({ onDeleted }: { onDeleted(): void }) {
  const { route, me } = useApp();
  if (!me.onboarded) return <Onboarding />;
  const tabs = ['home', 'positions', 'videos', 'education', 'profile'];
  let el: JSX.Element;
  switch (route.name) {
    case 'home': el = <Home />; break;
    case 'positions': el = <Guide kind={route.kind ?? 'position'} />; break;
    case 'education': el = <Education />; break;
    case 'videos': el = <Videos startId={route.id} />; break;
    case 'profile': el = <Profile onDeleted={onDeleted} />; break;
    case 'streak': el = <Streak />; break;
    case 'partner': el = <Partner />; break;
    case 'paywall': el = <Paywall />; break;
    case 'wheel': el = <Wheel initialKind={route.kind ?? 'position'} />; break;
    case 'scratch': el = <Scratch key={route.id} id={route.id} num={route.num} />; break;
    case 'position': el = <Position key={route.id} id={route.id} />; break;
    case 'tutorial': el = <Tutorial key={route.id} id={route.id} />; break;
    case 'article': el = <Article key={route.id} id={route.id} />; break;
  }
  return <>{el}{tabs.includes(route.name) && <BottomNav />}</>;
}

export function App() {
  const [me, setMe] = useState<MeView | null>(null);
  const [err, setErr] = useState('');
  const [locked, setLocked] = useState(false);
  const [joined, setJoined] = useState(false);
  const [boot, setBoot] = useState(0);

  useEffect(() => {
    api.auth(tg.initData)
      .then(r => { setToken(r.token); setMe(r.me); setJoined(r.joined); setLocked(!!localStorage.getItem(pinKey(r.me.id))); })
      .catch(e => setErr(e.code === 'blocked' ? 'blocked' : 'auth'));
  }, [boot]);

  if (err) return (
    <div className="screen noNav" style={{ textAlign: 'center', paddingTop: 120 }}>
      <div className="h" style={{ fontSize: 20, fontWeight: 700 }}>{err === 'blocked' ? 'Account blocked' : 'Kirish amalga oshmadi'}</div>
      <div className="muted">{insideTelegram ? 'Ilovani bot orqali qayta oching.' : "Server ishlayaptimi? (npm run dev)"}</div>
    </div>
  );
  if (!me) return <Spinner />;
  if (locked) {
    const t = makeT(me.lang);
    return <PinPad t={t} userId={me.id} mode="verify" onDone={() => setLocked(false)} onForgot={async () => {
      if (!window.confirm(t('deleteConfirm'))) return;
      await api.deleteMe(); localStorage.removeItem(pinKey(me.id)); setMe(null); setBoot(b => b + 1);
    }} />;
  }
  return (
    <AppProvider key={boot} initialMe={me} initialRoute={startRoute()}>
      {joined && <JoinedToast />}
      <Router onDeleted={() => { setMe(null); setBoot(b => b + 1); }} />
    </AppProvider>
  );
}

// Ulashilgan havola: startapp=v_<id> bo'lsa, shu videoni ochamiz
function startRoute(): Route | undefined {
  const sp = tg.initDataUnsafe.start_param || new URLSearchParams(location.search).get('startapp') || '';
  const m = sp.match(/^v_(\d+)$/);
  return m ? { name: 'videos', id: Number(m[1]) } : undefined;
}

function JoinedToast() {
  const { toast, t } = useApp();
  useEffect(() => { toast(t('joinedToast')); }, []);
  return null;
}
