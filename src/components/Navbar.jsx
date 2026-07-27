import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "../data/content.js";
import logo from "../images/logo_g.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeAndScroll = () => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className={`sticky top-0 z-[100] backdrop-blur-md bg-navy/85 border-b transition-colors duration-300 ${
        scrolled ? "border-line shadow-[0_8px_30px_-20px_rgba(0,0,0,0.7)]" : "border-transparent"
      }`}
    >
      <div className="max-w-[1180px] mx-auto px-6 py-4 flex items-center justify-between">
        <NavLink to="/" onClick={closeAndScroll} className="flex items-center gap-2.5 font-display font-bold text-[19px] text-ink">
          <img
            src={logo}
            alt="New York Technologies"
            className="w-[60px] h-auto object-contain flex-shrink-0"
          />
          {/* <span className="leading-tight">
            NewYork Technologies
            <span className="block font-sans font-medium text-[10.5px] tracking-[0.16em] uppercase text-secondary mt-0.5">
              Automate · Innovate · Grow
            </span>
          </span> */}
        </NavLink>

        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={closeAndScroll}
              className={({ isActive }) =>
                `relative font-display font-medium text-[14.5px] py-1.5 transition-colors group ${
                  isActive ? "text-primary" : "text-ink-soft hover:text-ink"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[2px] transition-all duration-300 ${
                      isActive ? "w-full bg-primary" : "w-0 bg-accent group-hover:w-full"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            className="hidden md:inline-flex items-center gap-2 font-display font-semibold text-[14.5px] bg-accent text-white px-6 py-3.5 rounded-xl shadow-cta hover:shadow-cta-hover hover:-translate-y-0.5 transition-all"
            onClick={() => { navigate("/contact"); closeAndScroll(); }}
          >
            Get Free Consultation
          </button>
          <button className="md:hidden text-ink p-1.5" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-navy border-b border-line"
          >
            <div className="flex flex-col px-6 pb-4">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={closeAndScroll}
                  className="py-3 font-display font-medium text-ink border-b border-line last:border-none"
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
