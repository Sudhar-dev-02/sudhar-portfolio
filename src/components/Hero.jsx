import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, FolderGit2, Mail, Github, Linkedin } from "lucide-react";
import profile from "@/assets/profile.jpg";

const ROLES = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "Workforce Management Solution Developer",
];

function useTypewriter() {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = ROLES[i % ROLES.length];
    const speed = del ? 40 : 80;
    const t = setTimeout(() => {
      const next = del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1);
      setText(next);
      if (!del && next === word) setTimeout(() => setDel(true), 1500);
      else if (del && next === "") {
        setDel(false);
        setI((p) => p + 1);
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, del, i]);

  return text;
}

export function Hero() {
  const typed = useTypewriter();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY * 0.3);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="home" className="relative min-h-screen pt-52 pb-16 overflow-hidden">
      {/* Floating gradient blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -top-40 -left-32 h-[500px] w-[500px] rounded-full opacity-30 blur-3xl animate-blob"
          style={{
            background: "radial-gradient(circle, var(--primary), transparent 70%)",
            transform: `translateY(${offset}px)`,
          }}
        />

        <div
          className="absolute top-20 -right-32 h-[420px] w-[420px] rounded-full opacity-25 blur-3xl animate-blob"
          style={{
            background: "radial-gradient(circle, var(--primary-glow), transparent 70%)",
            animationDelay: "2s",
          }}
        />

        <div
          className="absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full opacity-20 blur-3xl animate-blob"
          style={{
            background: "radial-gradient(circle, oklch(0.85 0.12 240), transparent 70%)",
            animationDelay: "4s",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm font-medium text-primary border border-primary/20">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Available for new opportunities
          </span>

          <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05]">
            Hi, I'm <span className="gradient-text">Sudharsan</span>
          </h1>

          <div className="mt-5 h-16 sm:h-12 text-2xl sm:text-3xl font-semibold text-foreground/80">
            <span>{typed}</span>
            <span className="inline-block w-0.5 h-7 bg-primary ml-1 align-middle animate-blink" />
          </div>

          <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
            I craft scalable, performant web applications with the MERN stack — from workforce
            management platforms to smart billing systems.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-primary text-primary-foreground font-semibold shadow-glow hover:scale-105 transition-transform"
            >
              <FolderGit2 className="h-4 w-4" /> View Projects
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-strong font-semibold hover:bg-accent transition"
            >
              <Download className="h-4 w-4" /> Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary/30 font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition"
            >
              <Mail className="h-4 w-4" /> Contact Me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3 text-muted-foreground">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full hover:text-primary hover:bg-accent transition"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full hover:text-primary hover:bg-accent transition"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:sudharsan@example.com"
              className="p-2 rounded-full hover:text-primary hover:bg-accent transition"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative justify-self-center"
        >
          <div className="absolute -inset-6 rounded-[2rem] gradient-primary opacity-30 blur-2xl animate-float" />
          <div className="relative rounded-[2rem] p-1.5 gradient-primary shadow-glow animate-float">
            <img
              src={profile}
              alt="Sudharsan P, Full Stack Developer"
              width={420}
              height={420}
              className="rounded-[1.75rem] w-[280px] sm:w-[360px] lg:w-[420px] aspect-square object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 glass-strong rounded-2xl px-4 py-3 shadow-card">
            <div className="text-xs text-muted-foreground">Experience</div>
            <div className="font-bold text-lg gradient-text">1+ Years</div>
          </div>
          <div className="absolute -top-4 -right-4 glass-strong rounded-2xl px-4 py-3 shadow-card">
            <div className="text-xs text-muted-foreground">Stack</div>
            <div className="font-bold text-lg gradient-text">MERN</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
