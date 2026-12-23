import { ButtonLink, Section } from "@/components/ui/primitives";
import { primaryCta } from "@/content/site";

export function FinalCta() {
  return (
    <Section tone="dark" labelledBy="final-cta-title">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h2
            id="final-cta-title"
            className="max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] text-white sm:text-6xl"
          >
            Have a business challenge in mind?
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
            Tell us what you are working on. We will start by understanding your requirements.
          </p>
        </div>
        <div className="lg:col-span-4 lg:flex lg:justify-end">
          <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
        </div>
      </div>
    </Section>
  );
}
