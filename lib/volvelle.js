export const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
export const NUM_SECTIONS = 26;
export const SECTION_ANGLE = 360 / NUM_SECTIONS;
export const NUM_RINGS = 4;
export const DEFAULT_ANGLES = [0, 0, 0, 0];
export const STORAGE_KEY = "volvelle-angles";
export const ORDER_MIGRATION_KEY = "volvelle-outer-first";

/** Map a ring rotation angle to the letter index aligned at the top marker. */
export function getSelectedIndex(angle) {
  const rawIndex = Math.round(-angle / SECTION_ANGLE);
  return ((rawIndex % NUM_SECTIONS) + NUM_SECTIONS) % NUM_SECTIONS;
}

/** Shortest signed delta from currentAngle to targetAngle, in degrees. */
export function shortestAngleDiff(targetAngle, currentAngle) {
  const diff = (targetAngle - currentAngle) % 360;
  let shortest = diff;
  if (shortest > 180) shortest -= 360;
  if (shortest < -180) shortest += 360;
  return shortest;
}

/** Rotate a ring so letterIndex sits at the top marker via shortest path. */
export function rotateToLetter(currentAngle, letterIndex) {
  const targetAngle = -letterIndex * SECTION_ANGLE;
  return currentAngle + shortestAngleDiff(targetAngle, currentAngle);
}

/** Snap a ring angle to the nearest letter sector. */
export function snapAngle(angle) {
  return Math.round(angle / SECTION_ANGLE) * SECTION_ANGLE;
}

/** Return angles rotated back to A (0°) via shortest path. */
export function resetAnglesShortest(angles) {
  return angles.map((angle) => rotateToLetter(angle, 0));
}

/** Derive the active letters from ring angles. */
/** Letters aligned at the marker, outer ring first. */
export function getActiveLetters(angles) {
  return angles.map((angle) => LETTERS[getSelectedIndex(angle)]);
}

/** Minimal readout string: outer → inner (e.g. "A · M · E · A"). */
export function getAlignedReadout(angles) {
  return getActiveLetters(angles).join(" · ");
}

export function isValidAngles(value) {
  return (
    Array.isArray(value) &&
    value.length === NUM_RINGS &&
    value.every((n) => typeof n === "number" && Number.isFinite(n))
  );
}

function isNumberArray(value, length) {
  return (
    Array.isArray(value) &&
    value.length === length &&
    value.every((n) => typeof n === "number" && Number.isFinite(n))
  );
}

export function loadStoredAngles() {
  if (typeof window === "undefined") return DEFAULT_ANGLES;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_ANGLES;

    const parsed = JSON.parse(raw);

    // Legacy format: 5 rings, inner-first. Flip to outer-first, drop the
    // innermost slot, persist the result, and mark the order migration done.
    if (isNumberArray(parsed, 5)) {
      const migrated = [...parsed].reverse().slice(0, NUM_RINGS);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      window.localStorage.setItem(ORDER_MIGRATION_KEY, "1");
      return migrated;
    }

    if (isValidAngles(parsed)) {
      // Length-4 data exists but may predate the inner-first → outer-first flip.
      const alreadyOuterFirst = window.localStorage.getItem(ORDER_MIGRATION_KEY);
      if (!alreadyOuterFirst) {
        const flipped = [...parsed].reverse();
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(flipped));
        window.localStorage.setItem(ORDER_MIGRATION_KEY, "1");
        return flipped;
      }
      return parsed;
    }

    return DEFAULT_ANGLES;
  } catch {
    return DEFAULT_ANGLES;
  }
}

export function saveStoredAngles(angles) {
  if (typeof window === "undefined" || !isValidAngles(angles)) return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(angles));
  } catch {
    // Storage may be unavailable in private mode or when quota is exceeded.
  }
}
