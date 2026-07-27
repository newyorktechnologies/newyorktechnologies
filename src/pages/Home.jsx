import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles, Clock3, TrendingUp } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import SectionHead from "../components/SectionHead.jsx";
import NodeNetwork from "../components/NodeNetwork.jsx";
import FlowDivider from "../components/FlowDivider.jsx";
import { HIGHLIGHTS, SERVICES, PRODUCTS, WHY_US, FUTURE, IMAGES } from "../data/content.js";

const cardHover = { y: -6, transition: { duration: 0.25 } };

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy via-navy-2 to-navy pt-24 pb-20 px-6">
        <NodeNetwork />
        <div className="max-w-[1180px] mx-auto relative z-10 grid lg:grid-cols-[1.1fr_.9fr] gap-12 items-center">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 font-display font-semibold text-[12.5px] tracking-[0.14em] uppercase text-secondary px-3.5 py-1.5 rounded-full border border-secondary/40 bg-secondary/10">
                <Sparkles size={13} /> Automate. Innovate. Grow.
              </span>
              <h1 className="text-[clamp(34px,4.6vw,58px)] font-bold mt-5 leading-[1.1] text-balance">
                Transforming Businesses Through <span className="text-primary">Smart Digital Solutions</span>
              </h1>
              <p className="text-ink-soft text-[17px] max-w-lg mt-5 leading-relaxed">
                We design, develop, and automate business processes through websites, software applications, ERP systems, CRM platforms, and workflow automation.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <button
                  onClick={() => navigate("/contact")}
                  className="inline-flex items-center gap-2 font-display font-semibold text-[14.5px] bg-accent text-white px-6 py-3.5 rounded-xl shadow-cta hover:shadow-cta-hover hover:-translate-y-1 transition-all"
                >
                  Get Free Consultation <ArrowRight size={16} />
                </button>
                <button
                  onClick={() => navigate("/portfolio")}
                  className="inline-flex items-center gap-2 font-display font-semibold text-[14.5px] border-2 border-line text-ink px-6 py-3.5 rounded-xl hover:bg-white/5 hover:border-primary/50 hover:-translate-y-1 transition-all"
                >
                  View Portfolio
                </button>
              </div>
              <div className="flex flex-wrap gap-9 mt-12">
                {[["7+", "Core Services"], ["6", "Flagship Products"], ["4+", "Delivered Platforms"]].map(([n, l]) => (
                  <div key={l}>
                    <b className="block font-display text-[26px] text-ink font-bold">{n}</b>
                    <span className="text-[12.5px] text-ink-soft tracking-wide">{l}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-[300px] lg:h-[440px] rounded-[28px] overflow-hidden shadow-glow ring-1 ring-white/10"
            >
              <img src={IMAGES.hero} alt="Team collaborating on digital solutions" className="w-full h-full object-cover" loading="eager" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 bg-navy-2/90 backdrop-blur border border-line rounded-2xl px-5 py-4 flex items-center gap-3 shadow-xl">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white flex-shrink-0">
                  <TrendingUp size={18} />
                </div>
                <div>
                  <p className="text-ink font-display font-semibold text-sm leading-tight">Built for growth</p>
                  <p className="text-ink-soft text-xs">Scalable software from day one</p>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-[50px] px-6">
        <div className="max-w-[1180px] mx-auto">
          <SectionHead eyebrow="What We Do" title="Company Highlights" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {HIGHLIGHTS.map((h, i) => (
              <Reveal key={h.label} delay={i * 70}>
                <motion.div whileHover={cardHover} className="flex items-center gap-4 card-surface rounded-2xl px-5 py-4 hover:border-primary/40 hover:shadow-glow-sm transition-all">
                  <div className="w-10 h-10 rounded-[10px] bg-primary/10 border border-primary/20 flex items-center justify-center text-primary flex-shrink-0">
                    <h.icon size={19} />
                  </div>
                  <span className="font-display font-semibold text-sm text-ink">{h.label}</span>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FlowDivider />

      {/* SERVICES */}
      <section className="py-[50px] px-6 bg-tint">
        <div className="max-w-[1180px] mx-auto">
          <SectionHead eyebrow="Services" title="Everything you need to run on modern software" desc="From first website to full-scale automation, our services scale with your business." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 60}>
                <motion.div
                  whileHover={cardHover}
                  onClick={() => navigate("/services")}
                  className="group relative card-surface rounded-card p-7 cursor-pointer hover:border-primary/50 hover:shadow-glow transition-all overflow-hidden"
                >
                  <ArrowUpRight size={18} className="absolute top-6 right-6 text-ink-soft/40 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  <div className="w-[52px] h-[52px] rounded-[13px] bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-5 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent group-hover:border-transparent group-hover:text-white group-hover:scale-105 group-hover:-rotate-3 transition-all">
                    <s.icon size={22} />
                  </div>
                  <h3 className="text-lg mb-2.5">{s.title}</h3>
                  <p className="text-[14.5px] text-ink-soft leading-relaxed">{s.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-[50px] px-6">
        <div className="max-w-[1180px] mx-auto">
          <SectionHead eyebrow="Products" title="Featured Products" desc="Ready-to-deploy platforms engineered from real business needs." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.map((p, i) => (
              <Reveal key={p.title} delay={i * 60}>
                <motion.div
                  whileHover={cardHover}
                  onClick={() => navigate("/products")}
                  className="group relative card-surface rounded-card p-7 cursor-pointer hover:border-primary/50 hover:shadow-glow transition-all"
                >
                  <ArrowUpRight size={18} className="absolute top-6 right-6 text-ink-soft/40 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  <div className="w-[52px] h-[52px] rounded-[13px] bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-5 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent group-hover:border-transparent group-hover:text-white group-hover:scale-105 group-hover:-rotate-3 transition-all">
                    <p.icon size={22} />
                  </div>
                  <h3 className="text-lg mb-2.5">{p.title}</h3>
                  <p className="text-[14.5px] text-ink-soft leading-relaxed">{p.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FlowDivider flip />

      {/* WHY CHOOSE US */}
      <section className="py-[50px] px-6 bg-tint">
        <div className="max-w-[1180px] mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <div className="relative h-[320px] lg:h-[420px] rounded-[24px] overflow-hidden shadow-glow border border-line">
              <img src={IMAGES.whyUs} alt="Our team at work" className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <span className="inline-flex items-center gap-2 font-display font-semibold text-[12.5px] tracking-[0.14em] uppercase text-secondary px-3.5 py-1.5 rounded-full border border-secondary/40 bg-secondary/10">
              Why Choose Us
            </span>
            <h2 className="text-[clamp(26px,3vw,36px)] mt-4 mb-2 text-balance">Built to be your long-term technology partner</h2>
            <p className="text-[15.5px] text-ink-soft mt-2 mb-6 leading-relaxed">
              We combine business thinking with modern engineering so every solution actually moves the needle.
            </p>
            <div>
              {WHY_US.map((w) => (
                <div className="flex gap-4 py-4 border-b border-line last:border-none" key={w.title}>
                  <div className="w-11 h-11 rounded-[11px] bg-gradient-to-br from-primary to-accent text-white flex items-center justify-center flex-shrink-0">
                    <w.icon size={19} />
                  </div>
                  <div>
                    <h4 className="text-[15.5px] mb-1 font-display font-semibold text-ink">{w.title}</h4>
                    <p className="text-sm text-ink-soft leading-relaxed">{w.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FUTURE MARQUEE */}
      <div className="bg-navy-2 border-y border-line py-5 overflow-hidden relative">
        <div className="flex gap-12 whitespace-nowrap w-max animate-marquee">
          {[...FUTURE, ...FUTURE].map((f, i) => (
            <span key={i} className="font-display font-semibold text-sm text-ink-soft flex items-center gap-2.5">
              <Clock3 size={14} /> Coming soon — <b className="text-primary font-semibold">{f}</b>
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <section className="py-[50px] px-6">
        <div className="max-w-[1180px] mx-auto">
          <Reveal>
            <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-r from-primary to-accent px-8 py-14 md:px-12 flex flex-wrap items-center justify-between gap-8">
              <NodeNetwork />
              <div className="relative z-10">
                <h2 className="text-white text-[clamp(22px,2.6vw,30px)] text-balance">Ready to automate and grow your business?</h2>
                <p className="text-white/85 mt-2 max-w-md">Tell us about your project and we'll get back with a free consultation.</p>
              </div>
              <div className="relative z-10">
                <button
                  onClick={() => navigate("/contact")}
                  className="inline-flex items-center gap-2 font-display font-semibold text-[14.5px] bg-navy text-white px-6 py-3.5 rounded-xl shadow-xl hover:-translate-y-1 hover:bg-navy-2 transition-all"
                >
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
