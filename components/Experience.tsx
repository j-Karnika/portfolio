import { BriefcaseBusiness, MapPin } from "lucide-react";
import { experience } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function Experience() {
  return (
    <section id="experience" className="section-pad border-b border-ink/10 bg-paper paper-texture">
      <div className="site-shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow text-copper">04 / Professional experience</p>
              <h2 className="mt-4 font-display text-[clamp(2.7rem,5vw,5rem)] font-semibold leading-[0.94] tracking-editorial">
                Production work with visible consequences.
              </h2>

              <div className="mt-10 border border-ink bg-cream shadow-lift">
                <div className="border-b border-ink/12 p-6">
                  <div className="flex items-center gap-3 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink/48">
                    <BriefcaseBusiness size={15} />
                    Current role
                  </div>
                  <h3 className="mt-5 font-display text-3xl font-semibold tracking-editorial">{experience.role}</h3>
                  <p className="mt-2 text-xl text-moss">{experience.company}</p>
                </div>
                <div className="space-y-4 p-6 font-mono text-[0.68rem] uppercase leading-6 tracking-[0.14em] text-ink/56">
                  <p>{experience.period}</p>
                  <p className="flex items-center gap-2">
                    <MapPin size={14} /> {experience.location}
                  </p>
                </div>
              </div>

              <p className="mt-7 max-w-sm text-base leading-8 text-ink/62">{experience.summary}</p>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <Reveal delay={0.08}>
            <div className="grid border border-ink/12 bg-cream sm:grid-cols-2">
              {experience.impact.map((item, index) => (
                <div key={item.label} className={`p-6 ${index % 2 === 0 ? "sm:border-r" : ""} ${index < 2 ? "border-b" : ""} border-ink/10`}>
                  <p className="font-display text-4xl font-semibold tracking-editorial text-moss">{item.value}</p>
                  <p className="mt-3 font-mono text-[0.64rem] uppercase leading-5 tracking-[0.14em] text-ink/48">{item.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="relative mt-14">
            <div className="absolute bottom-4 left-[0.55rem] top-4 w-px bg-ink/16" aria-hidden="true" />
            <div className="space-y-8">
              {experience.bullets.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.045} y={22}>
                  <article className="relative grid gap-4 pl-10 sm:grid-cols-[11rem_1fr] sm:gap-8">
                    <span className="absolute left-0 top-1.5 h-4 w-4 border border-copper bg-paper" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-copper">{String(index + 1).padStart(2, "0")}</p>
                      <h3 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-editorial text-ink">{item.title}</h3>
                    </div>
                    <p className="border-b border-ink/10 pb-8 text-base leading-8 text-ink/66">{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
