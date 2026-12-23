"use client";

import { useEffect, useRef } from "react";
import { methodology } from "@/content/methodology";

export function StageSpine({ tone = "light", detailed = false }: { tone?: "light" | "dark"; detailed?: boolean }) {
  const listRef = useRef<HTMLOListElement>(null);
  const dark = tone === "dark";

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const items = Array.from(list.querySelectorAll<HTMLElement>("[data-stage]"));
      if (reduced.matches) {
        list.style.setProperty("--spine-progress", "1");
        for (const item of items) item.dataset.active = "true";
        return;
      }
      const rect = list.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (viewport * 0.7 - rect.top) / Math.max(1, rect.height)));
      list.style.setProperty("--spine-progress", progress.toFixed(3));
      let active = 0;
      items.forEach((item, index) => {
        if (item.getBoundingClientRect().top < viewport * 0.7) active = index;
      });
      items.forEach((item, index) => {
        item.dataset.active = index <= active ? "true" : "false";
      });
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    reduced.addEventListener("change", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduced.removeEventListener("change", onScroll);
    };
  }, []);

  return (
    <ol ref={listRef} className="relative" data-testid="stage-spine">
      <span
        aria-hidden="true"
        className={`absolute bottom-0 left-[1.35rem] top-0 w-px ${dark ? "bg-white/20" : "bg-line"}`}
      />
      <span
        aria-hidden="true"
        className="spine-fill absolute bottom-0 left-[1.35rem] top-0 w-px bg-accent"
      />
      {methodology.map((stage) => (
        <li
          key={stage.step}
          id={detailed ? `stage-${stage.step}` : undefined}
          data-stage={stage.step}
          data-active="true"
          className={`group relative grid scroll-mt-28 gap-3 border-b py-7 pl-16 sm:grid-cols-[7rem_1fr] sm:pl-20 ${dark ? "border-white/15" : "border-line"}`}
        >
          <span
            aria-hidden="true"
            className={`absolute left-[1.1rem] top-9 h-2 w-2 rounded-full ${dark ? "bg-white/40" : "bg-line"} group-data-[active=true]:bg-accent`}
          />
          <span
            aria-hidden="true"
            className={`index-numeral text-4xl leading-none sm:text-5xl ${dark ? "text-white/50" : "text-muted"} group-data-[active=true]:text-accent`}
          >
            {String(stage.step).padStart(2, "0")}
          </span>
          <div>
            <h3 className={`font-display text-2xl font-medium ${dark ? "text-white" : "text-foreground"}`}>
              <span className="sr-only">Stage {stage.step}: </span>
              {stage.name}
            </h3>
            <p className={`mt-2 font-medium ${dark ? "text-white" : "text-foreground"}`}>{stage.summary}</p>
            {detailed ? <p className={`mt-2 max-w-2xl leading-relaxed ${dark ? "text-slate-300" : "text-muted"}`}>{stage.detail}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
