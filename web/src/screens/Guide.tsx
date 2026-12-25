import { useState } from 'react';
import type { Kind } from '../../../shared/types';
import { KINDS } from '../../../shared/types';
import { IReset, IWheel } from '../components/Icons';
import { useApp } from '../store';
import { confirmDialog } from '../telegram';
import { Positions } from './Positions';
import { Tutorials } from './Tutorials';

/** "Qo'llanma" bo'limi: Pozalar, O'pish va Quchoqlash tablari */
export function Guide({ kind }: { kind: Kind }) {
  const { api, t, go, replace, setMe } = useApp();
  const [version, setVersion] = useState(0);
  const reset = async () => { if (await confirmDialog(t('restartConfirm'))) { setMe(await api.resetPositions()); setVersion(v => v + 1); } };

  return (
    <div className="screen">
      <div className="topbar" style={{ minHeight: 44 }}>
        <div className="title h" style={{ fontSize: 24 }}>{t('navPositions')}</div>
        {kind === 'position' && <button className="iconBtn" aria-label={t('restart')} onClick={reset}><IReset size={20} /></button>}
      </div>
      <div className="seg big">
        {KINDS.map(k => <button key={k} className={kind === k ? 'on' : ''} aria-pressed={kind === k} onClick={() => replace({ name: 'positions', kind: k })}>{t(`kind_${k}`)}</button>)}
      </div>
      {kind === 'position' ? <Positions version={version} /> : <Tutorials key={kind} kind={kind} />}
      <button className="wheelFab" aria-label={t('wheelAria')} onClick={() => go({ name: 'wheel', kind })}><IWheel size={30} color="#1A0F14" /></button>
    </div>
  );
}
