import { describe, it, expect } from "vitest";
import { joints } from "../../src/features/muscles/jointData";
import {
  rotatePoint,
  distance,
  clampAngle,
  muscleShape,
} from "../../src/features/muscles/jointKinematics";
describe.each(joints)("$title — geometrie", (joint) => {
  it("păstrează pivotul fix și distanța inserției la rotație", () => {
    for (const angle of [joint.min, joint.initial, 45, joint.max]) {
      expect(rotatePoint(joint.pivot, joint.pivot, angle)).toEqual(joint.pivot);
      for (const m of joint.muscles) {
        const rotated = rotatePoint(
          m.insertion,
          joint.pivot,
          angle * joint.rotationSign,
        );
        expect(distance(rotated, joint.pivot)).toBeCloseTo(
          distance(m.insertion, joint.pivot),
          8,
        );
        expect(Number.isFinite(rotated.x + rotated.y)).toBe(true);
      }
    }
  });
  it("transformă efectiv inserțiile și respectă limitele", () => {
    expect(
      rotatePoint(
        joint.muscles[0].insertion,
        joint.pivot,
        joint.max * joint.rotationSign,
      ),
    ).not.toEqual(joint.muscles[0].insertion);
    expect(clampAngle(-999, joint.min, joint.max)).toBe(joint.min);
    expect(clampAngle(999, joint.min, joint.max)).toBe(joint.max);
  });
});
it("rotația la 90° păstrează lungimea unui segment și schimbă direcția", () => {
  expect(rotatePoint({ x: 0, y: 100 }, { x: 0, y: 0 }, 90).x).toBeCloseTo(-100);
  expect(rotatePoint({ x: 0, y: 100 }, { x: 0, y: 0 }, 90).y).toBeCloseTo(0);
});
it("forma musculară nu produce NaN pentru puncte coincidente", () => {
  expect(muscleShape({ x: 0, y: 0 }, { x: 0, y: 0 }, 10)).not.toContain("NaN");
});
