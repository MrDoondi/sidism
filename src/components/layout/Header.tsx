"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, ViewTransition } from "react";
import { primaryCta, primaryNav, site } from "@/content/site";
import { Mark } from "@/components/ui/Mark";
import { Container } from "@/components/ui/primitives";

function isActive(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const update = () => {
      bar.dataset.condensed = window.scrollY > 24 ? "true" : "false";
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <ViewTransition name="site-header" default="none">
      <header className="sticky top-0 z-50 border-b border-line bg-background/95 backdrop-blur-sm">
        <div
          ref={barRef}
          data-condensed="false"
          className="transition-[height] duration-200 data-[condensed=true]:h-16 h-20"
        >
          <Container className="flex h-full items-center justify-between gap-4">
            <Link
              href="/"
              className="flex items-center gap-3 text-base font-semibold tracking-[0.22em] text-foreground"
              aria-label={`${site.name} home`}
            >
              <Mark />
              {site.name}
            </Link>

            <nav aria-label="Primary" className="hidden md:block">
              <ul className="flex items-center gap-1">
                {primaryNav.map((link) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                          active
                            ? "text-brand after:absolute after:inset-x-3 after:bottom-0 after:h-px after:bg-brand"
                            : "text-muted hover:text-foreground"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <Link
              href={primaryCta.href}
              className="hidden min-h-10 items-center rounded-[2px] bg-brand px-4 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#18368f] md:inline-flex"
            >
              Discuss your project
            </Link>

            <button
              ref={buttonRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-foreground/20 text-foreground md:hidden"
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75">
                {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
              </svg>
            </button>
          </Container>
        </div>

        <nav
          id={menuId}
          aria-label="Mobile"
          hidden={!open}
          className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-background md:hidden"
        >
          <Container className="py-6">
            <ul className="flex flex-col border-t border-line">
              {primaryNav.map((link, index) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href} className="border-b border-line">
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`flex items-baseline gap-4 py-4 font-display text-3xl font-medium ${
                        active ? "text-brand" : "text-foreground"
                      }`}
                    >
                      <span aria-hidden="true" className="index-numeral text-base text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link
              href={primaryCta.href}
              onClick={() => setOpen(false)}
              className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-[2px] bg-brand px-6 text-base font-medium text-white"
            >
              Discuss your project
            </Link>
          </Container>
        </nav>
      </header>
    </ViewTransition>
  );
}
