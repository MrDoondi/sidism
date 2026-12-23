import Link from "next/link";
import { PracticeDiagram } from "@/components/visual/PracticeDiagram";
import type { Service } from "@/content/services";

export function PracticePlate({ service, index }: { service: Service; index: number }) {
  return (
    <Link
      href={`/solutions#${service.slug}`}
      className="plate group relative flex h-full flex-col border border-line bg-surface p-6 transition-colors duration-200 hover:border-foreground/30 sm:p-7"
    >
      <span aria-hidden="true" className="plate-rule" />
      <div className="flex items-start justify-between gap-4">
        <span className="index-numeral text-3xl leading-none text-brand">{String(index).padStart(2, "0")}</span>
        <PracticeDiagram id={service.id} />
      </div>
      <h3 className="mt-8 font-display text-2xl font-medium leading-tight tracking-[-0.015em] text-foreground">
        {service.title}
      </h3>
      <p className="mt-3 leading-relaxed text-muted">{service.summary}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand">
        Learn about {service.title}
        <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
          &rarr;
        </span>
      </span>
    </Link>
  );
}
