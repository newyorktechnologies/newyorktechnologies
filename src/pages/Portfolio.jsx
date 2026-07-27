import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import NodeNetwork from "../components/NodeNetwork.jsx";
import PageHead from "../components/PageHead.jsx";
import { PORTFOLIO, IMAGES } from "../data/content.js";

export default function Portfolio() {
  const navigate = useNavigate();

  return (
    <>
      <PageHead label="Portfolio" title="Featured projects" desc="A look at platforms we've designed, built, and shipped for real clients." image={IMAGES.pageHead.portfolio} />

      <section className="py-[50px] px-6">
        <div className="max-w-[1180px] mx-auto grid sm:grid-cols-2 gap-6">
          {PORTFOLIO.map((p, i) => (
            <Reveal key={p.name} delay={i * 90}>
              <motion.div whileHover={{ y: -6 }} className="card-surface rounded-card overflow-hidden hover:border-primary/40 hover:shadow-glow transition-all">
                <div className="relative h-[190px] overflow-hidden">
                  <img src={p.image} alt={`${p.name} website preview`} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0" style={{ background: p.grad, opacity: 0.6 }} />
                  <div className="absolute inset-0 bg-navy/20" />
                  <span className="absolute inset-0 flex items-center justify-center font-display font-bold text-[28px] text-white tracking-wide drop-shadow-lg">
                    {p.name}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg mb-2">{p.name}</h3>
                  <p className="text-[13.5px] text-ink-soft mb-3.5 leading-relaxed">{p.desc}</p>
                  <div className="flex gap-2 flex-wrap mb-4">
                    {p.tags.map((t) => (
                      <span key={t} className="text-[11px] font-semibold font-display px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">{t}</span>
                    ))}
                  </div>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-display font-semibold text-[13.5px] text-secondary hover:text-primary transition-colors">
                    Visit website <ExternalLink size={14} />
                  </a>
                </div>
              </motion.div>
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
                <h2 className="text-white text-[clamp(22px,2.6vw,30px)]">Like what you see?</h2>
                <p className="text-white/85 mt-2 max-w-md">Let's talk about building something similar for your business.</p>
              </div>
              <div className="relative z-10">
                <button onClick={() => navigate("/contact")} className="inline-flex items-center gap-2 font-display font-semibold text-[14.5px] bg-navy text-white px-6 py-3.5 rounded-xl shadow-xl hover:-translate-y-1 hover:bg-navy-2 transition-all">
                  Start Your Project <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
