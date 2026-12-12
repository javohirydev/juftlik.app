import type { ReactNode } from 'react';
import { useApp } from '../store';
import { IBack, IBook, IGrid, IHome, IUser, IVideo } from './Icons';

export function Toggle({ on, onChange, label }: { on: boolean; onChange(v: boolean): void; label: string }) {
  return (
    <button className="toggle" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)} style={{ background: on ? 'var(--coral)' : '#3A3046' }}>
      <i style={{ left: on ? 21 : 3 }} />
    </button>
  );
}

export function TopBar({ title, right }: { title: ReactNode; right?: ReactNode }) {
  const { back, t } = useApp();
  return (
    <div className="topbar">
      <button className="iconBtn" aria-label={t('back')} onClick={back}><IBack size={22} /></button>
      <div className="title h">{title}</div>
      {right}
    </div>
  );
}

export function Sheet({ children, onClose }: { children: ReactNode; onClose(): void }) {
  return (
    <div className="sheetBg" onClick={onClose}>
      <div className="sheet" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true">{children}</div>
    </div>
  );
}

export function Spinner() { return <div className="spinner" aria-label="..." />; }

export function BottomNav() {
  const { route, tab, t } = useApp();
  const items = [
    { r: 'home', label: t('navHome'), icon: <IHome /> },
    { r: 'positions', label: t('navPositions'), icon: <IGrid /> },
    { r: 'videos', label: t('navVideo'), icon: <IVideo /> },
    { r: 'education', label: t('navEdu'), icon: <IBook /> },
    { r: 'profile', label: t('navProfile'), icon: <IUser /> },
  ] as const;
  return (
    <nav className="nav" style={route.name === 'videos' ? { background: 'var(--bg)' } : undefined}>
      {items.map(it => (
        <button key={it.r} className={route.name === it.r ? 'on' : ''} aria-current={route.name === it.r ? 'page' : undefined} onClick={() => tab({ name: it.r } as any)}>{it.icon}{it.label}</button>
      ))}
    </nav>
  );
}
