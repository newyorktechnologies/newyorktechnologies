import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Quote, Star } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import NodeNetwork from "../components/NodeNetwork.jsx";
import PageHead from "../components/PageHead.jsx";
import { TESTIMONIALS, IMAGES } from "../data/content.js";

export default function Testimonials() {
  const navigate = useNavigate();

  return (
    <>
      <PageHead label="Testimonials" title="What our clients say" desc="Real feedback from the businesses we've partnered with." image={IMAGES.pageHead.testimonials} />

      <section className="py-[50px] px-6">
        <div className="max-w-[1180px] mx-auto grid sm:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <motion.div whileHover={{ y: -6 }} className="card-surface rounded-card p-7 hover:border-primary/40 hover:shadow-glow-sm transition-all">
                <Quote size={30} className="text-primary/70 mb-3" />
                <p className="text-[15px] text-ink leading-relaxed">{t.text}</p>
                <div className="flex gap-1 mt-4">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={15} fill="#FF6A00" stroke="#FF6A00" strokeWidth={0} />
                  ))}
                </div>
                <div className="font-display font-semibold text-sm text-ink mt-2.5">{t.name}</div>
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
                <h2 className="text-white text-[clamp(22px,2.6vw,30px)]">Become our next success story</h2>
                <p className="text-white/85 mt-2 max-w-md">Join the businesses already automating and growing with us.</p>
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
