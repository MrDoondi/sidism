import Link from "next/link";
import type { ReactNode } from "react";

type Tone = "light" | "dark" | "surface";

const toneClasses: Record<Tone, string> = {
  light: "bg-background",
  dark: "dark-section bg-ink text-white",
  surface: "bg-surface",
};

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  children,
  tone = "light",
  id,
  labelledBy,
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  id?: string;
  labelledBy?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${toneClasses[tone]} border-t ${tone === "dark" ? "border-white/10" : "border-line"} py-16 sm:py-20 lg:py-28 ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: Tone }) {
  return (
    <p
      className={`text-xs font-medium uppercase tracking-[0.18em] ${tone === "dark" ? "text-sky-300" : "text-brand"}`}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  tone = "light",
  index,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  tone?: Tone;
  index?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-3">
        {index ? (
          <p className={`index-numeral text-5xl leading-none ${dark ? "text-sky-300" : "text-brand"}`}>{index}</p>
        ) : null}
        {eyebrow ? (
          <div className={index ? "mt-4" : ""}>
            <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
          </div>
        ) : null}
      </div>
      <div className="lg:col-span-9">
        <h2
          id={id}
          className={`max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl ${dark ? "text-white" : "text-foreground"}`}
        >
          {title}
        </h2>
        {intro ? (
          <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${dark ? "text-slate-300" : "text-muted"}`}>{intro}</p>
        ) : null}
      </div>
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`border border-line bg-surface p-6 sm:p-8 ${className}`}>{children}</div>;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "onDark";
}) {
  const styles = {
    primary: "bg-brand text-white hover:bg-[#18368f]",
    secondary: "border border-foreground/25 bg-transparent text-foreground hover:border-brand hover:text-brand",
    onDark: "border border-white/40 bg-transparent text-white hover:border-white hover:bg-white/10",
  }[variant];
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-3 whitespace-nowrap rounded-[2px] px-6 py-3 text-base font-medium transition-colors duration-200 ${styles}`}
    >
      {children}
      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
        &rarr;
      </span>
    </Link>
  );
}

export function PageIntro({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="bg-background py-14 sm:py-20 lg:py-24">
      <Container className="grid gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-3">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <div className="lg:col-span-9">
          <h1 className="max-w-4xl font-display text-5xl font-medium leading-[1.02] tracking-[-0.025em] text-foreground sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>
        </div>
      </Container>
    </section>
  );
}
