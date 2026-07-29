import {
  Code2, Workflow, Users, Smartphone, Palette, Building2, ShoppingCart,
  Boxes, Rocket, ShieldCheck, TrendingUp, Layers, GitBranch, Zap, Heart,
  Sparkles, BadgeCheck, Wallet
} from "lucide-react";
import heroImage from "../images/hero.png";
/**
 * Placeholder imagery via Lorem Picsum (https://picsum.photos) — free to use
 * for any purpose, no attribution required. Swap these URLs for real brand
 * photography before going live (see README).
 */
export const IMAGES = {
  hero: heroImage,
  about: "https://picsum.photos/seed/nyt-team-story/1000/800",
  whyUs: "https://picsum.photos/seed/nyt-whyus/900/1000",
  pageHead: {
    about: "https://picsum.photos/seed/nyt-head-about/1600/500",
    services: "https://picsum.photos/seed/nyt-head-services/1600/500",
    products: "https://picsum.photos/seed/nyt-head-products/1600/500",
    portfolio: "https://picsum.photos/seed/nyt-head-portfolio/1600/500",
    testimonials: "https://picsum.photos/seed/nyt-head-testimonials/1600/500",
    contact: "https://picsum.photos/seed/nyt-head-contact/1600/500",
  },
};

export const NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Products", path: "/products" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Testimonials", path: "/testimonials" },
  { label: "Contact", path: "/contact" },
];

export const SERVICES = [
  { icon: Code2, title: "Website Development", desc: "Responsive websites, corporate portals, and custom web applications built for performance.", tags: ["Responsive", "Corporate Portals", "Web Apps"] },
  { icon: Layers, title: "ERP Development", desc: "Inventory, HR, payroll, sales, purchase, and finance management systems in one platform.", tags: ["Inventory", "HR & Payroll", "Finance"] },
  { icon: Users, title: "CRM Solutions", desc: "Lead management, customer engagement, sales tracking, and actionable reporting.", tags: ["Lead Management", "Sales Tracking", "Reporting"] },
  { icon: Workflow, title: "Workflow Automation", desc: "Business process automation solutions that cut manual effort and boost efficiency.", tags: ["Approvals", "Process Automation"] },
  { icon: Smartphone, title: "Mobile Applications", desc: "Android and iOS applications engineered around modern user experiences.", tags: ["Android", "iOS", "Cross-platform"] },
  { icon: Palette, title: "UI/UX Design", desc: "User-centered interfaces and digital product experiences that convert.", tags: ["Research", "Prototyping", "Design Systems"] },
  { icon: Sparkles, title: "Logo & Branding", desc: "Professional identity creation and brand assets that build recognition.", tags: ["Identity", "Brand Assets"] },
];

export const PRODUCTS = [
  { icon: ShoppingCart, title: "E-Commerce Platform", desc: "Online selling solution with product management, payments, and order tracking." },
  { icon: Building2, title: "ERP Platform", desc: "Comprehensive business management software covering every core department." },
  { icon: Users, title: "CRM Platform", desc: "Customer relationship and sales management built for growing teams." },
  { icon: GitBranch, title: "Workflow Management System", desc: "Automated approvals and process management across departments." },
  { icon: Heart, title: "Matrimony Solution", desc: "Customizable, secure matrimony portal platform ready to launch." },
  { icon: Rocket, title: "Custom SaaS Products", desc: "Industry-specific cloud software engineered around your workflow." },
];

export const HIGHLIGHTS = [
  { icon: Code2, label: "Custom Software Development" },
  { icon: Workflow, label: "Business Automation" },
  { icon: Smartphone, label: "Mobile Applications" },
  { icon: Palette, label: "UI/UX Design" },
  { icon: Building2, label: "Website Development" },
  { icon: Boxes, label: "Product Engineering" },
];

export const WHY_US = [
  { icon: TrendingUp, title: "Business-Focused Approach", desc: "Every build starts with your business outcomes, not just the tech stack." },
  { icon: Wallet, title: "Affordable Pricing", desc: "Transparent, competitive pricing structured around real project scope." },
  { icon: Layers, title: "Scalable Architecture", desc: "Systems designed to grow with you, from first launch to full scale." },
  { icon: Zap, title: "Modern Technologies", desc: "We build on current, well-supported frameworks and cloud platforms." },
  { icon: ShieldCheck, title: "Long-Term Support", desc: "Ongoing support and maintenance well past the initial delivery." },
  { icon: BadgeCheck, title: "Quality Delivery", desc: "Rigorous testing and review before anything reaches production." },
];

export const TEAM = [
  {
    name: "Gokul",
    role: "Web Developer",
    initials: "G",
    bio: "Specializes in developing responsive, scalable, and high-performance websites and web applications using modern technologies. Passionate about creating secure, SEO-friendly digital solutions that deliver exceptional user experiences and support business growth."
  },
  {
    name: "Vinupriya",
    role: "Mobile Application Developer",
    initials: "V",
    bio: "Experienced in designing and developing innovative Android and iOS applications with a focus on performance, usability, and security. Committed to delivering seamless mobile experiences that help businesses accelerate their digital transformation."
  },
  {
    name: "Preetha",
    role: "Web Developer",
    initials: "P",
    bio: "Focused on building modern, user-friendly, and responsive web applications with clean design and efficient functionality. Dedicated to delivering reliable, scalable, and SEO-optimized solutions tailored to business requirements."
  },
  {
    name: "Naveen",
    role: "Mobile Application Developer",
    initials: "N",
    bio: "Skilled in developing high-quality Android and iOS applications with intuitive interfaces and robust performance. Passionate about creating scalable mobile solutions that enhance user engagement and drive business success."
  }
]

export const TARGET_AUDIENCE = [
  "Small Businesses", "Startups", "Educational Institutions", "Matrimony Platforms",
  "Retail Businesses", "Manufacturing Companies", "Service Providers", "Entrepreneurs",
];

export const PORTFOLIO = [
  { name: "Fine Matrimony", url: "https://www.finematrimony.com", desc: "A modern matrimony platform built for fast profile discovery and secure matchmaking.", tags: ["Matrimony", "Web App"], grad: "linear-gradient(135deg,#1E40AF,#0F766E)", image: "https://picsum.photos/seed/nyt-portfolio-1/700/500" },
  { name: "Kalaimalar", url: "https://www.kalaimalar.com", desc: "A high-traffic content platform engineered for speed, reach, and reliability.", tags: ["Content Platform", "CMS"], grad: "linear-gradient(135deg,#0F766E,#134E9E)", image: "https://picsum.photos/seed/nyt-portfolio-2/700/500" },
  { name: "GH Matrimony", url: "https://ghmatrimony.com", desc: "A customizable matrimony portal with tailored matching and profile management.", tags: ["Matrimony", "Custom Portal"], grad: "linear-gradient(135deg,#F97316,#1E40AF)", image: "https://picsum.photos/seed/nyt-portfolio-3/700/500" },
  { name: "LandX", url: "https://landx.co.in", desc: "A real-estate and land services platform focused on clear listings and lead capture.", tags: ["Real Estate", "Lead Gen"], grad: "linear-gradient(135deg,#1E40AF,#F97316)", image: "https://picsum.photos/seed/nyt-portfolio-4/700/500" },
];

export const TESTIMONIALS = [
  { text: "The team delivered a high-quality solution that exceeded our expectations. Their technical expertise and professionalism made the project successful.", name: "Client Review 1" },
  { text: "Excellent communication, timely delivery, and strong support throughout the project lifecycle.", name: "Client Review 2" },
  { text: "Their automation solution significantly improved our operational efficiency and reduced manual work.", name: "Client Review 3" },
  { text: "Creative, responsive, and highly committed to delivering value.", name: "Client Review 4" },
];

export const FUTURE = ["AI Solutions", "SaaS Products", "Customer Portal", "Blog", "Career Page", "Knowledge Center", "Partner Program", "Product Marketplace"];

export const SERVICE_OPTIONS = ["Website Development", "ERP Development", "CRM Solutions", "Workflow Automation", "Mobile Applications", "UI/UX Design", "Logo & Branding", "Not sure yet"];
