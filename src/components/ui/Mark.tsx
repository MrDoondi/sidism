export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 22 22" width="22" height="22" className={className} fill="none">
      <rect x="2" y="2" width="12" height="12" stroke="currentColor" strokeWidth="1.5" />
      <rect x="8" y="8" width="12" height="12" stroke="var(--color-brand)" strokeWidth="1.5" />
    </svg>
  );
}
