import { ButtonLink, Container, Eyebrow } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Eyebrow>404</Eyebrow>
        <h1 className="mt-3 max-w-3xl font-display text-5xl font-medium leading-[1.02] tracking-[-0.025em] text-foreground sm:text-6xl">
          We could not find that page
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          The page may have moved or the address may be incorrect. You can return to the homepage or contact us.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Go to the homepage</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Discuss Your Project
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
