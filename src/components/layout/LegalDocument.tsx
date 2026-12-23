import { PageIntro, Section } from "@/components/ui/primitives";
import type { LegalDocument as LegalDocumentContent } from "@/content/legal";

function sectionId(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function LegalDocument({ title, document }: { title: string; document: LegalDocumentContent }) {
  return (
    <>
      <PageIntro eyebrow="Legal" title={title} intro={document.intro} />
      <Section labelledBy="legal-content-title">
        <h2 id="legal-content-title" className="sr-only">
          {title} details
        </h2>
        <div className="grid gap-10 lg:grid-cols-12">
          <nav aria-label={`${title} contents`} className="lg:col-span-3 lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm text-muted">Last updated: {document.lastUpdated}</p>
            <ol className="mt-5 border-t border-foreground/20">
              {document.sections.map((section, index) => (
                <li key={section.heading} className="border-b border-line">
                  <a
                    href={`#${sectionId(section.heading)}`}
                    className="flex gap-3 py-2.5 text-sm text-muted transition-colors duration-200 hover:text-brand"
                  >
                    <span className="index-numeral text-brand">{String(index + 1).padStart(2, "0")}</span>
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="max-w-[68ch] space-y-12 lg:col-span-8 lg:col-start-5">
            {document.sections.map((section) => (
              <section key={section.heading} id={sectionId(section.heading)} className="scroll-mt-28">
                <h2 className="font-display text-3xl font-medium tracking-[-0.02em] text-foreground">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-lg leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-lg leading-relaxed text-muted">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
