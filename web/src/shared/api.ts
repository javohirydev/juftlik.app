// Framework'ga bog'liq bo'lmagan API mijoz: keyingi React Native ilovada ham ishlatiladi.
import type { ArticleCard, ArticleFull, DailyView, Kind, MeView, PlanId, PlanView, PositionCard, PositionFull, VideoCat, VideoView } from '../../../shared/types';

export class ApiError extends Error { constructor(public status: number, public code: string) { super(code); } }

export function createApi(base: string, getToken: () => string | null) {
  async function req<T>(method: string, path: string, body?: unknown): Promise<T> {
    const token = getToken();
    const r = await fetch(base + path, {
      method,
      headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new ApiError(r.status, data.error || 'error');
    return data as T;
  }
  return {
    auth: (initData: string) => req<{ token: string; me: MeView; joined: boolean }>('POST', '/auth', { initData, tzOffset: new Date().getTimezoneOffset() }),
    me: () => req<MeView>('GET', '/me'),
    updateMe: (patch: Partial<Pick<MeView, 'lang' | 'years' | 'onboarded'>> & { settings?: Partial<MeView['settings']> }) => req<MeView>('PATCH', '/me', patch),
    deleteMe: () => req<{ ok: true }>('DELETE', '/me'),
    positions: (kind: Kind = 'position') => req<PositionCard[]>('GET', `/positions?kind=${kind}`),
    dailyTutorial: () => req<PositionCard | null>('GET', '/daily-tutorial'),
    position: (id: number) => req<PositionFull>('GET', `/positions/${id}`),
    openPosition: (id: number) => req<PositionFull>('POST', `/positions/${id}/open`),
    toggleDone: (id: number) => req<{ done: boolean; xp: number }>('POST', `/positions/${id}/done`),
    toggleFav: (id: number) => req<{ fav: boolean }>('POST', `/positions/${id}/fav`),
    resetPositions: () => req<MeView>('POST', '/positions/reset'),
    wheel: (kind: Kind, place?: string) => req<PositionFull>('POST', '/wheel', { kind, place }),
    articles: (section?: string) => req<ArticleCard[]>('GET', `/articles${section ? `?section=${section}` : ''}`),
    article: (id: number) => req<ArticleFull>('GET', `/articles/${id}`),
    vote: (id: number, v: 1 | -1) => req<{ vote: number }>('POST', `/articles/${id}/vote`, { v }),
    videos: (cat?: VideoCat) => req<VideoView[]>('GET', `/videos${cat ? `?cat=${cat}` : ''}`),
    videoView: (id: number) => req<{ ok: true }>('POST', `/videos/${id}/view`),
    likeVideo: (id: number) => req<{ liked: boolean; likes: number }>('POST', `/videos/${id}/like`),
    saveVideo: (id: number) => req<{ saved: boolean }>('POST', `/videos/${id}/save`),
    answerVideo: (id: number, i: number) => req<{ answer: number; ok: number; correct: boolean; gained: number; xp: number }>('POST', `/videos/${id}/answer`, { i }),
    joinPartner: (code: string) => req<MeView>('POST', '/partner/join', { code }),
    unlinkPartner: () => req<MeView>('POST', '/partner/unlink'),
    daily: () => req<DailyView>('GET', '/daily'),
    answerDaily: (answer: string) => req<DailyView>('POST', '/daily', { answer }),
    plans: () => req<PlanView[]>('GET', '/plans'),
    invoice: (plan: PlanId) => req<{ paymentId: number; invoiceLink?: string; dev?: boolean }>('POST', '/payments/invoice', { plan }),
    devConfirm: (paymentId: number) => req<MeView>('POST', '/payments/dev-confirm', { paymentId }),
  };
}
export type Api = ReturnType<typeof createApi>;
