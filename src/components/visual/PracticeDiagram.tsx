import type { ServiceCategoryId } from "@/content/services";

export function PracticeDiagram({ id }: { id: ServiceCategoryId }) {
  switch (id) {
    case "TECHNOLOGY":
      return (
        <svg aria-hidden="true" viewBox="0 0 96 64" className="h-16 w-24 text-brand" fill="none" stroke="currentColor" strokeWidth="1.25">
          <rect x="8" y="8" width="24" height="20" />
          <rect x="36" y="8" width="24" height="20" />
          <rect x="64" y="8" width="24" height="20" />
          <rect x="8" y="34" width="24" height="20" />
          <rect x="36" y="34" width="24" height="20" stroke="var(--color-accent)" />
          <rect x="64" y="34" width="24" height="20" />
        </svg>
      );
    case "AI_AUTOMATION":
      return (
        <svg aria-hidden="true" viewBox="0 0 96 64" className="h-16 w-24 text-brand" fill="none" stroke="currentColor" strokeWidth="1.25">
          <path d="M20 46 L48 16 L76 46 Z" />
          <circle cx="20" cy="46" r="5" fill="var(--color-surface)" />
          <circle cx="48" cy="16" r="5" fill="var(--color-surface)" stroke="var(--color-accent)" />
          <circle cx="76" cy="46" r="5" fill="var(--color-surface)" />
        </svg>
      );
    case "DIGITAL":
      return (
        <svg aria-hidden="true" viewBox="0 0 96 64" className="h-16 w-24 text-brand" fill="none" stroke="currentColor" strokeWidth="1.25">
          <rect x="10" y="10" width="76" height="44" />
          <path d="M10 22 H86" />
          <circle cx="18" cy="16" r="1.5" fill="var(--color-accent)" stroke="none" />
          <path d="M22 34 H54 M22 42 H42" />
        </svg>
      );
    default: {
      const unreachable: never = id;
      return unreachable;
    }
  }
}
