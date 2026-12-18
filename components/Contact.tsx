import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { socials } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

const contactRows = [
  {
    label: "Email",
    value: socials.email,
    href: `mailto:${socials.email}`,
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/jayanthkarnika",
    href: socials.linkedin,
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "github.com/j-Karnika",
    href: socials.github,
    icon: Github,
  },
];

export function Contact() {
  return (
    <section id="contact" className="dark-ruled relative overflow-hidden bg-pine text-paper">
      <div className="pointer-events-none absolute -right-20 bottom-0 font-display text-[22rem] font-semibold leading-none text-paper/[0.025]">
        05
      </div>
      <div className="site-shell section-pad relative">
        <Reveal>
          <p className="eyebrow text-clay">05 / Contact</p>
        </Reveal>
        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal delay={0.06}>
              <h2 className="font-display text-[clamp(3rem,8vw,7.8rem)] font-semibold leading-[0.92] tracking-tightest">
                Have an interesting <span className="font-light italic text-clay">engineering problem?</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-8 max-w-2xl text-xl leading-9 text-paper/66">
                I&apos;m always interested in connecting with engineers, builders, and teams working on meaningful products — especially where backend systems, search, performance, or practical AI tooling matter.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <a
                href={`mailto:${socials.email}`}
                className="group mt-10 inline-flex items-center gap-4 border border-paper bg-paper px-6 py-4 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-clay hover:bg-clay"
              >
                Start a conversation
                <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <Reveal delay={0.16}>
              <div className="border border-paper/16 bg-ink/18 p-6">
                <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.17em] text-paper/46">Based in</p>
                <p className="mt-4 flex items-center gap-3 font-display text-3xl tracking-editorial">
                  <MapPin size={22} className="text-clay" /> Hyderabad, India
                </p>
                <p className="mt-5 text-sm leading-7 text-paper/54">
                  Open to thoughtful conversations about backend engineering, full-stack product development, and practical developer tools.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 border-t border-paper/14">
          {contactRows.map((row, index) => {
            const Icon = row.icon;
            return (
              <Reveal key={row.label} delay={index * 0.05} y={18}>
                <a
                  href={row.href}
                  target={row.href.startsWith("http") ? "_blank" : undefined}
                  rel={row.href.startsWith("http") ? "noreferrer" : undefined}
                  className="group grid gap-3 border-b border-paper/14 py-6 transition-colors hover:bg-paper/[0.035] sm:grid-cols-[8rem_1fr_auto] sm:items-center sm:px-4"
                >
                  <span className="flex items-center gap-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-clay">
                    <Icon size={15} /> {row.label}
                  </span>
                  <span className="text-xl tracking-tight text-paper/82 sm:text-2xl">{row.value}</span>
                  <ArrowUpRight size={20} className="text-paper/32 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-clay" />
                </a>
              </Reveal>
            );
          })}
        </div>

        <footer className="mt-14 flex flex-col gap-4 border-t border-paper/10 pt-6 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-paper/38 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Jayanth Kumar Karnika</p>
          <p>Designed as an engineering portfolio — built with Next.js, TypeScript, and Tailwind CSS.</p>
        </footer>
      </div>
    </section>
  );
}
