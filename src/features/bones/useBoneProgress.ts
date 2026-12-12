import { useState } from "react";
const key = "biomotion.bones.v1";
let memory: string[] = [];
const valid = new Set([
  "skeleton",
  "structure",
  "labels.head.0",
  "labels.trunk.0",
  "labels.upper.0",
  "labels.upper.1",
  "labels.lower.0",
  "labels.lower.1",
]);
function read(): string[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(key) || "[]");
    memory = Array.isArray(data)
      ? data.filter((v): v is string => typeof v === "string" && valid.has(v))
      : [];
    return memory;
  } catch {
    return memory;
  }
}
export function useBoneProgress() {
  const [completed, setCompleted] = useState(read);
  function complete(id: string) {
    if (!valid.has(id)) return;
    setCompleted((previous) => {
      const next = [...new Set([...previous, id])];
      memory = next;
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        /* Session progress remains available. */
      }
      return next;
    });
  }
  return { completed, complete };
}
