"use client";

import { useEffect, useState } from "react";
import { methodology } from "@/content/methodology";

export function StageIndex() {
  const [active, setActive] = useState(1);

  useEffect(() => {
    const stages = Array.from(document.querySelectorAll<HTMLElement>("[data-stage]"));
    if (stages.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => Number((entry.target as HTMLElement).dataset.stage))
          .filter((value) => Number.isFinite(value));
        if (visible.length > 0) setActive(Math.min(...visible));
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );
    stages.forEach((stage) => observer.observe(stage));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Stages" className="lg:sticky lg:top-28">
      <ol className="border-t border-foreground/20">
        {methodology.map((stage) => {
          const current = stage.step === active;
          return (
            <li key={stage.step} className="border-b border-line">
              <a
                href={`#stage-${stage.step}`}
                aria-current={current ? "step" : undefined}
                className={`flex items-baseline gap-4 py-3 transition-colors duration-200 ${current ? "text-brand" : "text-muted hover:text-foreground"}`}
              >
                <span className="index-numeral text-xl leading-none">{String(stage.step).padStart(2, "0")}</span>
                <span className="font-medium">{stage.name}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
