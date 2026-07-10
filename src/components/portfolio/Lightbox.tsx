import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import type { AlbumImage } from "@/lib/portfolio-data";

export function Lightbox({
  images,
  index,
  onClose,
  onIndex,
}: {
  images: AlbumImage[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  useEffect(() => {
    if (index === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % images.length);
      if (e.key === "ArrowLeft") onIndex((index - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [index, images.length, onClose, onIndex]);

  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-lg flex items-center justify-center p-4 md:p-10"
          onClick={onClose}
        >
          <button
            className="absolute top-6 right-6 text-[11px] uppercase tracking-[0.3em] hover:opacity-60"
            onClick={onClose}
          >
            Close ✕
          </button>
          <button
            className="absolute left-4 md:left-10 text-2xl hover:opacity-60"
            onClick={(e) => {
              e.stopPropagation();
              onIndex((index - 1 + images.length) % images.length);
            }}
            aria-label="Previous"
          >
            ←
          </button>
          <button
            className="absolute right-4 md:right-10 text-2xl hover:opacity-60"
            onClick={(e) => {
              e.stopPropagation();
              onIndex((index + 1) % images.length);
            }}
            aria-label="Next"
          >
            →
          </button>
          <motion.img
            key={index}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            src={images[index].src}
            alt={images[index].alt}
            className="max-h-[85vh] max-w-full object-contain grain"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")} — {images[index].alt}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}