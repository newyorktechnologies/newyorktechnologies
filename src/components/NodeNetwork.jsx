import React from "react";

const NODES = [
  { x: 60, y: 70 }, { x: 210, y: 40 }, { x: 340, y: 120 }, { x: 120, y: 190 },
  { x: 300, y: 230 }, { x: 430, y: 60 }, { x: 470, y: 210 }, { x: 20, y: 270 },
];
const EDGES = [[0, 1], [1, 2], [0, 3], [3, 4], [2, 4], [1, 5], [5, 6], [4, 6], [3, 7]];

/** Signature motif: an animated automation "circuit flow" of nodes and pulsing orange data lines. */
export default function NodeNetwork({ className = "" }) {
  return (
    <svg
      className={`absolute inset-0 w-full h-full opacity-60 pointer-events-none ${className}`}
      viewBox="0 0 500 320"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {EDGES.map(([a, b], i) => (
        <line key={i} className="flow-line" x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y} />
      ))}
      {NODES.map((n, i) => (
        <g key={i} className="node-dot" style={{ animationDelay: `${i * 0.35}s`, transformOrigin: `${n.x}px ${n.y}px` }}>
          <circle cx={n.x} cy={n.y} r="4.5" fill="rgba(255,255,255,0.85)" />
          <circle cx={n.x} cy={n.y} r="3" fill="#FF6A00" className="pulse-dot" style={{ animationDelay: `${i * 0.3}s` }} />
        </g>
      ))}
    </svg>
  );
}
