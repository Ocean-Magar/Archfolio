import { motion } from "motion/react";
import { profile } from "@/lib/portfolio-data";

export function About() {
  return (
    <section id="about" className="px-6 md:px-10 py-32 border-t border-foreground/15">
      <div className="mx-auto max-w-[1400px] grid grid-cols-12 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="col-span-12 md:col-span-4"
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">§ About</p>
          <h2 className="mt-6 font-display text-5xl md:text-6xl leading-[0.95]">
            Drawing quiet<br />architecture,<br /><em>slowly.</em>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="col-span-12 md:col-span-5 md:col-start-6"
        >
          <p className="text-xl md:text-2xl leading-relaxed font-light">{profile.summary}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="col-span-12 md:col-span-3 md:col-start-11 space-y-8 mt-8 md:mt-0"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">Education</p>
            {profile.education.map((e) => (
              <div key={e.school} className="text-sm">
                <p className="font-display italic text-lg">{e.degree}</p>
                <p className="text-muted-foreground">{e.school}</p>
                <p className="text-muted-foreground">{e.year}</p>
              </div>
            ))}
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">Toolset</p>
            <ul className="flex flex-wrap gap-2 text-xs">
              {profile.skills.map((s) => (
                <li key={s} className="border border-foreground/40 px-2 py-1">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}