import { skillGroups } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function Skills() {
  return (
    <section className="section-pad border-b border-ink/10 bg-cream">
      <div className="site-shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            eyebrow="02 / Technical inventory"
            title="Tools chosen for the job, not the slide."
            description="A practical working stack across backend services, product interfaces, data systems, cloud deployment, and applied AI tooling."
            className="lg:col-span-8"
          />
          <Reveal delay={0.1} className="lg:col-span-4">
            <p className="border-l border-copper pl-5 font-mono text-[0.72rem] uppercase leading-6 tracking-[0.15em] text-ink/52">
              Grouped by engineering context. No invented percentages. No decorative skill meters.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 border-t border-ink/12">
          {skillGroups.map((group, groupIndex) => (
            <Reveal key={group.title} delay={groupIndex * 0.035} y={18}>
              <article className="group grid gap-5 border-b border-ink/12 py-7 transition-colors hover:bg-paper/70 md:grid-cols-12 md:items-center md:px-4">
                <div className="flex items-baseline gap-4 md:col-span-3">
                  <span className="font-mono text-xs font-semibold text-copper">{group.index}</span>
                  <h3 className="font-display text-2xl font-semibold tracking-editorial text-ink md:text-3xl">{group.title}</h3>
                </div>
                <p className="font-mono text-[0.68rem] uppercase leading-6 tracking-[0.15em] text-ink/46 md:col-span-2">{group.note}</p>
                <div className="flex flex-wrap gap-2 md:col-span-7">
                  {group.skills.map((skill) => (
                    <span key={skill} className="border border-ink/16 bg-cream px-3 py-2 text-sm text-ink/72 transition-colors group-hover:border-ink/24 group-hover:bg-cream">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
