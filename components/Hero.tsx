import { ArrowDownRight, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { proofPoints, socials } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

const marqueeItems = [
  "Backend services",
  "Caching strategy",
  "Indexing pipelines",
  "Search systems",
  "AI integrations",
  "Production reliability",
  "Performance testing",
];

export function Hero() {
  return (
    <section id="top" className="ruled-paper relative overflow-hidden pt-32 sm:pt-36">
      <div className="pointer-events-none absolute right-[-4rem] top-24 hidden font-display text-[19rem] font-semibold leading-none tracking-tightest text-ink/[0.035] lg:block">
        JK
      </div>

      <div className="site-shell relative pb-16 pt-10 sm:pb-20 lg:min-h-[calc(100vh-8rem)]">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink/58">
                <span>Portfolio / 2026</span>
                <span className="h-px w-10 bg-copper" />
                <span>Hyderabad, India</span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="max-w-[12ch] font-display text-[clamp(3.55rem,9vw,8rem)] font-semibold leading-[0.88] tracking-tightest text-ink">
                Building reliable systems.
                <span className="mt-3 block font-light italic text-moss">Solving real engineering problems.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-8 max-w-xl text-lg leading-8 text-ink/72 sm:text-xl sm:leading-9">
                I&apos;m Jayanth, a Backend &amp; Full-Stack Engineer based in Hyderabad, India. I build performant backend services, full-stack applications, and practical AI-powered developer tools.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="#work"
                  className="group inline-flex items-center justify-center gap-3 border border-ink bg-ink px-6 py-4 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-paper transition-colors hover:border-copper hover:bg-copper"
                >
                  Explore my work
                  <ArrowDownRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
                <a
                  href="#contact"
                  className="group inline-flex items-center justify-center gap-3 border border-ink/25 px-6 py-4 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink hover:bg-cream"
                >
                  Get in touch
                  <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-9 flex items-center gap-5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink/62">
                <a href={socials.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-copper">
                  <Github size={15} /> GitHub
                </a>
                <a href={socials.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-copper">
                  <Linkedin size={15} /> LinkedIn
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.18} y={36}>
              <aside className="relative border border-ink bg-soot text-paper shadow-frame">
                <div className="absolute left-0 top-0 h-full w-1 bg-copper" />
                <div className="border-b border-paper/12 px-6 py-5 sm:px-8">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-paper/55">
                      Field notes / Production
                    </p>
                    <span className="h-2 w-2 bg-clay" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-3xl tracking-editorial">Systems under observation</p>
                </div>

                <div className="px-6 py-7 sm:px-8">
                  <div className="relative border border-paper/14 p-5">
                    <div className="slow-spin absolute -right-5 -top-5 hidden h-16 w-16 place-items-center border border-dashed border-paper/22 sm:grid" aria-hidden="true">
                      <div className="h-8 w-8 border border-paper/22" />
                    </div>
                    <div className="space-y-4 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper/62">
                      {[
                        ["Client", "Next.js interface"],
                        ["API", "Express services"],
                        ["Cache", "Redis hot path"],
                        ["Store", "PostgreSQL truth"],
                      ].map(([label, value], index) => (
                        <div key={label} className="relative flex items-center gap-4">
                          {index < 3 ? <span className="absolute left-[0.31rem] top-6 h-5 w-px bg-copper/70" aria-hidden="true" /> : null}
                          <span className="h-2.5 w-2.5 border border-copper bg-soot" aria-hidden="true" />
                          <span className="w-14 text-paper/42">{label}</span>
                          <span className="h-px flex-1 bg-paper/12" aria-hidden="true" />
                          <span className="text-right text-paper/78">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 divide-y divide-paper/10 border-y border-paper/10">
                    {[
                      ["500K", "records supported in production indexing"],
                      ["99%", "cache hits measured during load testing"],
                      ["2,893", "verified click events recorded"],
                    ].map(([value, label]) => (
                      <div key={label} className="flex items-baseline justify-between gap-5 py-4">
                        <span className="font-display text-3xl font-semibold tracking-editorial text-clay">{value}</span>
                        <span className="max-w-[13rem] text-right text-sm leading-6 text-paper/58">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="border-y border-ink/10 bg-cream/55">
        <div className="site-shell grid grid-cols-2 divide-x divide-ink/10 md:grid-cols-4">
          {proofPoints.map((point) => (
            <div key={point.label} className="px-4 py-5 first:pl-0 sm:px-6">
              <p className="font-display text-2xl font-semibold tracking-editorial sm:text-3xl">{point.value}</p>
              <p className="mt-1 font-mono text-[0.62rem] uppercase leading-5 tracking-[0.14em] text-ink/52">{point.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-hidden border-b border-ink/10 py-3" aria-hidden="true">
        <div className="marquee-track flex w-max gap-8 whitespace-nowrap font-mono text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink/42">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-8">
              {item}
              <span className="h-1 w-1 bg-copper" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
