import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Kind, Lang, MeView } from '../../shared/types';
import { makeT, type T } from './i18n';
import { createApi, type Api } from './shared/api';
import { haptic, tg } from './telegram';

export type Route =
  | { name: 'home' } | { name: 'positions'; kind?: Kind } | { name: 'education' } | { name: 'profile' } | { name: 'videos'; id?: number }
  | { name: 'streak' } | { name: 'partner' } | { name: 'paywall' } | { name: 'wheel'; kind?: Kind }
  | { name: 'scratch'; id: number; num: number } | { name: 'position'; id: number } | { name: 'tutorial'; id: number } | { name: 'article'; id: number };

/** Karta ochilganda qaysi sahifaga borish: poza yoki o'pish/quchoqlash qo'llanmasi */
export const cardRoute = (c: { id: number; kind: Kind }): Route => ({ name: c.kind === 'position' ? 'position' : 'tutorial', id: c.id });

const TABS = ['home', 'positions', 'videos', 'education', 'profile'];

interface Ctx {
  me: MeView; setMe(m: MeView): void; refreshMe(): Promise<MeView>;
  lang: Lang; t: T; api: Api;
  route: Route; stack: Route[]; go(r: Route): void; replace(r: Route): void; back(): void; tab(r: Route): void;
  toast(msg: string): void;
}

const AppCtx = createContext<Ctx>(null as any);
export const useApp = () => useContext(AppCtx);

let token: string | null = null;
export const api = createApi('/api', () => token);
export function setToken(t: string | null) { token = t; }

export function AppProvider({ initialMe, initialRoute, children }: { initialMe: MeView; initialRoute?: Route; children: ReactNode }) {
  const [me, setMe] = useState(initialMe);
  const [stack, setStack] = useState<Route[]>([initialRoute || { name: 'home' }]);
  const [toastMsg, setToast] = useState('');
  const route = stack[stack.length - 1];
  const t = useMemo(() => makeT(me.lang), [me.lang]);

  const go = useCallback((r: Route) => { haptic.tap(); setStack(s => [...s, r]); window.scrollTo(0, 0); }, []);
  const back = useCallback(() => { setStack(s => (s.length > 1 ? s.slice(0, -1) : s)); window.scrollTo(0, 0); }, []);
  // Joriy sahifani almashtirish (masalan ichki tab), orqaga qaytganda shu holat tiklanadi
  const replace = useCallback((r: Route) => { haptic.sel(); setStack(s => [...s.slice(0, -1), r]); }, []);
  const tab = useCallback((r: Route) => { haptic.sel(); setStack([r]); window.scrollTo(0, 0); }, []);
  const refreshMe = useCallback(async () => { const m = await api.me(); setMe(m); return m; }, []);
  const timer = useRef<number>();
  const toast = useCallback((m: string) => { setToast(m); clearTimeout(timer.current); timer.current = window.setTimeout(() => setToast(''), 2600); }, []);

  // Telegram BackButton: ichki sahifalarda ko'rsatiladi
  useEffect(() => {
    const inner = stack.length > 1 || !TABS.includes(route.name);
    if (inner) { tg.BackButton.show(); tg.BackButton.onClick(back); } else tg.BackButton.hide();
    return () => tg.BackButton.offClick(back);
  }, [stack, route, back]);

  return (
    <AppCtx.Provider value={{ me, setMe, refreshMe, lang: me.lang, t, api, route, stack, go, replace, back, tab, toast }}>
      <div className={me.settings.privateMode ? 'private' : ''}>{children}</div>
      {toastMsg && <div className="toast" role="status">{toastMsg}</div>}
    </AppCtx.Provider>
  );
}
