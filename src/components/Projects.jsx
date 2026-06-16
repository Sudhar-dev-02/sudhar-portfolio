import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Section, SectionHeader } from "./Section";
import workforce from "@/assets/project-workforce.jpg";
import billing from "@/assets/project-billing.jpg";
import booking from "@/assets/project-booking.jpg";
import hotel from "@/assets/project-hotel.jpg";

const projects = [
  {
    image: workforce,
    title: "Employee & Work Management System",
    description: "A complete workforce management solution for companies.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Firebase"],
    modules: [
      "Employee Management",
      "Attendance Tracking",
      "GPS Attendance",
      "QR Attendance",
      "Leave Management",
      "Payroll",
      "Task Management",
      "Role Based Access",
      "Performance Tracking",
    ],
    stats: [
      { k: "Modules", v: "9+" },
      { k: "Users", v: "Realtime" },
      { k: "Type", v: "SaaS" },
    ],
  },
  {
    image: billing,
    title: "Smart Billing Management System",
    description: "Advanced billing and invoice management platform.",
    tags: ["React", "Node.js", "MongoDB"],
    modules: [
      "Invoice Generation",
      "Customer Management",
      "GST Calculation",
      "Sales Reports",
      "Expense Tracking",
      "Inventory",
      "PDF Export",
      "Analytics Dashboard",
    ],
    stats: [
      { k: "Modules", v: "8" },
      { k: "Tax", v: "GST" },
      { k: "Export", v: "PDF" },
    ],
  },
  {
    image: booking,
    title: "Hotel Booking Engine",
    description: "Online booking platform with real-time availability and authentication.",
    tags: ["React", "Node.js", "MongoDB"],
    modules: [
      "Online Booking",
      "Availability Management",
      "User Authentication",
      "Real-time Updates",
      "Mobile Responsive UI",
    ],
    stats: [
      { k: "Type", v: "Booking" },
      { k: "Auth", v: "JWT" },
      { k: "UI", v: "Responsive" },
    ],
  },
  {
    image: hotel,
    title: "Hotel Website",
    description: "Modern hotel marketing site with dynamic rooms and booking requests.",
    tags: ["React", "Node.js", "MongoDB"],
    modules: [
      "Dynamic Rooms",
      "Booking Requests",
      "Contact Forms",
      "Modern UI Design",
      "Responsive Layout",
    ],
    stats: [
      { k: "Pages", v: "Dynamic" },
      { k: "Forms", v: "Live" },
      { k: "Design", v: "Modern" },
    ],
  },
];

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

            <div className="relative overflow-hidden aspect-[16/10]">
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                width={1280}
                height={800}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent opacity-80" />
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                {p.tags.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-full text-[11px] font-semibold glass text-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                {p.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.modules.map((m) => (
                  <span
                    key={m}
                    className="px-2.5 py-1 rounded-md bg-accent text-primary text-[11px] font-medium"
                  >
                    {m}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-border pt-4">
                {p.stats.map((s) => (
                  <div key={s.k} className="text-center">
                    <div className="text-sm font-bold gradient-text">{s.v}</div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      {s.k}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex gap-3">
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full gradient-primary text-primary-foreground text-sm font-semibold hover:scale-105 transition-transform"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                </a>
                <a
                  href="#"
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
