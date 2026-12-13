import { useState } from 'react';
import { isEnvironment, type EnvironmentId } from './environmentData';
const key = 'biomotion.adaptations.v1';
let memory: EnvironmentId[] = [];
let memoryOnly = false;
function read() {
  if (!memoryOnly) {
    try {
      const data: unknown = JSON.parse(localStorage.getItem(key) || '[]');
      memory = Array.isArray(data) ? [...new Set(data.filter(isEnvironment))] : [];
    } catch { memoryOnly = true; }
  }
  return { completed: memory, memoryOnly };
}
export function useAdaptationProgress() {
  const [state, setState] = useState(read);
  function complete(id: EnvironmentId) {
    memory = [...new Set([...read().completed, id])];
    if (!memoryOnly) { try { localStorage.setItem(key, JSON.stringify(memory)); } catch { memoryOnly = true; } }
    setState({ completed: memory, memoryOnly });
  }
  function reset() {
    memory = [];
    try { localStorage.removeItem(key); memoryOnly = false; } catch { memoryOnly = true; }
    setState({ completed: memory, memoryOnly });
  }
  return { ...state, complete, reset };
}
