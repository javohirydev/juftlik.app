import { useEffect, useState } from 'react';
import type { ArticleCard, ArticleFull, Section } from '../../../shared/types';
import { IBook, ICheck } from '../components/Icons';
import { Spinner, TopBar } from '../components/ui';
import { useApp } from '../store';

export function Education() {
  const { api, t, go, me } = useApp();
  const [tab, setTab] = useState<Section>('men');
  const [list, setList] = useState<ArticleCard[] | null>(null);
  useEffect(() => { setList(null); api.articles(tab).then(setList).catch(() => setList([])); }, [api, tab, me.lang]);
  const [feat, ...rest] = list || [];

  return (
    <div className="screen">
      <div className="col" style={{ gap: 6 }}>
        <div className="h" style={{ fontSize: 24, fontWeight: 700 }}>{t('navEdu')}</div>
        <div className="muted" style={{ fontSize: 14 }}>{t('eduSub')}</div>
      </div>
      <div className="seg">
        {(['men', 'women', 'both'] as Section[]).map(s => <button key={s} className={tab === s ? 'on' : ''} onClick={() => setTab(s)}>{t(`sec_${s}` as any)}</button>)}
      </div>
      {!list ? <Spinner /> : !feat ? <div className="muted" style={{ textAlign: 'center', padding: 40 }}>{t('empty')}</div> : <>
        <button onClick={() => go({ name: 'article', id: feat.id })} style={{ borderRadius: 24, background: feat.color, color: 'var(--ink)', padding: 20, minHeight: 200, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 8, textAlign: 'left', border: 0, position: 'relative', overflow: 'hidden' }}>
          <span style={{ position: 'absolute', right: 14, top: 14, opacity: .35 }}><IBook size={90} color="#1A0F14" sw={1.4} /></span>
          <span style={{ fontSize: 12, fontWeight: 800 }}>{t('recommended', { t: t('minutes', { n: feat.minutes }) })}</span>
          <span className="h" style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.25 }}>{feat.title}</span>
          <span style={{ fontSize: 13, fontWeight: 600, opacity: .8 }}>{feat.sub}</span>
        </button>
        <div className="col" style={{ gap: 10 }}>
          {rest.map(a => (
            <button key={a.id} onClick={() => go({ name: 'article', id: a.id })} className="card row" style={{ padding: 12, textAlign: 'left' }}>
              <span style={{ width: 52, height: 52, borderRadius: 14, background: a.color, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IBook size={24} color="#1A0F14" /></span>
              <div className="col" style={{ flex: 1, gap: 4 }}>
                <span style={{ fontWeight: 700, fontSize: 14, lineHeight: 1.3 }}>{a.title}</span>
                <span className="muted small row" style={{ gap: 6 }}>{t('minutes', { n: a.minutes })}{a.read && <><ICheck size={12} color="#7FD1C1" sw={3} />{t('readMark')}</>}</span>
              </div>
            </button>
          ))}
        </div>
      </>}
    </div>
  );
}

export function Article({ id }: { id: number }) {
  const { api, t, go, back, me, refreshMe } = useApp();
  const [a, setA] = useState<ArticleFull | null>(null);
  useEffect(() => { setA(null); api.article(id).then(x => { setA(x); refreshMe(); }).catch(back); }, [api, id, me.lang]);
  if (!a) return <div className="screen noNav"><Spinner /></div>;
  const vote = async (v: 1 | -1) => { await api.vote(a.id, v); setA({ ...a, vote: v }); };
  return (
    <div className="screen noNav">
      <TopBar title="" />
      <div style={{ height: 8, borderRadius: 99, background: a.color, width: 60 }} />
      <div className="muted small" style={{ fontWeight: 700 }}>{t(`sec_${a.section}` as any)} · {t('minutes', { n: a.minutes })}</div>
      <div className="h" style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.25 }}>{a.title}</div>
      <div className="card row" style={{ padding: 12 }}>
        <span style={{ width: 44, height: 44, borderRadius: '50%', background: a.color, color: 'var(--ink)', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Dr</span>
        <div className="col" style={{ gap: 2 }}><span style={{ fontWeight: 700 }}>{a.author}</span><span className="muted small">{a.authorRole}</span></div>
      </div>
      <div style={{ lineHeight: 1.6, fontSize: 15 }}>{a.intro}</div>
      {a.sections.map((s, i) => (
        <div key={i} className="col" style={{ gap: 6 }}>
          <div className="row" style={{ gap: 10 }}>
            <span className="h" style={{ width: 28, height: 28, borderRadius: 9, background: a.color, color: 'var(--ink)', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', fontSize: 13 }}>{i + 1}</span>
            <span style={{ fontWeight: 700, fontSize: 16 }}>{s.t}</span>
          </div>
          <div className="muted" style={{ lineHeight: 1.6, fontSize: 15, paddingLeft: 38 }}>{s.b}</div>
        </div>
      ))}
      <div style={{ padding: 14, borderRadius: 16, background: '#1E2C33', color: '#A9D2F2', fontSize: 13, lineHeight: 1.45 }}>{t('disclaimer')}</div>
      <div className="card col" style={{ padding: 16, gap: 10 }}>
        <div style={{ fontWeight: 700 }}>{t('useful')}</div>
        <div className="row">
          <button className="btn small" onClick={() => vote(1)} style={{ background: a.vote === 1 ? 'var(--mint)' : 'transparent', color: a.vote === 1 ? '#10241F' : 'var(--text)', border: '1px solid #3A3046' }}>{t('usefulYes')}</button>
          <button className="btn small" onClick={() => vote(-1)} style={{ background: a.vote === -1 ? '#3A3046' : 'transparent', border: '1px solid #3A3046' }}>{t('usefulNo')}</button>
        </div>
      </div>
      {a.related.length > 0 && <div className="col" style={{ gap: 10 }}>
        <div className="h" style={{ fontWeight: 700 }}>{t('related')}</div>
        {a.related.map(r => (
          <button key={r.id} className="card row" style={{ padding: 12, textAlign: 'left' }} onClick={() => { back(); go({ name: 'article', id: r.id }); }}>
            <span style={{ width: 44, height: 44, borderRadius: 12, background: r.color, flex: 'none' }} />
            <div className="col" style={{ gap: 3 }}><span style={{ fontWeight: 700, fontSize: 14 }}>{r.title}</span><span className="muted small">{t('minutes', { n: r.minutes })}</span></div>
          </button>
        ))}
      </div>}
    </div>
  );
}
