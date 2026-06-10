"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import {
  DEFAULT_ANGLES,
  isValidAngles,
  loadStoredAngles,
  saveStoredAngles,
} from "./volvelle";

const listeners = new Set();

let angles = DEFAULT_ANGLES;
let hydrated = false;

function isPristine(value) {
  return value.every((angle, index) => angle === DEFAULT_ANGLES[index]);
}

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return angles;
}

function getServerSnapshot() {
  return DEFAULT_ANGLES;
}

function setAngles(next) {
  const resolved = typeof next === "function" ? next(angles) : next;
  if (!isValidAngles(resolved)) return;

  angles = resolved;
  if (hydrated) {
    saveStoredAngles(angles);
  }
  emitChange();
}

/** Persist four ring angles in localStorage with SSR-safe hydration. */
export function usePersistedAngles() {
  useEffect(() => {
    if (hydrated) return;

    hydrated = true;
    if (isPristine(angles)) {
      angles = loadStoredAngles();
    } else {
      saveStoredAngles(angles);
    }
    emitChange();
  }, []);

  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const setPersistedAngles = useCallback((next) => {
    setAngles(next);
  }, []);

  return [snapshot, setPersistedAngles];
}
