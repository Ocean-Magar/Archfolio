import { createFileRoute } from "@tanstack/react-router";
import { SmoothScroll } from "@/components/portfolio/SmoothScroll";
import { SiteNav } from "@/components/portfolio/SiteNav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Projects } from "@/components/portfolio/Projects";
import { Album } from "@/components/portfolio/Album";
import { Contact } from "@/components/portfolio/Contact";
import { profile, interiors, exteriors } from "@/lib/portfolio-data";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <>
      <SmoothScroll />
      <SiteNav name={profile.name} />
      <main className="min-h-screen bg-background text-foreground">
        <Hero />
        <About />
        <Projects />
        <Album
          id="interiors"
          eyebrow="§ Album I"
          title="Interiors"
          caption="Renders and photographs from inside the projects — a study in light, material and the space between walls."
          images={interiors}
        />
        <Album
          id="exteriors"
          eyebrow="§ Album II"
          title="Exteriors"
          caption="Facades, courtyards and hillside compositions — how the buildings meet their ground and their sky."
          images={exteriors}
        />
        <Contact />
      </main>
    </>
  );
}
