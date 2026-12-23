import Link from "next/link";
import { legalNav, primaryNav, site } from "@/content/site";
import { Mark } from "@/components/ui/Mark";
import { Container } from "@/components/ui/primitives";

export function Footer() {
  return (
    <footer className="dark-section bg-ink text-slate-300">
      <Container className="py-14 sm:py-16">
        <p className="flex items-center gap-3 font-display text-4xl font-medium tracking-[-0.02em] text-white sm:text-5xl">
          <Mark className="h-8 w-8 text-white" />
          {site.name}
        </p>
        <div className="mt-10 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="max-w-sm font-display text-2xl leading-snug text-white">{site.tagline}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              A customer-first B2B solutions company working with startups and growing businesses in India and
              internationally.
            </p>
          </div>
          <nav aria-label="Footer">
            <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-white">Explore</h2>
            <ul className="mt-4 space-y-2">
              {primaryNav.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors duration-200 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Legal">
            <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-white">Legal</h2>
            <ul className="mt-4 space-y-2">
              {legalNav.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors duration-200 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-6 text-sm">
          <p>{`© ${site.name}. All rights reserved.`}</p>
        </Container>
      </div>
    </footer>
  );
}
