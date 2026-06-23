import { motion } from "framer-motion";
import { Briefcase, BookOpen } from "lucide-react";
import { Section, SectionHeader } from "./Section";

const timeline = [
  {
    icon: Briefcase,
    role: "Full Stack Developer",
    company: "Hrify Digital",
    period: "June 2025 – June 2026",
    items: [
      "Responsive UI building in React & frontend performance optimization",
      "MERN stack application architecture and deployment",
      "RESTful API development using Node.js & Express.js",
      "MongoDB database design, optimization, and CRUD operations",
      "Authentication and secure routing with JWT and Firebase",
      
    ],
  },
  {
    icon: BookOpen,
    role: "Digital Publishing Specialist",
    company: "Jyotsna and Kevin Technologies",
    period: "Jun 2024 – May 2025",
    items: [
      "EPUB2 & EPUB3 Development",
      "Accessibility Standards",
      "Typesetting",
      "Adobe InDesign",
      "HTML/CSS Editing",
    ],
  },
];

export function Experience() {
  return (
    <Section id="experience" className="bg-gradient-to-b from-accent/30 to-background">
      <SectionHeader
        eyebrow="Journey"
        title="Professional Experience"
        description="A timeline of roles and responsibilities."
      />

      <div className="relative max-w-4xl mx-auto">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 gradient-primary opacity-30 md:-translate-x-1/2" />

        <div className="space-y-12">
          {timeline.map((t, i) => (
            <motion.div
              key={t.role}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className={`relative md:grid md:grid-cols-2 md:gap-10 ${i % 2 === 0 ? "" : "md:[&>*:first-child]:col-start-2"}`}
            >
              <div
                className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-10" : "md:pl-10"}`}
              >
                <div className="absolute left-0 md:left-1/2 top-2 -translate-x-1/2 grid h-9 w-9 place-items-center rounded-full gradient-primary text-primary-foreground shadow-glow">
                  <t.icon className="h-4 w-4" />
                </div>
                <div className="glass-strong rounded-2xl p-6 hover-lift">
                  <div className="text-xs font-semibold text-primary uppercase tracking-wider">
                    {t.period}
                  </div>
                  <h3 className="mt-1 text-xl font-bold">{t.role}</h3>
                  <div className="text-sm text-muted-foreground">{t.company}</div>
                  <ul className={`mt-4 space-y-1.5 text-sm ${i % 2 === 0 ? "md:text-right" : ""}`}>
                    {t.items.map((it) => (
                      <li key={it} className="flex items-center gap-2 md:justify-start">
                        {i % 2 === 0 ? (
                          <>
                            <span className="md:order-2 h-1.5 w-1.5 rounded-full bg-primary" />
                            <span className="md:order-1 md:ml-auto">{it}</span>
                          </>
                        ) : (
                          <>
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            <span>{it}</span>
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
