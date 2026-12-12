import { useState } from "react";
const key = "biomotion.hygiene.v1";
const valid = [
  "backpack",
  "spine",
  "trauma.sprain",
  "trauma.dislocation",
  "trauma.fracture",
  "kit.sprain",
  "kit.dislocation",
  "kit.fracture",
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
export function useHygieneProgress() {
  const [completed, setCompleted] = useState(read);
  function complete(id: string) {
    if (!valid.includes(id)) return;
    setCompleted((prev) => {
      const next = [...new Set([...prev, id])];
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
