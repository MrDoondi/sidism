import { FinalCta } from "@/components/layout/FinalCta";
import { PageIntro, Section, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/visual/Reveal";
import { site } from "@/content/site";
import { pages } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(pages.about);

const principles = [
  {
    title: "A customer-first business",
    body: "SIDISM is a business-to-business solutions company. We exist to help businesses understand their challenges and act on them with practical, reliable solutions.",
  },
  {
    title: "Understanding before proposing",
    body: "We begin with your objectives, your customers and the way your team works today. A clear understanding of the problem comes before any recommendation.",
  },
  {
    title: "Practical, appropriate solutions",
    body: "We favour solutions that are proportionate to the problem. We would rather recommend a simpler approach than add services you do not need.",
  },
  {
    title: "Transparency and accountability",
    body: "We agree scope, timelines and commercial terms before work begins, communicate openly during delivery and take responsibility for what we agree to deliver.",
  },
  {
    title: "Long-term relationships",
    body: "We want to be a partner businesses can return to as they grow, building on what we have learned together.",
  },
  {
    title: "Our long-term vision",
    body: "To be a trusted solutions partner for businesses in India and internationally, known for understanding challenges clearly and delivering on what we agree.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About"
        title={pages.about.heading}
        intro="SIDISM is a customer-first B2B solutions company focused on understanding business challenges and delivering practical, reliable solutions."
      />
      <Section tone="dark" labelledBy="manifesto-title">
        <h2 id="manifesto-title" className="sr-only">
          Our guiding line
        </h2>
        <p className="max-w-5xl font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] text-white sm:text-6xl">
          {site.tagline}
        </p>
      </Section>
      <Section labelledBy="principles-title">
        <SectionHeading id="principles-title" index="01" eyebrow="What we stand for" title="How we think about working with you" />
        <Reveal>
          <ol className="mt-12 border-t border-foreground/20">
            {principles.map((principle, index) => (
              <li key={principle.title} className="grid gap-3 border-b border-line py-8 sm:grid-cols-12 sm:gap-8">
                <span className="index-numeral text-3xl leading-none text-brand sm:col-span-2">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-2xl font-medium text-foreground sm:col-span-4">{principle.title}</h3>
                <p className="leading-relaxed text-muted sm:col-span-6">{principle.body}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>
      <Section tone="surface" labelledBy="approach-title">
        <SectionHeading id="approach-title" index="02" eyebrow="Our approach" title="Clarity before commitment" />
        <div className="mt-8 max-w-3xl space-y-4 text-lg leading-relaxed text-muted lg:ml-[25%]">
          <p>
            Every engagement starts with a conversation. We ask what is getting in the way, who is affected and what a
            good outcome looks like for your business.
          </p>
          <p>
            From there we work through a structured process that keeps requirements, scope and responsibilities visible
            to everyone involved.
          </p>
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
