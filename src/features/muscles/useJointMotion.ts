import { useEffect, useState } from "react";
import type { JointConfig } from "./jointData";
import { clampAngle } from "./jointKinematics";
export function useJointMotion(joint: JointConfig) {
  const [angle, setAngle] = useState(joint.initial);
  const [action, setAction] = useState<0 | 1 | null>(null);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(
    () =>
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduced(media.matches);
      if (media.matches) setPlaying(false);
    };
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const reached =
    action !== null && angle === (action === 0 ? joint.max : joint.min);
  useEffect(() => {
    if (!playing || reduced || action === null || reached) return;
    let frame = 0;
    let previous: number | undefined;
    const goal = action === 0 ? joint.max : joint.min;
    const tick = (time: number) => {
      const dt =
        previous === undefined ? 0 : Math.min((time - previous) / 1000, 0.05);
      previous = time;
      setAngle((current) => {
        const direction = Math.sign(goal - current);
        return clampAngle(
          current + direction * Math.min(Math.abs(goal - current), dt * 22),
          joint.min,
          joint.max,
        );
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, reduced, action, joint, reached]);
  const atGoal =
    action !== null && angle === (action === 0 ? joint.max : joint.min);
  function choose(index: 0 | 1) {
    setPlaying(false);
    setAction(index);
    setAngle(index === 0 ? joint.max : joint.min);
  }
  function play() {
    const next = action ?? 0;
    setAction(next);
    if (angle === (next === 0 ? joint.max : joint.min))
      setAngle(next === 0 ? joint.min : joint.max);
    setPlaying(true);
  }
  function manual(value: number) {
    setPlaying(false);
    setAction(null);
    setAngle(clampAngle(value, joint.min, joint.max));
  }
  function reset() {
    setPlaying(false);
    setAction(null);
    setAngle(joint.initial);
  }
  return {
    angle,
    action,
    playing: playing && !atGoal,
    reduced,
    choose,
    play,
    pause: () => setPlaying(false),
    manual,
    reset,
  };
}
