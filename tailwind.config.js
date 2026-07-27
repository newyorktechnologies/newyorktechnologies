/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Futuristic black + orange system
        primary: { DEFAULT: "#FF6A00", light: "#FF9142", dark: "#B34700" },   // vivid orange
        secondary: { DEFAULT: "#FDBA47", light: "#FFD48A" },                    // amber (tonal partner to orange)
        accent: { DEFAULT: "#FF3D1A", light: "#FF7A52" },                        // hot orange-red (CTAs)
        ink: { DEFAULT: "#F5F5F7", soft: "#9A9AA6" },                             // near-white / muted grey text
        navy: { DEFAULT: "#050506", 2: "#0D0D12" },                               // near-black surfaces
        tint: "#0A0A0F",
        line: "rgba(255,255,255,0.10)",
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
      borderRadius: {
        card: "16px",
      },
      boxShadow: {
        card: "0 22px 44px -22px rgba(0,0,0,0.6)",
        "card-lg": "0 26px 50px -20px rgba(0,0,0,0.65)",
        cta: "0 10px 26px -6px rgba(255,61,26,0.5)",
        "cta-hover": "0 16px 34px -6px rgba(255,61,26,0.65)",
        form: "0 30px 60px -30px rgba(0,0,0,0.7)",
        glow: "0 0 0 1px rgba(255,106,0,0.25), 0 20px 45px -18px rgba(255,106,0,0.45)",
        "glow-sm": "0 0 22px -4px rgba(255,106,0,0.55)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        floatY: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulseRing: {
          "0%,100%": { boxShadow: "0 0 0 3px rgba(255,106,0,0.18)" },
          "50%": { boxShadow: "0 0 0 8px rgba(255,180,71,0.16)" },
        },
        glowPulse: {
          "0%,100%": { opacity: 0.55 },
          "50%": { opacity: 1 },
        },
      },
      animation: {
        marquee: "marquee 26s linear infinite",
        floatY: "floatY 5s ease-in-out infinite",
        "spin-slow": "spin 14s linear infinite",
        pulseRing: "pulseRing 2.6s ease-in-out infinite",
        glowPulse: "glowPulse 2.8s ease-in-out infinite",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "42px 42px",
      },
    },
  },
  plugins: [],
};
