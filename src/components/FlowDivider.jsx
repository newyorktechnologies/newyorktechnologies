import React from "react";

export default function FlowDivider({ flip = false }) {
  return (
    <div className="h-12 relative overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 1180 46" preserveAspectRatio="none" className="w-full h-full">
        <path
          d={flip ? "M0,10 C 200,40 400,0 600,20 S 1000,44 1180,14" : "M0,30 C 200,0 400,44 600,20 S 1000,4 1180,30"}
          stroke="rgba(255,255,255,0.14)" strokeWidth="2" fill="none" strokeDasharray="1 9" strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
