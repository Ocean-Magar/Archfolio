import { motion } from "motion/react";
import portrait from "@/assets/portrait.jpg";
import { profile } from "@/lib/portfolio-data";

const skillsMarquee = [...profile.skills, ...profile.skills];

export function Hero() {
  const letters = profile.name.split("");
  return (
    <section id="top" className="relative min-h-screen pt-28 pb-16 px-6 md:px-10 overflow-hidden">
      <div className="mx-auto max-w-[1400px] grid grid-cols-12 gap-6 items-end">
        <div className="col-span-12 md:col-span-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-8"
          >
            PORTFOLIO · 2021 – 2026 · {profile.location.toUpperCase()}
          </motion.p>
          <h1 className="font-display leading-[0.88] text-[clamp(3.5rem,11vw,10rem)]">
            {letters.map((ch, i) => (
              <motion.span
                key={i}
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.05 * i, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block whitespace-pre"
              >
                {ch === " " ? "\u00A0" : ch}
              </motion.span>
            ))}
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-8 flex items-center gap-4"
          >
            <span className="h-px w-16 bg-foreground" />
            <p className="italic font-display text-2xl md:text-3xl">{profile.role}</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 md:col-span-4 relative grain"
        >
          <img
            src={portrait}
            alt={profile.name}
            width={912}
            height={1200}
            className="w-full h-[380px] md:h-[520px] object-cover grayscale"
          />
          <div className="absolute -bottom-3 -left-3 bg-background border border-foreground/80 px-3 py-1 text-[10px] uppercase tracking-[0.25em]">
            fig. 01 — self
          </div>
        </motion.div>
      </div>

      {/* skills marquee */}
      <div className="mt-24 border-y border-foreground/20 py-4 overflow-hidden">
        <div className="flex marquee gap-12 whitespace-nowrap w-max text-[11px] uppercase tracking-[0.3em]">
          {skillsMarquee.map((s, i) => (
            <span key={i} className="flex items-center gap-12">
              {s}
              <span aria-hidden className="opacity-40">✦</span>
            </span>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 right-6 md:right-10 text-[10px] uppercase tracking-[0.3em] text-muted-foreground flex items-center gap-2"
      >
        Scroll <span className="h-px w-8 bg-foreground/60" />
      </motion.div>
    </section>
  );
}