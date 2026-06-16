import { motion } from "framer-motion";
import { Briefcase, Code2, BookOpen, Rocket } from "lucide-react";
import { Section, SectionHeader } from "./Section";

const items = [
  {
    icon: Briefcase,
    title: "1+ Years Experience",
    text: "Building real-world products end-to-end.",
  },
  { icon: Code2, title: "MERN Stack Developer", text: "React, Node.js, Express, MongoDB." },
  {
    icon: BookOpen,
    title: "Digital Publishing",
    text: "EPUB2/3, accessibility & typesetting expert.",
  },
  { icon: Rocket, title: "Scalable Apps", text: "Passionate about performant, scalable systems." },
];

export function About() {
  return (
    <Section id="about" className="bg-gradient-to-b from-background to-accent/30">
      <SectionHeader
        eyebrow="About Me"
        title="Crafting digital products with purpose"
        description="A passionate developer turning ideas into delightful, scalable software."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group relative rounded-2xl p-6 glass-strong hover-lift cursor-default"
          >
            <div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition gradient-primary -z-10 blur-xl"
              style={{ opacity: 0 }}
            />
            <div className="grid h-12 w-12 place-items-center rounded-xl gradient-primary text-primary-foreground shadow-glow mb-4 group-hover:scale-110 transition-transform">
              <it.icon className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-lg">{it.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{it.text}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
