import React from "react";
import Reveal from "./Reveal.jsx";

export default function SectionHead({ eyebrow, title, desc, center = false }) {
  return (
    <Reveal>
      <div className={`max-w-xl mb-10 ${center ? "mx-auto text-center" : ""}`}>
        <span className="inline-flex items-center gap-2 font-display font-semibold text-[12.5px] tracking-[0.14em] uppercase text-secondary px-3.5 py-1.5 rounded-full border border-secondary/40 bg-secondary/10">
          {eyebrow}
        </span>
        <h2 className="text-[clamp(26px,3.2vw,38px)] mt-4 text-balance">{title}</h2>
        {desc && <p className="mt-3.5 text-[15.5px] text-ink-soft leading-relaxed">{desc}</p>}
      </div>
    </Reveal>
  );
}
