import type { CSSProperties } from 'react';

const S = (p: { size?: number; color?: string; sw?: number; style?: CSSProperties }) => ({
  width: p.size ?? 24, height: p.size ?? 24, viewBox: '0 0 24 24', fill: 'none', stroke: p.color ?? 'currentColor', strokeWidth: p.sw ?? 2,
  strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true, style: p.style,
});
type P = { size?: number; color?: string; sw?: number; style?: CSSProperties };

export const IHome = (p: P) => <svg {...S(p)}><path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z" /></svg>;
export const IGrid = (p: P) => <svg {...S(p)}><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></svg>;
export const IBook = (p: P) => <svg {...S(p)}><path d="M4 5h6a2 2 0 012 2v12a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v12a2 2 0 012-2h6z" /></svg>;
export const IUser = (p: P) => <svg {...S(p)}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg>;
export const IVideo = (p: P) => <svg {...S(p)}><rect x="3" y="4" width="18" height="16" rx="4" /><path d="M10 9l5 3-5 3z" fill="currentColor" /></svg>;
export const IBookmark = (p: P & { filled?: boolean }) => <svg {...S(p)} fill={p.filled ? (p.color ?? 'currentColor') : 'none'}><path d="M6 3h12v18l-6-4-6 4z" /></svg>;
export const IShare = (p: P) => <svg {...S(p)} fill={p.color ?? 'currentColor'} stroke="none"><path d="M14 4l8 7-8 7v-4c-6 0-9 2-11 6 1-6 4-11 11-12z" /></svg>;
export const IDown = (p: P) => <svg {...S(p)}><path d="M6 9l6 6 6-6" /></svg>;
export const IUp = (p: P) => <svg {...S(p)}><path d="M6 15l6-6 6 6" /></svg>;
export const IPlay = (p: P) => <svg {...S(p)} fill={p.color ?? 'currentColor'} stroke="none"><path d="M7 4l13 8-13 8z" /></svg>;
export function ISound({ muted, size = 20 }: { muted: boolean; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff" />{muted ? <path d="M16 9l5 6M21 9l-5 6" /> : <path d="M16 8a5 5 0 010 8M19 5a9 9 0 010 14" />}</svg>;
}
export const IBack = (p: P) => <svg {...S(p)}><path d="M15 6l-6 6 6 6" /></svg>;
export const IBell = (p: P) => <svg {...S(p)}><path d="M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4" /></svg>;
export const IReset = (p: P) => <svg {...S(p)}><path d="M4 12a8 8 0 108-8H8M8 1L5 4l3 3" /></svg>;
export const ILock = (p: P) => <svg {...S(p)}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></svg>;
export const ICheck = (p: P) => <svg {...S(p)}><path d="M5 12l5 5 9-10" /></svg>;
export const IHeart = (p: P & { filled?: boolean }) => <svg {...S(p)} fill={p.filled ? (p.color ?? 'currentColor') : 'none'}><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" /></svg>;
export const IChevron = (p: P) => <svg {...S(p)}><path d="M9 6l6 6-6 6" /></svg>;
export const IStar = (p: P) => <svg {...S(p)} fill={p.color ?? 'currentColor'} stroke="none"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7.1L12 17.3 5.8 21l1.6-7.1L2 9.2l7.1-.6z" /></svg>;
export const IClose = (p: P) => <svg {...S(p)}><path d="M6 6l12 12M18 6L6 18" /></svg>;
export const IWheel = (p: P) => <svg {...S(p)}><circle cx="12" cy="12" r="9" /><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" /><circle cx="12" cy="12" r="3" fill="#FF7A59" stroke="none" /></svg>;
export const IGlobe = (p: P) => <svg {...S(p)}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" /></svg>;
export const IHelp = (p: P) => <svg {...S(p)}><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.5-2.5 2-2.5 3.5M12 17h.01" /></svg>;
export const IShield = (p: P) => <svg {...S(p)}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>;
export const ITrash = (p: P) => <svg {...S(p)}><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg>;
export const IBulb = (p: P) => <svg {...S(p)}><path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5V16h8v-2.5A6 6 0 0012 3z" /></svg>;
export const IEye = (p: P) => <svg {...S(p)}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>;

/** Brend olovi (Uchqun) */
export function Flame({ size = 18, inner = '#FFC96B', outer = '#FF7A59' }: { size?: number; inner?: string; outer?: string }) {
  return (
    <svg width={size} height={size * 1.16} viewBox="0 0 120 140" aria-hidden="true">
      <path d="M60 6C80 40 108 58 108 90a48 48 0 01-96 0C12 60 40 44 60 6z" fill={outer} />
      <path d="M60 50c10 16 24 26 24 46a24 24 0 01-48 0c0-18 14-29 24-46z" fill={inner} />
    </svg>
  );
}

/** Abstrakt poza tasviri: ikki ellips, burchak bilan. Hech qanday aniq tasvir yo'q. */
export function PosArt({ rot, size = '100%', height, image }: { rot: number; size?: number | string; height?: number | string; image?: string }) {
  if (image) return <img src={image} alt="" style={{ width: size, height: height ?? size, objectFit: 'contain' }} />;
  return (
    <svg viewBox="0 0 100 100" width={size} height={height ?? size} aria-hidden="true">
      <g transform={`rotate(${rot} 50 50)`}>
        <ellipse cx="41" cy="52" rx="15" ry="26" fill="#FF7A59" />
        <ellipse cx="59" cy="50" rx="15" ry="26" fill="#B79CFF" opacity=".85" />
      </g>
    </svg>
  );
}

/** Uchqun maskoti */
export function Mascot({ size = 120 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.16} viewBox="0 0 120 140" aria-hidden="true">
      <path d="M60 6C80 40 108 58 108 90a48 48 0 01-96 0C12 60 40 44 60 6z" fill="#FF7A59" />
      <path d="M60 50c10 16 24 26 24 46a24 24 0 01-48 0c0-18 14-29 24-46z" fill="#FFC96B" />
      <circle cx="48" cy="92" r="5" fill="#1A0F14" /><circle cx="72" cy="92" r="5" fill="#1A0F14" />
      <path d="M50 106q10 8 20 0" stroke="#1A0F14" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}
