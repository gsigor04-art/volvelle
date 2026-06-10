"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import {
  getSelectedIndex,
  rotateToLetter,
  snapAngle,
  NUM_RINGS,
} from "@/lib/volvelle";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const SECTION_ANGLE = 360 / 26;

const VIEW_SIZE = 500;
const CX = 250;
const CY = 262;
const OUTER_RADIUS = 205;
const DISC_RADIUS = OUTER_RADIUS + 6;

// Index 0 = outermost ring (first in readout), index 3 = innermost.
const RINGS = [
  { id: "ring-1", inner: 176, outer: OUTER_RADIUS, fontSize: 19.5 },
  { id: "ring-2", inner: 140, outer: 172, fontSize: 18 },
  { id: "ring-3", inner: 100, outer: 136, fontSize: 16.5 },
  { id: "ring-4", inner: 46,  outer: 96,  fontSize: 15 },
];

const SANS = "var(--font-inter), 'Helvetica Neue', Arial, sans-serif";

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function annularSectorPath(cx, cy, innerR, outerR, startAngle, endAngle) {
  const p1 = polarToCartesian(cx, cy, outerR, startAngle);
  const p2 = polarToCartesian(cx, cy, outerR, endAngle);
  const p3 = polarToCartesian(cx, cy, innerR, endAngle);
  const p4 = polarToCartesian(cx, cy, innerR, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;

  return [
    `M ${p1.x} ${p1.y}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${p4.x} ${p4.y}`,
    "Z",
  ].join(" ");
}

const PALETTE = {
  background: "#FAF7F2",
  ring: "#F4EFE6",
  ringAlt: "#EDE8DD",
  stroke: "#B8AFA0",
  strokeLight: "#D5CFC4",
  textDark: "#1C1917",
  textMid: "#44403C",
  markerFill: "#1C1917",
  hubFill: "#EDE8DD",
  selectedFill: "#E8DFD0",
};

const RingLetters = memo(function RingLetters({ ring, selectedIndex = 0 }) {
  const midR = (ring.inner + ring.outer) / 2;

  return (
    <>
      {LETTERS.map((letter, i) => {
        const angleDeg = i * SECTION_ANGLE;
        const { x, y } = polarToCartesian(CX, CY, midR, angleDeg);
        const isSelected = i === selectedIndex;

        return (
          <text
            key={`${ring.id}-${letter}`}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={ring.fontSize}
            fontFamily={SANS}
            fontWeight={isSelected ? "700" : "600"}
            fill={isSelected ? PALETTE.markerFill : PALETTE.textDark}
            stroke={PALETTE.background}
            strokeWidth={isSelected ? 1.2 : 0.8}
            paintOrder="stroke fill"
            transform={`rotate(${angleDeg}, ${x}, ${y})`}
            style={{ userSelect: "none", pointerEvents: "none" }}
          >
            {letter}
          </text>
        );
      })}
    </>
  );
});

const Ring = memo(function Ring({ ring, index, selectedIndex, onLetterClick }) {
  return (
    <>
      {LETTERS.map((letter, i) => {
        const startAngle = i * SECTION_ANGLE - SECTION_ANGLE / 2;
        const endAngle = startAngle + SECTION_ANGLE;
        const isSelected = i === selectedIndex;
        const isAlt = index % 2 === 1;
        const fill = isSelected ? PALETTE.selectedFill : isAlt ? PALETTE.ringAlt : PALETTE.ring;

        return (
          <path
            key={`sector-${ring.id}-${letter}`}
            d={annularSectorPath(CX, CY, ring.inner, ring.outer, startAngle, endAngle)}
            fill={fill}
            stroke={PALETTE.strokeLight}
            strokeWidth="0.5"
            onClick={(e) => {
              e.stopPropagation();
              onLetterClick(index, i);
            }}
          />
        );
      })}

      <g>
        {LETTERS.map((_, i) => {
          const angleDeg = i * SECTION_ANGLE - SECTION_ANGLE / 2;
          const p1 = polarToCartesian(CX, CY, ring.inner, angleDeg);
          const p2 = polarToCartesian(CX, CY, ring.outer, angleDeg);
          return (
            <line
              key={`divider-${ring.id}-${i}`}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke={PALETTE.stroke}
              strokeWidth="0.6"
              style={{ opacity: 0.75 }}
            />
          );
        })}
      </g>

      <RingLetters ring={ring} selectedIndex={selectedIndex} />
    </>
  );
});

function RingBoundaries() {
  const radii = [
    RINGS[RINGS.length - 1].inner,
    ...RINGS.slice().reverse().map((r) => r.outer),
  ];

  return (
    <g>
      {radii.map((r, i) => {
        return (
          <circle
            key={`boundary-${i}`}
            cx={CX}
            cy={CY}
            r={r}
            fill="none"
            stroke={PALETTE.stroke}
            strokeWidth={i === 0 || i === radii.length - 1 ? "1.2" : "0.8"}
            style={{ pointerEvents: "none" }}
          />
        );
      })}
    </g>
  );
}

function TopMarker() {
  const markerTip = CY - OUTER_RADIUS - 4;
  const markerBase = CY - OUTER_RADIUS - 18;
  const halfWidth = 7;

  return (
    <g style={{ pointerEvents: "none" }}>
      <polygon
        points={`${CX},${markerTip} ${CX - halfWidth},${markerBase} ${CX + halfWidth},${markerBase}`}
        fill={PALETTE.markerFill}
      />
    </g>
  );
}

function CentreHub() {
  return (
    <g style={{ pointerEvents: "none" }}>
      <circle cx={CX} cy={CY} r={RINGS[RINGS.length - 1].inner} fill={PALETTE.hubFill} stroke={PALETTE.stroke} strokeWidth="1.2" />
      <circle cx={CX} cy={CY} r={5} fill={PALETTE.stroke} />
    </g>
  );
}

export default function MemoryVolvelle({
  angles,
  onAnglesChange,
  onActiveSlotChange,
}) {
  const svgRef = useRef(null);
  const [dragState, setDragState] = useState(null);
  const hasDraggedRef = useRef(false);
  const anglesRef = useRef(angles);
  const onAnglesChangeRef = useRef(onAnglesChange);
  const onActiveSlotChangeRef = useRef(onActiveSlotChange);

  useEffect(() => {
    anglesRef.current = angles;
  }, [angles]);

  useEffect(() => {
    onAnglesChangeRef.current = onAnglesChange;
  }, [onAnglesChange]);

  useEffect(() => {
    onActiveSlotChangeRef.current = onActiveSlotChange;
  }, [onActiveSlotChange]);

  const handleStart = useCallback((ringIndex, clientX, clientY) => {
    if (!svgRef.current) return;
    onActiveSlotChangeRef.current(ringIndex);
    const rect = svgRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = clientX - centerX;
    const dy = clientY - centerY;
    const startPointerAngle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    hasDraggedRef.current = false;
    setDragState({
      ringIndex,
      startPointerAngle,
      startRingAngle: anglesRef.current[ringIndex],
      centerX,
      centerY,
    });
  }, []);

  const handleLetterClick = useCallback((ringIndex, letterIndex) => {
    if (hasDraggedRef.current) return;
    const newAngles = [...anglesRef.current];
    newAngles[ringIndex] = rotateToLetter(newAngles[ringIndex], letterIndex);
    onAnglesChangeRef.current(newAngles);
  }, []);

  useEffect(() => {
    if (dragState === null) return;
    const { ringIndex, startPointerAngle, startRingAngle, centerX, centerY } = dragState;

    const handleMove = (clientX, clientY) => {
      const dx = clientX - centerX;
      const dy = clientY - centerY;
      const currentPointerAngle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
      let delta = currentPointerAngle - startPointerAngle;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      if (Math.abs(delta) > 0.5) hasDraggedRef.current = true;
      const newAngles = [...anglesRef.current];
      newAngles[ringIndex] = startRingAngle + delta;
      onAnglesChangeRef.current(newAngles);
    };

    const handleEnd = () => {
      const newAngles = [...anglesRef.current];
      newAngles[ringIndex] = snapAngle(newAngles[ringIndex]);
      onAnglesChangeRef.current(newAngles);
      setDragState(null);
    };

    const onMouseMove = (e) => handleMove(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      if (e.touches.length === 0) return;
      if (e.cancelable) e.preventDefault();
      handleMove(e.touches[0].clientX, e.touches[0].clientY);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", handleEnd);
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", handleEnd);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", handleEnd);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", handleEnd);
    };
  }, [dragState]);

  if (angles.length !== NUM_RINGS) return null;

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${VIEW_SIZE} ${VIEW_SIZE}`}
      aria-label="Memory Wheel Volvelle — four A to Z concentric rings"
      role="img"
      style={{
        display: "block",
        maxWidth: "100%",
        maxHeight: "100%",
        userSelect: "none",
        touchAction: "none",
        cursor: dragState !== null ? "grabbing" : "default",
      }}
    >
      <circle cx={CX} cy={CY} r={DISC_RADIUS} fill={PALETTE.background} />

      {[...RINGS].reverse().map((ring, revIdx) => {
        const originalIdx = RINGS.length - 1 - revIdx;
        const angle = angles[originalIdx];
        const isRingDragging = dragState?.ringIndex === originalIdx;

        return (
          <g
            key={ring.id}
            transform={`rotate(${angle}, ${CX}, ${CY})`}
            style={{
              transition: isRingDragging ? "none" : "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
              cursor: isRingDragging ? "grabbing" : "grab",
            }}
            onMouseDown={(e) => {
              if (e.button !== 0) return;
              e.preventDefault();
              handleStart(originalIdx, e.clientX, e.clientY);
            }}
            onTouchStart={(e) => {
              if (e.touches.length === 0) return;
              if (e.cancelable) e.preventDefault();
              handleStart(originalIdx, e.touches[0].clientX, e.touches[0].clientY);
            }}
          >
            <Ring
              ring={ring}
              index={originalIdx}
              selectedIndex={getSelectedIndex(angle)}
              onLetterClick={handleLetterClick}
            />
          </g>
        );
      })}

      <RingBoundaries />
      <CentreHub />
      <TopMarker />
    </svg>
  );
}
