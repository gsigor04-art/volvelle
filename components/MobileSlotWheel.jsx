"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { getSelectedIndex, rotateToLetter, LETTERS, getActiveLetters } from "@/lib/volvelle";
import { getMemoryAssociationLines } from "@/lib/associations";

const mod = (n, m) => ((n % m) + m) % m;

function SlotColumn({ index, onChange }) {
  const [drag, setDrag] = useState(null); // {startY, baseIndex}
  const [offset, setOffset] = useState(0); // px offset during drag
  const [snapping, setSnapping] = useState(false);
  const ref = useRef(null);
  const lastSnapAtRef = useRef(index);
  const letterHeight = 56;

  // Visible letter (during drag we show a fractional preview)
  const fractional = index - offset / letterHeight;
  const center = Math.round(fractional);

  // Haptic on snap-line cross during drag
  useEffect(() => {
    if (drag && lastSnapAtRef.current !== center) {
      lastSnapAtRef.current = center;
      if (navigator.vibrate) navigator.vibrate(8);
    }
  }, [center, drag]);

  const onPointerDown = (e) => {
    e.preventDefault();
    ref.current.setPointerCapture(e.pointerId);
    setSnapping(false);
    setDrag({ startY: e.clientY, baseIndex: index, pointerId: e.pointerId });
  };
  
  const onPointerMove = (e) => {
    if (!drag) return;
    setOffset(drag.startY - e.clientY);
  };
  
  const onPointerUp = (e) => {
    if (!drag) return;
    const delta = (drag.startY - e.clientY) / letterHeight;
    const next = mod(Math.round(drag.baseIndex + delta), 26);
    setDrag(null);
    setOffset(0);
    setSnapping(true);
    if (navigator.vibrate) navigator.vibrate(12);
    onChange(next);
    setTimeout(() => setSnapping(false), 280);
  };

  // 5 letters around center (-2 to +2)
  const letters = [-2, -1, 0, 1, 2].map((dist) => {
    const realI = mod(center + dist, 26);
    const dragFrac = drag ? (offset / letterHeight - Math.round(offset / letterHeight)) : 0;
    const y = -dist * letterHeight + dragFrac * letterHeight;
    const isCenter = dist === 0;
    const isAdjacent = Math.abs(dist) === 1;
    
    const op = isCenter ? 1 : isAdjacent ? 0.28 : 0.1;
    const size = isCenter ? 1 : isAdjacent ? 0.72 : 0.56;
    
    return (
      <div
        key={`${dist}-${realI}`}
        className="absolute top-1/2 left-0 right-0 text-center text-[var(--ink)] font-serif tabular-nums pointer-events-none"
        style={{
          transform: `translateY(calc(-50% + ${y}px))`,
          opacity: op,
          fontSize: `${32 * size}px`,
          lineHeight: 1,
          letterSpacing: "0.01em",
          transition: drag ? "none" : "transform 320ms cubic-bezier(0.34, 1.3, 0.64, 1), opacity 200ms",
        }}
      >
        {LETTERS[realI]}
      </div>
    );
  });

  return (
    <div className="flex flex-col items-center">
      <div
        ref={ref}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative w-[56px] h-[168px] touch-none select-none"
        style={{ cursor: drag ? "grabbing" : "grab" }}
      >
        {/* Selected pill */}
        <div
          className="absolute top-1/2 -left-1 -right-1 h-[52px] bg-[var(--tan)] rounded-[14px] border border-[var(--pill-border)] z-0"
          style={{
            transform: `translateY(-50%) scale(${snapping ? 1.04 : 1})`,
            transition: "transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1), background 200ms",
          }}
        />
        
        {/* Letters layer */}
        <div className="absolute inset-0 z-10 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            {letters}
          </div>
        </div>
        
        {/* Subtle reel masks — fade upper/lower edges */}
        <div className="absolute top-0 left-0 right-0 h-[33.6px] bg-gradient-to-b from-[var(--paper)] to-transparent pointer-events-none z-20" />
        <div className="absolute bottom-0 left-0 right-0 h-[33.6px] bg-gradient-to-t from-[var(--paper)] to-transparent pointer-events-none z-20" />
      </div>
    </div>
  );
}

export default function MobileSlotWheel({ angles, onAnglesChange, onActiveSlotChange }) {
  const indices = angles.map(angle => getSelectedIndex(angle));
  const activeLetters = getActiveLetters(angles);
  const associationLines = getMemoryAssociationLines(activeLetters);

  const setAt = useCallback((i, newIndex) => {
    const newAngles = [...angles];
    newAngles[i] = rotateToLetter(angles[i], newIndex);
    onAnglesChange(newAngles);
    if (onActiveSlotChange) {
      onActiveSlotChange(i);
    }
  }, [angles, onAnglesChange, onActiveSlotChange]);

  const assembled = indices.map(i => LETTERS[i]).join("");

  return (
    <div className="w-full flex flex-col items-center font-sans text-[var(--ink)]">
      {/* tiny header label */}
      <div className="text-[10px] tracking-[0.22em] uppercase text-[var(--ink-mute)] font-medium mb-[20px] whitespace-nowrap">
        letter wheel
      </div>

      {/* Assembled live word readout */}
      <div className="font-serif text-[44px] leading-none font-normal tracking-[0.18em] mb-[4px] text-[var(--ink)] flex gap-[18px]">
        {assembled.split("").map((c, i) => (
          <span key={i} className="inline-block min-w-[28px] text-center">{c}</span>
        ))}
      </div>

      {/* hairline under readout */}
      <div className="w-[200px] h-[1px] bg-[var(--rule)] my-[18px]" />

      {/* Pointer triangle above columns */}
      <div className="w-full flex justify-center mb-[10px]">
        <div className="flex gap-[18px]">
          {indices.map((_, i) => (
            <div key={i} className="w-[56px] flex justify-center">
              <div className="w-0 h-0 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent border-r-transparent border-t-[var(--ink-mute)]" />
            </div>
          ))}
        </div>
      </div>

      {/* The 4 columns + mnemonic under each */}
      <div className="flex gap-[18px] items-start">
        {indices.map((idx, i) => {
          const line = associationLines[i];
          return (
            <div key={i} className="flex flex-col items-center">
              <SlotColumn
                index={idx}
                onChange={(v) => setAt(i, v)}
              />
              <div className={`mt-[18px] w-[56px] text-center font-sans text-[13px] italic leading-[1.3] break-words min-h-[18px] ${line.hasAssociation ? 'text-[var(--ink-mute)]' : 'text-[var(--ink-faint)]'}`}>
                {line.hasAssociation ? line.text : "—"}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
