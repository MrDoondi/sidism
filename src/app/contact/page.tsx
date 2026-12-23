import { ContactForm } from "@/components/contact/ContactForm";
import { Card, PageIntro, Section } from "@/components/ui/primitives";
import { pages } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(pages.contact);

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title={pages.contact.heading}
        intro="Tell us about your business challenge or project. We will review your enquiry and get in touch."
      />
      <Section labelledBy="enquiry-title">
        <div className="grid gap-8 lg:grid-cols-[3fr_2fr]">
          <Card>
            <h2 id="enquiry-title" className="mb-6 font-display text-3xl font-medium tracking-[-0.02em] text-foreground">
              Send an enquiry
            </h2>
            <ContactForm />
          </Card>
          <aside aria-labelledby="next-steps-title" className="border-t-2 border-accent pt-6 lg:sticky lg:top-28 lg:self-start">
            <h2 id="next-steps-title" className="font-display text-3xl font-medium tracking-[-0.02em] text-foreground">
              What happens next
            </h2>
            <ol className="mt-6 border-t border-foreground/20">
              {[
                "Your enquiry is saved and given a reference.",
                "We review what you have shared.",
                "We get in touch to understand your requirements.",
              ].map((step, index) => (
                <li key={step} className="grid grid-cols-[3rem_1fr] gap-3 border-b border-line py-4 leading-relaxed text-muted">
                  <span className="index-numeral text-2xl leading-none text-brand">{String(index + 1).padStart(2, "0")}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 leading-relaxed text-muted">
              Please avoid including confidential or sensitive information in your enquiry.
            </p>
          </aside>
        </div>
      </Section>
    </>
  );
}
