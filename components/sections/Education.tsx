import { EDUCATION_SECTION } from "@/content/experience";
import { Reveal } from "@/components/motion/Reveal";

export function Education() {
  return (
    <section
      id="education"
      data-stitch="education"
      className="woven-section border-t border-dashed border-ink/35"
    >
      <div className="woven-container">
        <Reveal>
          <p className="font-label text-ink-soft">
            {EDUCATION_SECTION.eyebrow}
          </p>
          <h2 className="text-h2 mt-3 max-w-2xl text-ink">
            {EDUCATION_SECTION.heading}
          </h2>
        </Reveal>

        <Reveal
          stagger
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {EDUCATION_SECTION.items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between border border-ink bg-surface p-6"
            >
              <div>
                <span className="font-label text-ink-soft">{item.period}</span>
                <h3 className="font-display mt-3 text-2xl text-ink">
                  {item.title}
                </h3>
                <p className="mt-1 font-label text-ink-soft">
                  {item.institution}
                </p>
              </div>
              <p className="mt-5 border-t border-dashed border-ink/30 pt-4 text-sm text-ink-soft">
                {item.detail}
              </p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
