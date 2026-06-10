import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  DEFAULT_ANGLES,
  getActiveLetters,
  getSelectedIndex,
  isValidAngles,
  loadStoredAngles,
  ORDER_MIGRATION_KEY,
  resetAnglesShortest,
  rotateToLetter,
  shortestAngleDiff,
  snapAngle,
  STORAGE_KEY,
} from "./volvelle.js";

describe("getSelectedIndex", () => {
  it("returns 0 for angle 0 (A at top)", () => {
    expect(getSelectedIndex(0)).toBe(0);
  });

  it("returns 1 for one sector clockwise", () => {
    expect(getSelectedIndex(-13.846)).toBe(1);
  });

  it("wraps negative indices", () => {
    expect(getSelectedIndex(360)).toBe(0);
    expect(getSelectedIndex(-360)).toBe(0);
  });
});

describe("shortestAngleDiff", () => {
  it("returns direct delta for small turns", () => {
    expect(shortestAngleDiff(10, 0)).toBe(10);
  });

  it("chooses the shorter path across the 180° boundary", () => {
    expect(shortestAngleDiff(170, -170)).toBe(-20);
    expect(shortestAngleDiff(-170, 170)).toBe(20);
  });
});

describe("rotateToLetter", () => {
  it("aligns B at the top from A", () => {
    expect(rotateToLetter(0, 1)).toBeCloseTo(-360 / 26, 3);
  });

  it("uses shortest path from a distant angle", () => {
    const result = rotateToLetter(300, 0);
    expect(getSelectedIndex(result)).toBe(0);
    expect(Math.abs(shortestAngleDiff(0, result))).toBeLessThanOrEqual(180);
  });
});

describe("snapAngle", () => {
  it("snaps to nearest sector", () => {
    const sector = 360 / 26;
    expect(snapAngle(sector * 0.4)).toBe(0);
    expect(snapAngle(sector * 0.6)).toBeCloseTo(sector, 5);
  });
});

describe("resetAnglesShortest", () => {
  it("returns all zeros for default state", () => {
    expect(resetAnglesShortest(DEFAULT_ANGLES)).toEqual([0, 0, 0, 0]);
  });

  it("each ring ends at A via shortest path", () => {
    const reset = resetAnglesShortest([90, -180, 270, 45]);
    reset.forEach((angle) => {
      expect(getSelectedIndex(angle)).toBe(0);
    });
  });
});

describe("getActiveLetters", () => {
  it("spells AAAA at rest", () => {
    expect(getActiveLetters(DEFAULT_ANGLES).join("")).toBe("AAAA");
  });
});

describe("isValidAngles", () => {
  it("accepts a four-number array", () => {
    expect(isValidAngles([0, 1, 2, 3])).toBe(true);
  });

  it("rejects malformed values", () => {
    expect(isValidAngles([0, 1, 2])).toBe(false);
    expect(isValidAngles([0, 1, 2, 3, NaN])).toBe(false);
  });
});

describe("loadStoredAngles", () => {
  let store;

  beforeEach(() => {
    store = new Map();
    globalThis.window = {
      localStorage: {
        getItem: (k) => (store.has(k) ? store.get(k) : null),
        setItem: (k, v) => {
          store.set(k, String(v));
        },
        removeItem: (k) => {
          store.delete(k);
        },
      },
    };
  });

  afterEach(() => {
    delete globalThis.window;
  });

  it("returns defaults when nothing is stored", () => {
    expect(loadStoredAngles()).toEqual(DEFAULT_ANGLES);
  });

  it("returns defaults on malformed JSON", () => {
    store.set(STORAGE_KEY, "not json");
    expect(loadStoredAngles()).toEqual(DEFAULT_ANGLES);
  });

  it("returns defaults on a shape we don't recognise", () => {
    store.set(STORAGE_KEY, JSON.stringify([1, 2, 3]));
    expect(loadStoredAngles()).toEqual(DEFAULT_ANGLES);
  });

  it("migrates 5-element inner-first data to 4-element outer-first", () => {
    // inner-first: [innermost, r2, r3, r4, outermost]
    const legacy = [10, 20, 30, 40, 50];
    store.set(STORAGE_KEY, JSON.stringify(legacy));

    const result = loadStoredAngles();

    // outer-first, innermost dropped
    expect(result).toEqual([50, 40, 30, 20]);
    expect(store.get(ORDER_MIGRATION_KEY)).toBe("1");
    expect(JSON.parse(store.get(STORAGE_KEY))).toEqual([50, 40, 30, 20]);
  });

  it("flips length-4 inner-first data to outer-first on first read", () => {
    const legacy = [10, 20, 30, 40];
    store.set(STORAGE_KEY, JSON.stringify(legacy));

    const result = loadStoredAngles();

    expect(result).toEqual([40, 30, 20, 10]);
    expect(store.get(ORDER_MIGRATION_KEY)).toBe("1");
    expect(JSON.parse(store.get(STORAGE_KEY))).toEqual([40, 30, 20, 10]);
  });

  it("returns length-4 data as-is once the order migration marker is set", () => {
    const angles = [40, 30, 20, 10];
    store.set(STORAGE_KEY, JSON.stringify(angles));
    store.set(ORDER_MIGRATION_KEY, "1");

    expect(loadStoredAngles()).toEqual(angles);
  });
});
