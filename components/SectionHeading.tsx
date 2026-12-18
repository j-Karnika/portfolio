import { Reveal } from "@/components/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, dark = false, className = "" }: SectionHeadingProps) {
  return (
    <Reveal className={className}>
      <div className="max-w-3xl">
        <p className={`eyebrow ${dark ? "text-clay" : "text-copper"}`}>{eyebrow}</p>
        <h2 className={`mt-4 font-display text-[clamp(2.5rem,5vw,5.2rem)] font-semibold leading-[0.95] tracking-editorial ${dark ? "text-paper" : "text-ink"}`}>
          {title}
        </h2>
        {description ? <p className={`mt-6 max-w-2xl text-lg leading-8 ${dark ? "text-paper/62" : "text-ink/64"}`}>{description}</p> : null}
      </div>
    </Reveal>
  );
}
