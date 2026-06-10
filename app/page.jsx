"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import MemoryVolvelle from "@/components/MemoryVolvelle";
import MobileSlotWheel from "@/components/MobileSlotWheel";
import { getMemoryAssociationLines } from "@/lib/associations";
import {
  LETTERS,
  NUM_RINGS,
  getActiveLetters,
  getAlignedReadout,
  rotateToLetter,
} from "@/lib/volvelle";
import { usePersistedAngles } from "@/lib/usePersistedAngles";

export default function Home() {
  const [angles, setAngles] = usePersistedAngles();
  const [activeSlot, setActiveSlot] = useState(0);
  const [targetWord, setTargetWord] = useState("");
  const activeSlotRef = useRef(activeSlot);

  useEffect(() => {
    activeSlotRef.current = activeSlot;
  }, [activeSlot]);

  const activeLetters = getActiveLetters(angles);
  const alignedReadout = getAlignedReadout(angles);
  const associationLines = getMemoryAssociationLines(activeLetters);

  const setRingLetter = useCallback(
    (ringIndex, letterIndex) => {
      setAngles((prev) => {
        const next = [...prev];
        next[ringIndex] = rotateToLetter(prev[ringIndex], letterIndex);
        return next;
      });
    },
    [setAngles]
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const target = e.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      const key = e.key;
      const slot = activeSlotRef.current;

      if (key.length === 1 && /[a-zA-Z]/.test(key)) {
        e.preventDefault();
        const letterIndex = LETTERS.indexOf(key.toUpperCase());
        if (letterIndex !== -1) {
          setRingLetter(slot, letterIndex);
          setActiveSlot((prev) => (prev + 1) % NUM_RINGS);
        }
        return;
      }

      if (/^[1-9]$/.test(key)) {
        const slotIndex = Number(key) - 1;
        if (slotIndex < NUM_RINGS) {
          e.preventDefault();
          setActiveSlot(slotIndex);
        }
        return;
      }

      if (key === "Backspace") {
        e.preventDefault();
        setRingLetter(slot, 0);
        setActiveSlot((prev) => (prev - 1 + NUM_RINGS) % NUM_RINGS);
        return;
      }

      if (key === "ArrowLeft") {
        e.preventDefault();
        setActiveSlot((prev) => (prev - 1 + NUM_RINGS) % NUM_RINGS);
        return;
      }

      if (key === "ArrowRight") {
        e.preventDefault();
        setActiveSlot((prev) => (prev + 1) % NUM_RINGS);
        return;
      }

      if (key === "Escape") {
        e.preventDefault();
        setActiveSlot(0);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setRingLetter]);

  return (
    <main className="volvelle-stage">
      {/* Desktop Volvelle */}
      <div className="hidden md:flex justify-center items-center">
        <MemoryVolvelle
          angles={angles}
          onAnglesChange={setAngles}
          onActiveSlotChange={setActiveSlot}
        />
      </div>
      
      {/* Mobile Slot Wheel */}
      <div className="flex md:hidden w-full justify-center">
        <MobileSlotWheel
          angles={angles}
          onAnglesChange={setAngles}
          onActiveSlotChange={setActiveSlot}
        />
      </div>

      <div className="volvelle-meaning flex flex-col items-center" aria-live="polite">
          {/* Target Word Input (Desktop: Top, Mobile: Below Divider) */}
          <label className="volvelle-target-word order-2 md:order-1">
            <span className="volvelle-target-label">Word to remember</span>
            <input
              type="text"
              className="volvelle-target-input"
              value={targetWord}
              onChange={(e) => setTargetWord(e.target.value)}
              placeholder="type a word"
              spellCheck={false}
              autoComplete="off"
              aria-label="Word to remember"
            />
          </label>

          {/* Divider (Desktop: Below Input, Mobile: Above Input) */}
          <div className="volvelle-meaning-divider order-1 md:order-2 my-[18px] md:my-0" aria-hidden="true" />

          {/* Readout (Desktop only, Mobile renders its own) */}
          <p className="volvelle-readout hidden md:block order-3" aria-label="Aligned letters">
            {alignedReadout}
          </p>

          {/* Associations (Desktop only, Mobile renders its own) */}
          <div className="volvelle-associations hidden md:flex order-4" aria-label="Memory associations">
            {associationLines.map((line) => (
              <p
                key={line.ring}
                className={
                  line.hasAssociation
                    ? "volvelle-association-line"
                    : "volvelle-association-line is-missing"
                }
              >
                {line.text}
              </p>
            ))}
          </div>

          {/* Hints (Desktop: Keyboard hints, Mobile: Drag to rotate) */}
          <div
            className="volvelle-hints order-3 md:order-5 mt-[22px] md:mt-[0.4rem] w-full flex justify-center"
            aria-label="Keyboard shortcuts"
          >
            {/* Mobile hint */}
            <div className="flex md:hidden items-center gap-[10px] text-[10px] tracking-[0.22em] uppercase text-[var(--ink-faint)] font-medium">
              <span>drag</span>
              <span className="w-[10px] h-[1px] bg-[var(--rule)]" />
              <span>to rotate</span>
            </div>

            {/* Desktop hints */}
            <div className="hidden md:flex flex-wrap justify-center items-center gap-x-[0.85rem] gap-y-[0.35rem]">
              <span>
                <kbd>drag</kbd> rotate
              </span>
              <span>
                <kbd>A</kbd>–<kbd>Z</kbd> set ring
              </span>
              <span>
                <kbd>1</kbd>–<kbd>4</kbd> pick ring
              </span>
              <span>
                <kbd>←</kbd>
                <kbd>→</kbd> move focus
              </span>
            </div>
          </div>
        </div>
    </main>
  );
}
