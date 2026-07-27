import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Rocket, TrendingUp, CheckCircle2 } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import SectionHead from "../components/SectionHead.jsx";
import NodeNetwork from "../components/NodeNetwork.jsx";
import PageHead from "../components/PageHead.jsx";
import { TEAM, TARGET_AUDIENCE, IMAGES } from "../data/content.js";

export default function About() {
  const navigate = useNavigate();

  return (
    <>
      <PageHead
        label="About Us"
        title="About NewYork Technologies"
        desc="A technology-driven software solutions company built by founders who believe in solving real business problems with software."
        image={IMAGES.pageHead.about}
      />

      <section className="py-[50px] px-6">
        <div className="max-w-[1180px] mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 font-display font-semibold text-[12.5px] tracking-[0.14em] uppercase text-secondary px-3.5 py-1.5 rounded-full border border-secondary/40 bg-secondary/10">
              Our Story
            </span>
            <h2 className="text-[clamp(24px,3vw,32px)] mt-4 mb-4 text-balance">From a freelance team to a growth-focused technology company</h2>
            <p className="mb-3.5 text-ink-soft leading-relaxed">
              We began our journey with a shared passion for technology and problem-solving. What started as freelance software development has evolved into a mission-driven initiative focused on helping businesses embrace digital transformation.
            </p>
            <p className="text-ink-soft leading-relaxed">
              Through dedication, continuous learning, and client-centric delivery, we are building a technology company that creates meaningful impact through software.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <div className="relative h-[300px] lg:h-[340px] rounded-[20px] overflow-hidden shadow-glow border border-line">
              <img src={IMAGES.about} alt="Our founding team collaborating" className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-tr from-navy/80 via-navy/10 to-transparent" />
              <NodeNetwork />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-[50px] px-6 bg-tint">
        <div className="max-w-[1180px] mx-auto grid sm:grid-cols-2 gap-6">
          <Reveal>
            <motion.div whileHover={{ y: -5 }} className="card-surface rounded-2xl p-7 hover:border-primary/40 hover:shadow-glow-sm transition-all">
              <div className="w-[52px] h-[52px] rounded-[13px] bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-5">
                <Rocket size={22} />
              </div>
              <h3 className="text-lg mb-2.5">Our Mission</h3>
              <p className="text-[14.5px] text-ink-soft leading-relaxed">To help businesses streamline operations, improve customer engagement, and accelerate growth through innovative digital solutions.</p>
            </motion.div>
          </Reveal>
          <Reveal delay={100}>
            <motion.div whileHover={{ y: -5 }} className="card-surface rounded-2xl p-7 hover:border-primary/40 hover:shadow-glow-sm transition-all">
              <div className="w-[52px] h-[52px] rounded-[13px] bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-5">
                <TrendingUp size={22} />
              </div>
              <h3 className="text-lg mb-2.5">Our Vision</h3>
              <p className="text-[14.5px] text-ink-soft leading-relaxed">To evolve from a freelance technology team into a full-scale software products and services company delivering scalable solutions across industries.</p>
            </motion.div>
          </Reveal>
        </div>
      </section>

      <section className="py-[50px] px-6">
        <div className="max-w-[1180px] mx-auto">
          <SectionHead eyebrow="Founding Team" title="The people behind the platform" center />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM.map((t, i) => (
              <Reveal key={t.name} delay={i * 90}>
                <motion.div whileHover={{ y: -6 }} className="card-surface rounded-card p-8 text-center hover:border-primary/40 hover:shadow-glow-sm transition-all">
                  <div className="relative w-[84px] h-[84px] rounded-full mx-auto mb-5 flex items-center justify-center font-display font-bold text-2xl text-white bg-gradient-to-br from-primary to-accent">
                    {t.initials}
                    <span className="absolute -inset-1.5 rounded-full border-[1.5px] border-dashed border-secondary/50 animate-spin-slow" />
                  </div>
                  <h3 className="text-[17px] mb-0.5">{t.name}</h3>
                  <span className="block text-primary font-display font-semibold text-xs tracking-wide uppercase mb-3">{t.role}</span>
                  <p className="text-[13.5px] text-ink-soft leading-relaxed">{t.bio}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[50px] px-6 bg-tint">
        <div className="max-w-[1180px] mx-auto">
          <SectionHead eyebrow="Who We Serve" title="Built for businesses at every stage" center />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TARGET_AUDIENCE.map((a, i) => (
              <Reveal key={a} delay={i * 40}>
                <div className="flex items-center gap-4 card-surface rounded-2xl px-5 py-4">
                  <div className="w-10 h-10 rounded-[10px] bg-primary/10 border border-primary/20 flex items-center justify-center text-primary flex-shrink-0">
                    <CheckCircle2 size={18} />
                  </div>
                  <span className="font-display font-semibold text-sm text-ink">{a}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[50px] px-6">
        <div className="max-w-[1180px] mx-auto">
          <Reveal>
            <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-r from-primary to-accent px-8 py-14 md:px-12 flex flex-wrap items-center justify-between gap-8">
              <NodeNetwork />
              <div className="relative z-10">
                <h2 className="text-white text-[clamp(22px,2.6vw,30px)]">Want to work with our team?</h2>
                <p className="text-white/85 mt-2 max-w-md">We'd love to hear about what you're building.</p>
              </div>
              <div className="relative z-10">
                <button onClick={() => navigate("/contact")} className="inline-flex items-center gap-2 font-display font-semibold text-[14.5px] bg-navy text-white px-6 py-3.5 rounded-xl shadow-xl hover:-translate-y-1 hover:bg-navy-2 transition-all">
                  Get In Touch <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
