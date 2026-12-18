import { Reveal } from "@/components/Reveal";

const interests = [
  "Building backend systems that are straightforward to operate",
  "Understanding how applications behave after they reach production",
  "Improving performance with measurement, caching, and data access design",
  "Working close to PostgreSQL, Redis, indexing, and search infrastructure",
  "Exploring AI integrations that solve concrete developer workflow problems",
  "Learning system design through practical, scalable architecture decisions",
];

export function About() {
  return (
    <section id="about" className="section-pad border-b border-ink/10 bg-paper paper-texture">
      <div className="site-shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow text-copper">01 / About</p>
              <h2 className="mt-4 font-display text-[clamp(2.6rem,5vw,4.8rem)] font-semibold leading-[0.95] tracking-editorial">
                Behind the application layer.
              </h2>
              <div className="mt-8 hidden h-px w-24 bg-copper lg:block" />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <Reveal delay={0.08}>
            <div className="grid gap-8 border-l border-ink/15 pl-6 sm:pl-10 lg:grid-cols-[1fr_15rem]">
              <div>
                <p className="text-xl leading-9 text-ink/78 sm:text-2xl sm:leading-10">
                  I&apos;m a software engineer focused on backend services, REST APIs, and full-stack applications. The part of engineering I enjoy most is the layer users never see: data pipelines, authorization boundaries, cache behavior, deployment workflows, and the small design decisions that determine whether a system stays reliable under real usage.
                </p>
                <p className="mt-6 max-w-2xl text-base leading-8 text-ink/64">
                  At work, that has meant building enterprise indexing pipelines, implementing document-level authorization, and contributing to production search applications. Outside work, I use focused projects to test ideas around backend architecture, performance optimization, DevOps, and AI integrations.
                </p>
              </div>
              <aside className="border border-ink/15 bg-cream p-5">
                <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.17em] text-ink/48">Current focus</p>
                <p className="mt-4 font-display text-2xl leading-tight tracking-editorial">Backend engineering, distributed systems, and useful applications.</p>
              </aside>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <blockquote className="my-12 max-w-3xl border-y border-ink/12 py-8 font-display text-3xl font-medium leading-tight tracking-editorial text-moss sm:text-4xl">
              “I care about what happens after code ships — how it is measured, cached, secured, deployed, and debugged.”
            </blockquote>
          </Reveal>

          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {interests.map((interest, index) => (
              <Reveal key={interest} delay={0.04 * index} y={16}>
                <div className="grid grid-cols-[3rem_1fr] items-center gap-4 py-5 transition-colors hover:bg-cream/70 sm:grid-cols-[4rem_1fr] sm:px-4">
                  <span className="font-mono text-xs font-semibold text-copper">{String(index + 1).padStart(2, "0")}</span>
                  <p className="text-base leading-7 text-ink/72 sm:text-lg">{interest}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
