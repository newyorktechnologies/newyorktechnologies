import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import NodeNetwork from "../components/NodeNetwork.jsx";
import PageHead from "../components/PageHead.jsx";
import { SERVICES, IMAGES } from "../data/content.js";

export default function Services() {
  const navigate = useNavigate();

  return (
    <>
      <PageHead label="Services" title="Services built around business outcomes" desc="Every engagement starts with your goals — the technology follows." image={IMAGES.pageHead.services} />

      <section className="py-[50px] px-6">
        <div className="max-w-[1180px] mx-auto">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 50}>
              <div className="grid grid-cols-[auto_1fr] gap-6 items-start py-8 border-b border-line last:border-none">
                <div className="w-[46px] h-[46px] rounded-xl bg-gradient-to-br from-primary to-accent text-white flex items-center justify-center font-display font-bold text-[13px]">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-10 h-10 rounded-[10px] bg-primary/10 border border-primary/20 text-primary flex items-center justify-center flex-shrink-0">
                      <s.icon size={18} />
                    </div>
                    <h3 className="text-xl">{s.title}</h3>
                  </div>
                  <p className="text-[14.5px] text-ink-soft max-w-2xl leading-relaxed">{s.desc}</p>
                  <div className="flex gap-2 mt-3.5 flex-wrap">
                    {s.tags.map((t) => (
                      <span key={t} className="text-[11px] font-semibold font-display px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-[50px] px-6 bg-tint">
        <div className="max-w-[1180px] mx-auto">
          <Reveal>
            <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-r from-primary to-accent px-8 py-14 md:px-12 flex flex-wrap items-center justify-between gap-8">
              <NodeNetwork />
              <div className="relative z-10">
                <h2 className="text-white text-[clamp(22px,2.6vw,30px)]">Not sure which service fits?</h2>
                <p className="text-white/85 mt-2 max-w-md">Tell us about your goals and we'll recommend the right approach.</p>
              </div>
              <div className="relative z-10">
                <button onClick={() => navigate("/contact")} className="inline-flex items-center gap-2 font-display font-semibold text-[14.5px] bg-navy text-white px-6 py-3.5 rounded-xl shadow-xl hover:-translate-y-1 hover:bg-navy-2 transition-all">
                  Get Free Consultation <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
