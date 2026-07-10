import { motion } from "motion/react";
import { useState } from "react";
import { profile } from "@/lib/portfolio-data";

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="px-6 md:px-10 py-32 border-t border-foreground/15">
      <div className="mx-auto max-w-[1400px] grid grid-cols-12 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="col-span-12 md:col-span-7"
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">§ Contact</p>
          <h2 className="mt-6 font-display text-6xl md:text-8xl leading-[0.9]">
            Let's build<br /><em>something quiet.</em>
          </h2>
          <div className="mt-10 space-y-2 text-lg">
            <a href={`mailto:${profile.email}`} className="block hover:italic transition-all">
              {profile.email}
            </a>
            <p className="text-muted-foreground">{profile.phone}</p>
            <p className="text-muted-foreground">{profile.location}</p>
          </div>
          <ul className="mt-8 flex gap-6 text-[11px] uppercase tracking-[0.3em]">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-foreground/40 hover:after:bg-foreground"
                >
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="col-span-12 md:col-span-5 border border-foreground/30 p-6 md:p-8 space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Write a note</p>
          {["Name", "Email"].map((label) => (
            <label key={label} className="block">
              <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{label}</span>
              <input
                required
                type={label === "Email" ? "email" : "text"}
                className="mt-1 w-full bg-transparent border-b border-foreground/40 py-2 focus:border-foreground outline-none"
              />
            </label>
          ))}
          <label className="block">
            <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Message</span>
            <textarea
              required
              rows={4}
              className="mt-1 w-full bg-transparent border-b border-foreground/40 py-2 resize-none focus:border-foreground outline-none"
            />
          </label>
          <button
            type="submit"
            disabled={sent}
            className="w-full mt-2 border border-foreground py-3 text-[11px] uppercase tracking-[0.3em] hover:bg-foreground hover:text-background transition-colors disabled:opacity-60"
          >
            {sent ? "Thank you — I'll be in touch" : "Send message"}
          </button>
        </motion.form>

        <div className="col-span-12 mt-24 flex items-end justify-between border-t border-foreground/15 pt-6">
          <p className="font-display text-[clamp(3rem,10vw,9rem)] leading-none">{profile.name}</p>
          <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            © {new Date().getFullYear()} — All works in progress
          </p>
        </div>
      </div>
    </section>
  );
}