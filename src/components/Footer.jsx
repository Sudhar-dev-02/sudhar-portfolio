import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-12 overflow-hidden dark:bg-background">
      <div className="absolute inset-0 gradient-primary -z-10 dark:hidden" />
      
      {/* Dark mode gradient top border */}
      <div className="hidden dark:block absolute top-0 inset-x-0 h-[1px] gradient-primary opacity-50" />

      <div
        className="absolute inset-0 -z-10 opacity-30 dark:hidden"
        style={{ background: "radial-gradient(circle at 20% 0%, white 0%, transparent 40%)" }}
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-14 text-primary-foreground dark:text-foreground">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div>
            <div className="flex items-center gap-2 font-display font-bold text-2xl">
              Sudharsan P
            </div>
            <p className="mt-3 text-sm opacity-90 max-w-xs dark:text-muted-foreground">
              Full Stack Developer building scalable, modern web applications.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-90 dark:text-muted-foreground">
              {["About", "Skills", "Experience", "Projects", "Contact"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="hover:underline dark:hover:text-primary transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Connect</h4>
            <div className="flex gap-3">
              {[
                { icon: Github, href: "https://github.com/Sudhar-dev-02" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/sudharsan-panneerselvam/" },
                { icon: Mail, href: "mailto:sudharsanp300@gmail.com" },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/15 dark:bg-card backdrop-blur hover:bg-white hover:text-primary dark:hover:bg-primary dark:hover:text-primary-foreground transition-colors"
                >
                  <s.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mt-10 pt-6 border-t border-white/20 dark:border-border text-sm flex flex-col sm:flex-row justify-between gap-2 opacity-90 dark:text-muted-foreground">
          <p>© {new Date().getFullYear()} Sudharsan P. All rights reserved.</p>
          <p>Crafted with React, Tailwind & Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
