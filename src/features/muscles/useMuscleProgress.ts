import { useState } from "react";
const key = "biomotion.muscles.v1";
const valid = [
  "sim.elbow",
  "sim.knee",
  "sim.ankle",
  "sim.shoulder",
  "math",
  "types",
  "properties",
  "coordination",
];
let memory: string[] = [];
let memoryOnly = false;
function read() {
  if (memoryOnly) return memory;
  try {
    const data: unknown = JSON.parse(localStorage.getItem(key) || "[]");
    memory = Array.isArray(data)
      ? data.filter(
          (id): id is string => typeof id === "string" && valid.includes(id),
        )
      : [];
  } catch {
    memoryOnly = true;
  }
  return memory;
}
export function useMuscleProgress() {
  const [completed, setCompleted] = useState(read);
  function complete(id: string) {
    if (!valid.includes(id)) return;
    setCompleted((previous) => {
      const next = [...new Set([...previous, id])];
      memory = next;
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        memoryOnly = true;
      }
      return next;
    });
  }
  return { completed, complete };
}
