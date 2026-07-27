import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Mail, MapPin, Phone, Send, Linkedin, Facebook, Instagram, MessageCircle } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import PageHead from "../components/PageHead.jsx";
import { SERVICE_OPTIONS, IMAGES } from "../data/content.js";

const EMPTY_FORM = { name: "", company: "", email: "", phone: "", service: "", message: "" };
const inputClasses = "w-full px-4 py-3.5 rounded-[9px] border-[1.5px] border-line font-sans text-[14.5px] text-ink bg-white/[0.03] outline-none transition-all focus:border-primary focus:ring-[3px] focus:ring-primary/15 placeholder:text-ink-soft/60";

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    // TODO: wire this up to your backend / form service (e.g. Formspree, EmailJS, a custom API route).
    setSent(true);
    setForm(EMPTY_FORM);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <>
      <PageHead label="Contact Us" title="Let's start your project" desc="Tell us a bit about your business and we'll get back to you with a free consultation." image={IMAGES.pageHead.contact} />

      <section className="py-[50px] px-6">
        <div className="max-w-[1180px] mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-11 items-start">
          <Reveal>
            <div className="bg-gradient-to-br from-navy-2 to-navy rounded-card p-9 border border-line">
              <h3 className="text-ink text-[19px] mb-1.5">Contact Information</h3>
              <p className="text-ink-soft text-[13.5px]">Reach out through any channel below.</p>

              {[
                { icon: MapPin, label: "Address", value: "No. 28, Chithra Nagar, Saravanampatti, Coimbatore – 641035" },
                { icon: Phone, label: "Phone", value: "+91 XXXXX XXXXX" },
                { icon: Mail, label: "Email", value: "info@newyorktechnologies.com" },
              ].map((row) => (
                <div key={row.label} className="flex gap-4 py-4 border-b border-line">
                  <div className="w-[38px] h-[38px] rounded-[9px] bg-primary/10 border border-primary/20 flex items-center justify-center text-primary flex-shrink-0">
                    <row.icon size={17} />
                  </div>
                  <div>
                    <h4 className="text-[13.5px] text-ink-soft font-sans font-medium mb-0.5">{row.label}</h4>
                    <p className="text-ink text-[14.5px]">{row.value}</p>
                  </div>
                </div>
              ))}

              <div className="flex gap-4 py-4">
                <div className="w-[38px] h-[38px] rounded-[9px] bg-primary/10 border border-primary/20 flex items-center justify-center text-primary flex-shrink-0">
                  <Mail size={17} />
                </div>
                <div>
                  <h4 className="text-[13.5px] text-ink-soft font-sans font-medium mb-0.5">Sales &amp; Support</h4>
                  <p className="text-ink text-[14.5px]">sales@newyorktechnologies.com<br />support@newyorktechnologies.com</p>
                </div>
              </div>

              <div className="flex gap-2.5 mt-6">
                {[Linkedin, Facebook, Instagram, MessageCircle].map((Icon, i) => (
                  <a key={i} href="#" aria-label="social" className="w-[38px] h-[38px] rounded-[9px] bg-white/5 border border-line flex items-center justify-center text-ink hover:bg-accent hover:border-accent hover:-translate-y-1 transition-all">
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={submit} className="card-surface rounded-card p-8 shadow-form">
              <AnimatePresence>
                {sent && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-center gap-2.5 bg-primary/10 border border-primary/30 text-primary px-4 py-3.5 rounded-[10px] font-display font-semibold text-[13.5px] mb-4 overflow-hidden"
                  >
                    <CheckCircle2 size={18} /> Thanks! Your message has been received — we'll be in touch shortly.
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="mb-5">
                  <label className="block font-display font-semibold text-[13px] text-ink mb-1.5">Name</label>
                  <input required value={form.name} onChange={update("name")} placeholder="Your full name" className={inputClasses} />
                </div>
                <div className="mb-5">
                  <label className="block font-display font-semibold text-[13px] text-ink mb-1.5">Company Name</label>
                  <input value={form.company} onChange={update("company")} placeholder="Your company" className={inputClasses} />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="mb-5">
                  <label className="block font-display font-semibold text-[13px] text-ink mb-1.5">Email</label>
                  <input required type="email" value={form.email} onChange={update("email")} placeholder="you@company.com" className={inputClasses} />
                </div>
                <div className="mb-5">
                  <label className="block font-display font-semibold text-[13px] text-ink mb-1.5">Phone Number</label>
                  <input value={form.phone} onChange={update("phone")} placeholder="+91 XXXXX XXXXX" className={inputClasses} />
                </div>
              </div>

              <div className="mb-5">
                <label className="block font-display font-semibold text-[13px] text-ink mb-1.5">Service Interested</label>
                <select value={form.service} onChange={update("service")} className={inputClasses}>
                  <option value="" className="bg-navy">Select a service</option>
                  {SERVICE_OPTIONS.map((s) => (<option key={s} value={s} className="bg-navy">{s}</option>))}
                </select>
              </div>

              <div className="mb-5">
                <label className="block font-display font-semibold text-[13px] text-ink mb-1.5">Message</label>
                <textarea required rows={5} value={form.message} onChange={update("message")} placeholder="Tell us about your project..." className={inputClasses} />
              </div>

              <motion.button whileHover={{ y: -2 }} type="submit" className="w-full flex items-center justify-center gap-2 font-display font-semibold text-[14.5px] bg-accent text-white px-6 py-3.5 rounded-xl shadow-cta hover:shadow-cta-hover transition-all mt-1.5">
                Start Your Project <Send size={16} />
              </motion.button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
