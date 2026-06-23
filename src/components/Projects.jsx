import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { Section, SectionHeader } from "./Section";

// Project 1 — all 8 screenshots
import p1a from "@/assets/project1/Screenshot 2026-06-24 000135.png";
import p1b from "@/assets/project1/Screenshot 2026-06-24 000403.png";
import p1c from "@/assets/project1/Screenshot 2026-06-24 000414.png";
import p1d from "@/assets/project1/Screenshot 2026-06-24 000431.png";
import p1e from "@/assets/project1/Screenshot 2026-06-24 000441.png";
import p1f from "@/assets/project1/Screenshot 2026-06-24 000507.png";
import p1g from "@/assets/project1/Screenshot 2026-06-24 000532.png";
import p1h from "@/assets/project1/Screenshot 2026-06-24 000552.png";

// Project 2 — TSB Hypermarket screenshots
import p2a from "@/assets/project2/Screenshot 2026-06-24 001821.png";
import p2b from "@/assets/project2/Screenshot 2026-06-24 001831.png";
import p2c from "@/assets/project2/Screenshot 2026-06-24 001841.png";
import p2d from "@/assets/project2/Screenshot 2026-06-24 001855.png";

// ─── Image Carousel ───────────────────────────────────────────────────────────
function ImageCarousel({ images, title, badge, tags }) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = useCallback(
    (next) => {
      setDirection(next > current ? 1 : -1);
      setCurrent(next);
    },
    [current]
  );

  const prev = (e) => {
    e.stopPropagation();
    go((current - 1 + images.length) % images.length);
  };

  const next = (e) => {
    e.stopPropagation();
    go((current + 1) % images.length);
  };

  // Auto-advance every 3.5s
  useEffect(() => {
    const id = setInterval(() => {
      setDirection(1);
      setCurrent((c) => (c + 1) % images.length);
    }, 3500);
    return () => clearInterval(id);
  }, [images.length]);

  const variants = {
    enter: (d) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d) => ({ x: d > 0 ? "-100%" : "100%", opacity: 0 }),
  };

  return (
    <div className="relative overflow-hidden aspect-[16/10] select-none">
      {/* Slides */}
      <AnimatePresence custom={direction} initial={false}>
        <motion.img
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.45, ease: "easeInOut" }}
          src={images[current]}
          alt={`${title} screenshot ${current + 1}`}
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />
      </AnimatePresence>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent pointer-events-none" />

      {/* Tech tags */}
      <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
        {tags.slice(0, 3).map((t) => (
          <span key={t} className="px-2.5 py-1 rounded-full text-[11px] font-semibold glass text-foreground">
            {t}
          </span>
        ))}
      </div>

      {/* Live badge */}
      {badge && (
        <span className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full text-[11px] font-bold gradient-primary text-primary-foreground shadow-glow">
          {badge}
        </span>
      )}

      {/* Prev / Next arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full glass text-foreground hover:text-primary hover:bg-accent transition"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full glass text-foreground hover:text-primary hover:bg-accent transition"
            aria-label="Next image"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </>
      )}

      {/* Dot indicators */}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => { e.stopPropagation(); go(idx); }}
              aria-label={`Go to slide ${idx + 1}`}
              className={`rounded-full transition-all duration-300 ${
                idx === current
                  ? "w-5 h-1.5 bg-primary"
                  : "w-1.5 h-1.5 bg-foreground/40 hover:bg-foreground/70"
              }`}
            />
          ))}
        </div>
      )}

      {/* Counter */}
      <span className="absolute bottom-3 right-4 z-10 text-[10px] text-foreground/60 font-medium">
        {current + 1} / {images.length}
      </span>
    </div>
  );
}

// ─── Project Data ─────────────────────────────────────────────────────────────
const projects = [
  {
    images: [p1a, p1b, p1c, p1d, p1e, p1f, p1g, p1h],
    title: "Office Management System",
    description:
      "Billing, and revenue tracking for shop owners and employees.",
    liveUrl: "https://www.sevagan.shop",
    githubUrl: "#",
    tags: ["React", "Bootstrap", "CSS", "Node.js", "Express.js", "MongoDB"],
    badge: "🚀 Live Production",
    modules: [
      "Role-Based Access Control",
      "Smart Login (Auto-Role)",
      "Multi-Item Billing Engine",
      "Split Payment Tracking",
      "Real-Time Dashboard",
      "Revenue Reports (Excel/PDF)",
      "WhatsApp Bill Delivery",
      "Multi-Tenant Architecture",
      "Subscription Management",
      "AEPS Transaction Tracking",
      "Employee Performance Reports",
      "Duration / Expiry Tracking",
    ],
    stats: [
      { k: "API Endpoints", v: "31+" },
      { k: "DB Collections", v: "5" },
      { k: "Page Modules", v: "16" },
    ],
  },
  {
    images: [p2a, p2b, p2c, p2d],
    title: "TSB Hypermarket Web Application",
    description: "A highly interactive digital storefront for a physical hypermarket in Polur, Tamil Nadu featuring dynamic category details, scroll animations, and WhatsApp inquiry tools.",
    liveUrl: "https://www.tsbhypermarket.com/",
    githubUrl: "https://github.com/sudhar-dev-02/tsb-site",
    tags: ["React", "Vite", "Bootstrap 5", "CSS Grid", "React Router"],
    badge: "🚀 Live Production",
    modules: [
      "Hash-Based Navigation",
      "Dynamic Category Pages",
      "Opposite-Direction Infinite Scrolls",
      "Floor-wise Gallery & Lightbox",
      "Vite Dynamic Asset Loading",
      "WhatsApp Inquiry Integration",
      "Responsive Layouts (Bootstrap 5)",
      "Scroll-triggered Animations",
    ],
    stats: [
      { k: "Routed Pages", v: "4" },
      { k: "Components", v: "12" },
      { k: "Optimization", v: "WebP" },
    ],
  },
];

// ─── Projects Section ─────────────────────────────────────────────────────────
export function Projects() {
  return (
    <Section id="projects">
      <SectionHeader
        eyebrow="Portfolio"
        title="Featured Projects"
        description="A selection of production-grade applications I've designed and built."
      />

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
            className="group relative rounded-3xl overflow-hidden glass-strong hover-lift"
            style={{ perspective: "1000px" }}
          >
            <div className="absolute -inset-0.5 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 gradient-primary blur-md -z-10" />

            {/* Image area — carousel or single */}
            <ImageCarousel
              images={p.images}
              title={p.title}
              badge={p.badge}
              tags={p.tags}
            />

            <div className="p-6">
              <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                {p.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.modules.map((m) => (
                  <span key={m} className="px-2.5 py-1 rounded-md bg-accent text-primary text-[11px] font-medium">
                    {m}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-border pt-4">
                {p.stats.map((s) => (
                  <div key={s.k} className="text-center">
                    <div className="text-sm font-bold gradient-text">{s.v}</div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.k}</div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex gap-3">
                <a
                  href={p.liveUrl}
                  target={p.liveUrl !== "#" ? "_blank" : undefined}
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full gradient-primary text-primary-foreground text-sm font-semibold hover:scale-105 transition-transform"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                </a>
                <a
                  href={p.githubUrl}
                  onClick={(e) => {
                    if (p.title === "Office Management System") {
                      e.preventDefault();
                      toast.warning("Restricted Link", {
                        description: "This repository is private. Redirecting to contact section...",
                      });
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  target={p.githubUrl !== "#" ? "_blank" : undefined}
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border text-sm font-semibold hover:bg-accent transition"
                >
                  <Github className="h-3.5 w-3.5" /> GitHub
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
