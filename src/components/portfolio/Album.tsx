import { motion } from "motion/react";
import { useState } from "react";
import type { AlbumImage } from "@/lib/portfolio-data";
import { Lightbox } from "./Lightbox";

export function Album({
  id,
  eyebrow,
  title,
  caption,
  images,
}: {
  id: string;
  eyebrow: string;
  title: string;
  caption: string;
  images: AlbumImage[];
}) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id={id} className="px-6 md:px-10 py-32 border-t border-foreground/15">
      <div className="mx-auto max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">{eyebrow}</p>
            <h2 className="mt-4 font-display text-5xl md:text-7xl leading-[0.95]">
              <em>{title}</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">{caption}</p>
        </motion.div>

        <div className="columns-2 md:columns-3 gap-3 md:gap-4 [column-fill:_balance]">
          {images.map((img, i) => (
            <motion.button
              key={img.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: (i % 6) * 0.06 }}
              onClick={() => setOpen(i)}
              className="mb-3 md:mb-4 block w-full break-inside-avoid overflow-hidden grain group cursor-zoom-in"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-[900ms] group-hover:scale-[1.05]"
              />
              <span className="sr-only">{img.alt}</span>
            </motion.button>
          ))}
        </div>
      </div>

      <Lightbox images={images} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  );
}