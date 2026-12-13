import { environmentIds, environments, type EnvironmentId } from './environmentData';
export function EnvironmentSelector({ onChoose, busy, completed }: { onChoose: (id: EnvironmentId) => void; busy: boolean; completed: EnvironmentId[] }) {
  return <div className="adaptations-environment-buttons">{environmentIds.map(id => <button key={id} className={`adaptations-environment-choice ${id}`} onClick={() => onChoose(id)} disabled={busy}>
    <span className="adaptations-direction" aria-hidden="true">{environments[id].icon}</span><span><strong>{environments[id].name}</strong><span>{environments[id].verb}</span><small>10 animale · {completed.includes(id) ? '✓ Joc completat' : 'atlas + joc'}</small></span><span aria-hidden="true">↗</span>
  </button>)}</div>;
}
