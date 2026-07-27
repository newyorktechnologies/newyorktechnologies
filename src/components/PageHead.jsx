import React from "react";
import Reveal from "./Reveal.jsx";
import NodeNetwork from "./NodeNetwork.jsx";
import { ArrowRight } from "lucide-react";

export default function PageHead({ label, title, desc, image }) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-navy to-navy-2 pt-16 pb-14 px-6 border-b border-line">
      {image && (
        <>
          <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-br from-navy/95 via-navy-2/90 to-navy/95" />
        </>
      )}
      <NodeNetwork />
      <div className="max-w-[1180px] mx-auto relative z-10">
        <Reveal>
          <div className="flex gap-2 items-center text-[13px] text-ink-soft mb-1">
            Home <ArrowRight size={13} /> <b className="text-primary font-semibold">{label}</b>
          </div>
          <h1 className="text-[clamp(28px,4vw,42px)] mt-3 text-balance">{title}</h1>
          <p className="text-ink-soft mt-3 max-w-xl leading-relaxed">{desc}</p>
        </Reveal>
      </div>
    </div>
  );
}
