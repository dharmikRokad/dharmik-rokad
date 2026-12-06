import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Seam } from "@/components/ui/Seam";

export default function HomePage() {
  return (
    <main>
      <section
        id="hero"
        data-stitch="hero"
        className="woven-section pt-32 md:pt-40"
      >
        <div className="woven-container">
          <Chip>Phase 1 · Foundation Ready</Chip>
          <h1 className="text-display mt-6 max-w-4xl text-ink">
            Dharmik Rokad
          </h1>
          <p className="mt-6 max-w-xl text-ink-soft">
            Foundation tokens, self-hosted fonts, ThreadRail, NeedleCursor, Loader,
            Navbar, and HotReload (press R on desktop) are wired.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#work">See my work</Button>
          </div>
        </div>
      </section>
      <Seam />
    </main>
  );
}
