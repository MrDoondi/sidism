import { FinalCta } from "@/components/layout/FinalCta";
import { PageIntro, Section } from "@/components/ui/primitives";
import { StageIndex } from "@/components/visual/StageIndex";
import { StageSpine } from "@/components/visual/StageSpine";
import { pages } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(pages.howWeWork);

export default function HowWeWorkPage() {
  return (
    <>
      <PageIntro
        eyebrow="How we work"
        title={pages.howWeWork.heading}
        intro="A seven-stage approach that keeps the work understandable from the first conversation to ongoing support."
      />
      <Section labelledBy="stages-title">
        <h2 id="stages-title" className="sr-only">
          The seven stages
        </h2>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="hidden lg:col-span-4 lg:block">
            <StageIndex />
          </div>
          <div className="lg:col-span-8">
            <StageSpine detailed />
          </div>
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
