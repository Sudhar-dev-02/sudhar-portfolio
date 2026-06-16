import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FolderCheck, Cpu, Users, Award } from "lucide-react";
import { Section, SectionHeader } from "./Section";

const stats = [
  { icon: FolderCheck, label: "Projects Completed", value: 12, suffix: "+" },
  { icon: Cpu, label: "Technologies Worked", value: 15, suffix: "+" },
  { icon: Users, label: "Happy Clients", value: 10, suffix: "+" },
  { icon: Award, label: "Years Experience", value: 1, suffix: "+" },
];

function Counter({ to, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const dur = 1600;
    const start = performance.now();
    let raf = 0;
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1);
      setN(Math.floor(p * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeader eyebrow="Numbers" title="Achievements & Impact" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative rounded-2xl p-6 glass-strong text-center hover-lift overflow-hidden"
          >
            <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full gradient-primary opacity-10 blur-2xl" />
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl gradient-primary text-primary-foreground shadow-glow mb-3">
              <s.icon className="h-6 w-6" />
            </div>
            <div className="text-4xl font-bold gradient-text">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-1 text-sm text-muted-foreground font-medium">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
