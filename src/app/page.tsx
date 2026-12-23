import { FinalCta } from "@/components/layout/FinalCta";
import { ButtonLink, Container, Eyebrow, Section, SectionHeading } from "@/components/ui/primitives";
import { HeroField } from "@/components/visual/HeroField";
import { PracticePlate } from "@/components/visual/PracticePlate";
import { Reveal } from "@/components/visual/Reveal";
import { StageSpine } from "@/components/visual/StageSpine";
import { faqs } from "@/content/faqs";
import { services, servicesNote } from "@/content/services";
import { applications, pages, primaryCta, secondaryCta, valuePropositions } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(pages.home);

export default function HomePage() {
  return (
    <>
      <section aria-labelledby="hero-title" className="relative overflow-hidden bg-background">
        <HeroField />
        <Container className="relative py-16 sm:py-24 lg:py-32">
          <Eyebrow>Customer-first B2B solutions</Eyebrow>
          <h1
            id="hero-title"
            className="mt-6 max-w-5xl font-display text-[3.1rem] font-medium leading-[0.98] tracking-[-0.03em] text-foreground sm:text-7xl lg:text-[5.75rem]"
          >
            Understand the <span className="display-outline">Challenge</span>. Deliver the Solution.
          </h1>
          <div className="mt-10 grid gap-8 border-t border-foreground/15 pt-8 lg:grid-cols-12">
            <p className="max-w-2xl text-lg leading-relaxed text-muted sm:text-xl lg:col-span-7">
              SIDISM works with startups and growing businesses to understand their challenges and deliver practical,
              reliable technology, automation and digital solutions.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:justify-end">
              <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
              <ButtonLink href={secondaryCta.href} variant="secondary">
                {secondaryCta.label}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <Section labelledBy="services-title">
        <SectionHeading
          id="services-title"
          index="01"
          eyebrow="What we do"
          title="Three areas where we can help"
          intro={servicesNote}
        />
        <Reveal>
          <ul className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
            {services.map((service, index) => (
              <li key={service.id} className="bg-surface">
                <PracticePlate service={service} index={index + 1} />
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section tone="surface" labelledBy="values-title">
        <SectionHeading id="values-title" index="02" eyebrow="Our approach" title="What you can expect from working with us" />
        <Reveal>
          <ol className="mt-12 grid border-t border-foreground/20 md:grid-cols-2">
            {valuePropositions.map((value, index) => (
              <li
                key={value.title}
                className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-line py-8 md:odd:border-r md:odd:pr-10 md:even:pl-10"
              >
                <span className="index-numeral text-3xl leading-none text-brand">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-2xl font-medium text-foreground">{value.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{value.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      <Section tone="dark" labelledBy="method-title">
        <SectionHeading
          id="method-title"
          index="03"
          tone="dark"
          eyebrow="How we work"
          title="A clear, seven-stage way of working"
          intro="Each stage has a defined purpose, so you know what happens next and what we need from you."
        />
        <div className="mt-12">
          <StageSpine tone="dark" />
        </div>
        <div className="mt-10">
          <ButtonLink href="/how-we-work" variant="onDark">
            See how we work
          </ButtonLink>
        </div>
      </Section>

      <Section labelledBy="applications-title">
        <SectionHeading
          id="applications-title"
          index="04"
          eyebrow="Who we work with"
          title="Businesses we are ready to work with"
        />
        <Reveal>
          <ul className="mt-12 grid gap-x-10 gap-y-0 sm:grid-cols-2">
            {applications.map((item) => (
              <li key={item.title} className="border-t border-foreground/20 py-7">
                <h3 className="font-display text-2xl font-medium text-foreground">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section tone="surface" labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="index-numeral text-5xl leading-none text-brand">05</p>
            <div className="mt-4">
              <Eyebrow>FAQ</Eyebrow>
            </div>
            <h2
              id="faq-title"
              className="mt-4 font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] text-foreground sm:text-5xl"
            >
              Frequently asked questions
            </h2>
          </div>
          <div className="border-t border-foreground/20 lg:col-span-8">
            {faqs.map((faq) => (
              <details key={faq.question} className="group border-b border-line py-5">
                <summary className="cursor-pointer list-none font-display text-2xl font-medium text-foreground">
                  <span className="flex items-start justify-between gap-4">
                    {faq.question}
                    <span aria-hidden="true" className="font-sans text-brand transition-transform duration-200 group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
