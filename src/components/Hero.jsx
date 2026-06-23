import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, FolderGit2, Mail, Github, Linkedin, ArrowDown } from "lucide-react";

import resume from "@/assets/Sudharsan_resume.pdf";

const ROLES = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "Workforce Management Developer",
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

const stats = [
  { value: "1+", label: "Years Experience" },
  { value: "10+", label: "Projects Delivered" },
  { value: "5+", label: "Technologies" },
];

export function Hero() {
  const typed = useTypewriter();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY * 0.3);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Floating gradient blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -top-40 -left-32 h-[600px] w-[600px] rounded-full opacity-30 blur-3xl animate-blob"
          style={{
            background: "radial-gradient(circle, var(--primary), transparent 70%)",
            transform: `translateY(${offset}px)`,
          }}
        />
        <div
          className="absolute top-20 -right-32 h-[500px] w-[500px] rounded-full opacity-25 blur-3xl animate-blob"
          style={{
            background: "radial-gradient(circle, var(--primary-glow), transparent 70%)",
            animationDelay: "2s",
          }}
        />
        <div
          className="absolute bottom-10 left-1/3 h-[400px] w-[400px] rounded-full opacity-20 blur-3xl animate-blob"
          style={{
            background: "radial-gradient(circle, oklch(0.85 0.12 240), transparent 70%)",
            animationDelay: "4s",
          }}
        />
      </div>

      {/* Main content — vertically centred */}
      <div className="mx-auto max-w-4xl w-full px-6 lg:px-10 flex flex-col items-center text-center py-32">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm font-medium text-primary border border-primary/20">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Open to new opportunities
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="mt-8 text-5xl sm:text-6xl lg:text-[5.25rem] font-bold leading-[1.06] tracking-tight"
        >
          Hi, I'm{" "}
          <span className="gradient-text">Sudharsan</span>
        </motion.h1>

        {/* Typewriter role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-5 h-12 text-2xl sm:text-3xl font-semibold text-foreground/70"
        >
          <span>{typed}</span>
          <span className="inline-block w-0.5 h-7 bg-primary ml-1 align-middle animate-blink" />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-7 max-w-6x2 text-lg sm:text-xl text-muted-foreground leading-relaxed"
        >
          I build fast, scalable web applications using the <span className="text-foreground font-medium">MERN stack</span> — turning complex requirements into clean, intuitive products. From workforce management platforms to smart billing systems, I care about every detail.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full gradient-primary text-primary-foreground font-semibold shadow-glow hover:scale-105 transition-transform text-base"
          >
            <FolderGit2 className="h-4 w-4" /> View My Work
          </a>
          <a
            href={resume}
            download="Sudharsan_resume.pdf"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass-strong font-semibold hover:bg-accent transition text-base"
          >
            <Download className="h-4 w-4" /> Download Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-primary/30 font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition text-base"
          >
            <Mail className="h-4 w-4" /> Contact Me
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="mt-8 flex items-center gap-2 text-muted-foreground"
        >
          <a
            href="https://github.com/Sudhar-dev-02"
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-full hover:text-primary hover:bg-accent transition"
            aria-label="GitHub"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/sudharsan-panneerselvam/"
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-full hover:text-primary hover:bg-accent transition"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="mailto:sudharsanp300@gmail.com"
            className="p-2.5 rounded-full hover:text-primary hover:bg-accent transition"
            aria-label="Email"
          >
            <Mail className="h-5 w-5" />
          </a>
        </motion.div>

        {/* Stats row */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-16 grid grid-cols-3 gap-6 w-full max-w-lg"
        >
          {stats.map(({ value, label }) => (
            <div key={label} className="glass rounded-2xl px-4 py-5 flex flex-col items-center border border-primary/10">
              <span className="text-3xl font-bold gradient-text">{value}</span>
              <span className="mt-1 text-xs text-muted-foreground font-medium text-center">{label}</span>
            </div>
          ))}
        </motion.div> */}
      </div>

      {/* Scroll-down cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </motion.div>
    </section>
  );
}
