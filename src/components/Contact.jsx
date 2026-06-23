import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { Section, SectionHeader } from "./Section";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!form.name.trim()) return toast.error("Name required");
    if (!form.email.trim()) return toast.error("Email required");
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return toast.error("Invalid email");
    if (!form.message.trim()) return toast.error("Message required");

    const whatsappNum = "916379934922";
    const textMessage = `Hi Sudharsan,\n\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}\nMessage: ${form.message.trim()}`;
    const encodedText = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/${whatsappNum}?text=${encodedText}`;
    
    window.open(whatsappUrl, "_blank");
    toast.success("Redirecting to WhatsApp...");
    setForm({ name: "", email: "", message: "" });
  };

  const socials = [
    { icon: Github, label: "GitHub", href: "https://github.com/Sudhar-dev-02" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/sudharsan-panneerselvam/" },
    { icon: Mail, label: "Email", href: "mailto:sudharsanp300@gmail.com" },
    { icon: Phone, label: "Phone", href: "tel:+916379934922" },
  ];

  return (
    <Section id="contact" className="bg-gradient-to-b from-background to-accent/40">
      <SectionHeader
        eyebrow="Contact"
        title="Let's build something together"
        description="Have a project in mind? Drop me a message."
      />

      <div className="grid lg:grid-cols-[1fr_1.3fr] gap-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl p-8 glass-strong"
        >
          <h3 className="text-2xl font-bold">Get in touch</h3>
          <p className="mt-2 text-muted-foreground">
            Open to freelance, full-time roles, and interesting collaborations.
          </p>

          <div className="mt-8 space-y-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 p-4 rounded-2xl border border-border hover:border-primary/40 hover:bg-accent transition"
              >
                <div className="grid h-10 w-10 place-items-center rounded-xl gradient-primary text-primary-foreground shadow-glow group-hover:scale-110 transition-transform">
                  <s.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    {s.label}
                  </div>
                  <div className="font-semibold group-hover:text-primary transition-colors">
                    Connect with me
                  </div>
                </div>
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl p-8 glass-strong space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <Field
              label="Name"
              placeholder="HR's Sweet Name"
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
            />
            <Field
              label="Email"
              placeholder="Enter your email"
              type="email"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
            />
          </div>
          <div>
            <label className="text-sm font-medium">Message</label>
            <textarea
              rows={6}
              placeholder="Turning challenges into opportunities and ideas into impactful solutions."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              maxLength={1000}
              className="mt-1.5 w-full rounded-xl bg-background/60 border border-border px-4 py-3 outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition resize-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-primary text-primary-foreground font-semibold shadow-glow hover:scale-105 transition-transform"
          >
            <Send className="h-4 w-4" /> Send Message
          </button>
        </motion.form>
      </div>
    </Section>
  );
}

function Field({ label, placeholder, value, onChange, type = "text" }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        maxLength={255}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-xl bg-background/60 border border-border px-4 py-3 outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition"
      />
    </div>
  );
}
