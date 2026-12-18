import Image from "next/image";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { McpDiagram } from "@/components/McpDiagram";
import { MetricCounter } from "@/components/MetricCounter";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { mcpProject, urlProject } from "@/lib/data";

function StackList({ items, dark = true }: { items: string[]; dark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className={`border px-3 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.12em] ${
            dark ? "border-paper/16 text-paper/68" : "border-ink/16 text-ink/66"
          }`}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function LatencyComparison() {
  return (
    <div className="border border-paper/14 bg-paper/[0.035] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4 border-b border-paper/12 pb-4">
        <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.17em] text-clay">k6 latency comparison</p>
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.13em] text-paper/42">20 VUs × 3 runs</p>
      </div>
      <div className="mt-5 space-y-6">
        {urlProject.latency.map((row) => {
          const beforeWidth = (row.before / 1.6) * 100;
          const afterWidth = (row.after / 1.6) * 100;
          return (
            <div key={row.label}>
              <div className="mb-3 flex items-baseline justify-between gap-4">
                <p className="font-medium text-paper/82">{row.label}</p>
                <p className="font-mono text-xs text-paper/48">
                  {row.before.toFixed(2)}{row.unit} → {row.after.toFixed(2)}{row.unit}
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-12 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-paper/40">before</span>
                  <div className="h-2 flex-1 bg-paper/8">
                    <div className="h-full bg-sand/70" style={{ width: `${beforeWidth}%` }} />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-12 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-clay">after</span>
                  <div className="h-2 flex-1 bg-paper/8">
                    <div className="h-full bg-copper" style={{ width: `${afterWidth}%` }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BrowserShot() {
  return (
    <div className="relative">
      <div className="absolute -left-4 -top-4 h-full w-full border border-clay/35" aria-hidden="true" />
      <figure className="relative overflow-hidden border border-paper/18 bg-cream shadow-frame">
        <div className="flex h-10 items-center gap-2 border-b border-ink/10 bg-parchment px-4">
          <span className="h-2.5 w-2.5 rounded-full bg-copper/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-sand" />
          <span className="h-2.5 w-2.5 rounded-full bg-moss/70" />
          <span className="ml-4 hidden font-mono text-[0.62rem] uppercase tracking-[0.13em] text-ink/45 sm:block">
            url-shortener-ui-beta.vercel.app
          </span>
        </div>
        <Image
          src="/images/url-shortener-live.png"
          alt="Actual screenshot of the live Shortcut URL shortener interface"
          width={1440}
          height={560}
          className="h-auto w-full object-cover object-top"
          sizes="(min-width: 1024px) 58vw, 100vw"
        />
      </figure>
      <figcaption className="mt-4 font-mono text-[0.64rem] uppercase leading-5 tracking-[0.14em] text-paper/42">
        Captured from the live application interface — not a fabricated product mockup.
      </figcaption>
    </div>
  );
}

function UrlProjectCaseStudy() {
  return (
    <article className="relative border-t border-paper/14 pt-14">
      <div className="pointer-events-none absolute right-0 top-8 hidden font-display text-[9rem] font-semibold leading-none display-outline xl:block">
        01
      </div>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <BrowserShot />
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {urlProject.metrics.map((metric) => (
                <div key={metric.label} className="border border-paper/14 p-5">
                  <MetricCounter
                    value={metric.value}
                    suffix={metric.suffix}
                    decimals={metric.decimals}
                    className="font-display text-4xl font-semibold tracking-editorial text-clay"
                  />
                  <p className="mt-3 text-sm leading-6 text-paper/54">{metric.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-10">
              <LatencyComparison />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.08}>
            <p className="eyebrow text-clay">{urlProject.kicker}</p>
            <h3 className="mt-4 font-display text-[clamp(2.6rem,4vw,4.7rem)] font-semibold leading-[0.95] tracking-editorial text-paper">
              {urlProject.title}
            </h3>
            <p className="mt-6 text-lg leading-8 text-paper/64">{urlProject.description}</p>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-8">
              <StackList items={urlProject.stack} />
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 border-y border-paper/12 py-2">
              {urlProject.highlights.map((highlight, index) => (
                <div key={highlight} className="grid grid-cols-[2.4rem_1fr] gap-4 border-b border-paper/10 py-4 last:border-b-0">
                  <span className="font-mono text-xs font-semibold text-clay">{String(index + 1).padStart(2, "0")}</span>
                  <p className="text-sm leading-7 text-paper/66">{highlight}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-8 border border-paper/14 p-5">
              <p className="font-mono text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-paper/44">Redirect path</p>
              <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-paper/70">
                <span className="border border-paper/18 px-3 py-2">Next.js UI</span>
                <span className="text-clay">→</span>
                <span className="border border-paper/18 px-3 py-2">Express API</span>
                <span className="text-clay">→</span>
                <span className="border border-clay/50 px-3 py-2 text-clay">Redis</span>
                <span className="text-clay">⇢</span>
                <span className="border border-paper/18 px-3 py-2">PostgreSQL</span>
              </div>
              <p className="mt-4 text-sm leading-6 text-paper/48">
                Cache-aside redirects keep the hot path away from PostgreSQL; the database remains the source of truth for links and click events.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={urlProject.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-paper bg-paper px-5 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-ink transition-colors hover:border-clay hover:bg-clay">
                Live demo <ExternalLink size={14} />
              </a>
              <a href={urlProject.frontendRepo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-paper/24 px-5 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-paper transition-colors hover:border-paper hover:bg-paper/8">
                Frontend <Github size={14} />
              </a>
              <a href={urlProject.backendRepo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-paper/24 px-5 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-paper transition-colors hover:border-paper hover:bg-paper/8">
                Backend <Github size={14} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </article>
  );
}

function McpProjectCaseStudy() {
  return (
    <article className="relative mt-24 border-t border-paper/14 pt-14">
      <div className="pointer-events-none absolute left-0 top-8 hidden font-display text-[9rem] font-semibold leading-none display-outline xl:block">
        02
      </div>
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5 lg:pl-16">
          <Reveal>
            <p className="eyebrow text-clay">{mcpProject.kicker}</p>
            <h3 className="mt-4 font-display text-[clamp(2.5rem,4vw,4.4rem)] font-semibold leading-[0.95] tracking-editorial text-paper">
              {mcpProject.title}
            </h3>
            <p className="mt-6 text-lg leading-8 text-paper/64">{mcpProject.description}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8">
              <StackList items={mcpProject.stack} />
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-10 space-y-4">
              {mcpProject.highlights.map((highlight) => (
                <div key={highlight} className="flex gap-4 border-b border-paper/10 pb-4 last:border-b-0">
                  <span className="mt-2 h-2 w-2 shrink-0 bg-copper" aria-hidden="true" />
                  <p className="text-sm leading-7 text-paper/66">{highlight}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.22}>
            <a href={mcpProject.repo} target="_blank" rel="noreferrer" className="mt-9 inline-flex items-center gap-2 border border-paper/24 px-5 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-paper transition-colors hover:border-paper hover:bg-paper/8">
              View repository <ArrowUpRight size={14} />
            </a>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.12} y={34}>
            <div className="relative">
              <div className="absolute -right-4 -top-4 h-full w-full border border-clay/35" aria-hidden="true" />
              <div className="relative overflow-hidden border border-paper/16 bg-pine shadow-frame">
                <div className="flex items-center justify-between border-b border-paper/10 px-5 py-4">
                  <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.17em] text-paper/48">Technical illustration / tool boundary</p>
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-clay">read-only</p>
                </div>
                <McpDiagram />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="work" className="dark-ruled section-pad border-b border-ink bg-ink text-paper">
      <div className="site-shell">
        <div className="mb-20 grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            dark
            eyebrow="03 / Selected engineering work"
            title="Case studies, not thumbnails."
            description="Two projects that show how I approach backend design, production constraints, measurement, caching, deployment, and AI tooling."
            className="lg:col-span-8"
          />
          <Reveal delay={0.12} className="lg:col-span-4">
            <div className="border-l border-clay pl-5">
              <p className="font-mono text-[0.68rem] uppercase leading-6 tracking-[0.15em] text-paper/48">
                Real repositories. Real deployment. Measured performance. Clearly bounded AI access.
              </p>
            </div>
          </Reveal>
        </div>

        <UrlProjectCaseStudy />
        <McpProjectCaseStudy />
      </div>
    </section>
  );
}
