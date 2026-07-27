import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import PageHead from "../components/PageHead.jsx";
import { PRODUCTS, IMAGES } from "../data/content.js";

export default function Products() {
  const navigate = useNavigate();

  return (
    <>
      <PageHead label="Products" title="Products ready to power your business" desc="Flagship platforms built from real client needs, ready to customize for yours." image={IMAGES.pageHead.products} />

      <section className="py-[50px] px-6">
        <div className="max-w-[1180px] mx-auto grid sm:grid-cols-2 gap-6">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 70}>
              <motion.div whileHover={{ y: -5 }} className="grid grid-cols-[130px_1fr] sm:grid-cols-[150px_1fr] gap-6 items-center card-surface rounded-2xl p-6 hover:border-primary/40 hover:shadow-glow-sm transition-all">
                <div className="h-[100px] rounded-xl flex items-center justify-center text-white bg-gradient-to-br from-primary to-accent">
                  <p.icon size={36} />
                </div>
                <div>
                  <h3 className="text-lg mb-2">{p.title}</h3>
                  <p className="text-sm text-ink-soft leading-relaxed">{p.desc}</p>
                  <button onClick={() => navigate("/contact")} className="mt-3 inline-flex items-center gap-1.5 font-display font-semibold text-[13.5px] text-primary hover:text-accent transition-colors">
                    Request a demo <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
