import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { environments, type EnvironmentId } from './environmentData';
export function EnvironmentTransition({ environment }: { environment: EnvironmentId }) {
  const navigate = useNavigate();
  const done = useRef(false);
  function finish() { if (!done.current) { done.current = true; navigate(`/adaptari/${environment}`); } }
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    function arrive() { if (!done.current) { done.current = true; navigate(`/adaptari/${environment}`); } }
    if (reduced.matches) { arrive(); return; }
    const timeout = window.setTimeout(arrive, 850);
    const change = () => { if (reduced.matches) arrive(); };
    reduced.addEventListener('change', change);
    return () => { window.clearTimeout(timeout); reduced.removeEventListener('change', change); };
  }, [environment, navigate]);
  return <div className="adaptations-transition"><p role="status">Explorăm mediul {environments[environment].name.toLowerCase()}…</p><button autoFocus onClick={finish}>Sari peste tranziție</button></div>;
}
