import { FinalCta } from "@/components/layout/FinalCta";
import { ButtonLink, PageIntro, Section } from "@/components/ui/primitives";
import { PracticeDiagram } from "@/components/visual/PracticeDiagram";
import { Reveal } from "@/components/visual/Reveal";
import { services, servicesNote } from "@/content/services";
import { pages } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(pages.solutions);

export default function SolutionsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Solutions"
        title={pages.solutions.heading}
        intro="We are prepared to explore and serve three broad areas of work. Each engagement starts with understanding your requirements."
      />
      <Section labelledBy="solutions-list-title">
        <h2 id="solutions-list-title" className="sr-only">
          Service categories
        </h2>
        <p className="max-w-3xl text-lg leading-relaxed text-muted">{servicesNote}</p>
        <div className="mt-10 border-t border-foreground/20">
          {services.map((service, index) => (
            <article
              key={service.id}
              id={service.slug}
              aria-labelledby={`${service.slug}-title`}
              className="scroll-mt-24 border-b border-line py-12"
            >
              <Reveal>
                <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                  <div className="flex items-end gap-6 lg:col-span-4">
                    <span className="index-numeral text-6xl leading-none text-brand">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <PracticeDiagram id={service.id} />
                  </div>
                  <div className="lg:col-span-8">
                    <h2
                      id={`${service.slug}-title`}
                      className="font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] text-foreground sm:text-5xl"
                    >
                      {service.title}
                    </h2>
                    <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{service.description}</p>
                  </div>
                </div>
                <div className="mt-8 grid gap-8 md:grid-cols-3">
                  <div>
                    <h3 className="font-semibold text-foreground">Areas of work</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
                      {service.areas.map((area) => (
                        <li key={area}>{area}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Challenges this may address</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
                      {service.problems.map((problem) => (
                        <li key={problem}>{problem}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Potential applications</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
                      {service.examples.map((example) => (
                        <li key={example}>{example}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-8">
                  <ButtonLink href={`/contact?service=${service.id}`}>Discuss your requirements</ButtonLink>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
