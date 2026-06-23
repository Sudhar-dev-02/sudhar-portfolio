import { motion } from "framer-motion";
import { Section, SectionHeader } from "./Section";

const groups = [
  {
    title: "Frontend",
    color: "from-blue-500 to-cyan-500",
    skills: ["HTML5", "CSS3", "Bootstrap", "React.js"],
  },
  { title: "Backend", color: "from-indigo-500 to-blue-600", skills: ["Node.js", "Express.js"] },
  { title: "Database", color: "from-sky-500 to-blue-500", skills: ["MongoDB", "Firebase"] },
  {
    title: "Tools",
    color: "from-blue-600 to-violet-500",
    skills: ["Git", "GitHub", "Adobe InDesign", "WordPress"],
  },
];

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeader
        eyebrow="Tech Stack"
        title="Technical Skills"
        description="Tools and technologies I use to ship modern web products."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {groups.map((g, gi) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: gi * 0.1 }}
            className="rounded-2xl p-6 glass-strong hover-lift"
          >
            <div
              className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-primary-foreground bg-gradient-to-r ${g.color} mb-5`}
            >
              {g.title}
            </div>
            <ul className="space-y-3">
              {g.skills.map((s) => (
                <li key={s} className="group">
                  <div className="flex items-center justify-between text-sm font-medium">
                    <span>{s}</span>
                    {/* <span className="text-muted-foreground text-xs">Pro</span> */}
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-accent overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${80 + Math.random() * 18}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      className="h-full gradient-primary"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
