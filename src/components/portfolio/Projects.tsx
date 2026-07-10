import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { projects, type Project } from "@/lib/portfolio-data";

function ProjectRow({ project, i }: { project: Project; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const reverse = i % 2 === 1;

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-12 gap-4 md:gap-6 py-16 md:py-24 border-t border-foreground/15"
    >
      <div className={`col-span-12 md:col-span-5 ${reverse ? "md:order-2" : ""} flex flex-col justify-between`}>
        <div className="flex items-baseline gap-4">
          <span className="font-display text-6xl md:text-7xl">{project.index}</span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Project {project.index} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>
        <div className="mt-8 md:mt-16">
          <h3 className="font-display text-4xl md:text-5xl leading-[1] italic">{project.title}</h3>
          <dl className="mt-8 grid grid-cols-2 gap-y-3 gap-x-6 text-xs">
            {[
              ["Year", project.year],
              ["Type", project.type],
              ["Location", project.location],
              ["Area", project.area],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{k}</dt>
                <dd className="mt-1">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-md text-[15px] leading-relaxed text-foreground/80">{project.description}</p>
        </div>
      </div>

      <div className={`col-span-12 md:col-span-7 grid grid-cols-5 gap-3 md:gap-4 ${reverse ? "md:order-1" : ""}`}>
        <motion.div style={{ y: y1 }} className="col-span-3 overflow-hidden grain">
          <img
            src={project.images[0]}
            alt={project.title}
            loading="lazy"
            className="w-full h-[280px] md:h-[520px] object-cover transition-transform duration-[1200ms] hover:scale-[1.04]"
          />
        </motion.div>
        <motion.div style={{ y: y2 }} className="col-span-2 overflow-hidden grain mt-12 md:mt-24">
          <img
            src={project.images[1]}
            alt={project.title}
            loading="lazy"
            className="w-full h-[220px] md:h-[400px] object-cover transition-transform duration-[1200ms] hover:scale-[1.04]"
          />
        </motion.div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="work" className="px-6 md:px-10 pt-32 pb-16">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">§ Selected Work</p>
            <h2 className="mt-4 font-display text-5xl md:text-7xl leading-[0.95]">
              Projects, <em>2021—2025</em>
            </h2>
          </div>
          <p className="hidden md:block text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Three studies
          </p>
        </div>
        {projects.map((p, i) => (
          <ProjectRow key={p.index} project={p} i={i} />
        ))}
      </div>
    </section>
  );
}