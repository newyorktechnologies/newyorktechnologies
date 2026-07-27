import React from "react";
import { Link } from "react-router-dom";
import { Linkedin, Facebook, Instagram, MessageCircle } from "lucide-react";
import { NAV_ITEMS } from "../data/content.js";

export default function Footer() {
  return (
    <footer className="bg-navy-2 text-ink-soft pt-14 pb-6 px-6 border-t border-line">
      <div className="max-w-[1180px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-10 border-b border-line">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5 font-display font-bold text-lg text-ink mb-3.5">
              <span className="w-[34px] h-[34px] rounded-[9px] bg-gradient-to-br from-primary to-secondary flex-shrink-0" />
              NewYork Technologies
            </Link>
            <p className="text-[13.5px] mt-3.5 max-w-[280px] leading-relaxed">
              Technology-driven software solutions for digital transformation, automation, and modern web experiences.
            </p>
            <div className="flex gap-2.5 mt-6">
              {[Linkedin, Facebook, Instagram, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" aria-label="social" className="w-[38px] h-[38px] rounded-[9px] bg-white/5 border border-line flex items-center justify-center hover:bg-accent hover:border-accent hover:-translate-y-1 transition-all">
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-ink font-display text-sm mb-4 tracking-wide">Quick Links</h4>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((i) => (
                <li key={i.path} className="text-[13.8px]">
                  <Link to={i.path} className="hover:text-primary transition-colors">{i.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-ink font-display text-sm mb-4 tracking-wide">Services</h4>
            <ul className="space-y-2.5 text-[13.8px]">
              {["Website Development", "ERP", "CRM", "Workflow Automation", "Mobile Apps", "UI/UX Design"].map((s) => (
                <li key={s}><Link to="/services" className="hover:text-primary transition-colors">{s}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-ink font-display text-sm mb-4 tracking-wide">Contact</h4>
            <ul className="space-y-2.5 text-[13.8px]">
              <li>No. 28, Chithra Nagar,<br />Saravanampatti, Coimbatore – 641035</li>
              <li>info@newyorktechnologies.com</li>
              <li>+91 XXXXX XXXXX</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap justify-between gap-3 text-[12.8px]">
          <span>© {new Date().getFullYear()} NewYork Technologies. All rights reserved.</span>
          <span>Automate. Innovate. Grow.</span>
        </div>
      </div>
    </footer>
  );
}
