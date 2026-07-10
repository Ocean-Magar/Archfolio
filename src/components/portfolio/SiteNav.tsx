import { motion } from "motion/react";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Interiors", href: "#interiors" },
  { label: "Exteriors", href: "#exteriors" },
  { label: "Contact", href: "#contact" },
];

export function SiteNav({ name }: { name: string }) {
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-background/60 border-b border-border/60"
    >
      <nav className="mx-auto max-w-[1400px] px-6 md:px-10 h-16 flex items-center justify-between">
        <a href="#top" className="font-display text-xl tracking-tight">
          {name.split(" ")[0]}
          <span className="text-muted-foreground">.</span>
        </a>
        <ul className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.22em]">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative py-1 text-foreground/70 hover:text-foreground transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-foreground hover:after:w-full after:transition-all after:duration-500"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="text-[11px] uppercase tracking-[0.22em] border border-foreground/80 px-4 py-2 hover:bg-foreground hover:text-background transition-colors"
        >
          Say hello
        </a>
      </nav>
    </motion.header>
  );
}