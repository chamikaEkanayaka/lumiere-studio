/** Thin camera-aperture mark — stroke-based for a light, premium look */
export function ApertureIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="16" cy="16" r="9" stroke="currentColor" strokeWidth="0.75" />
      <path
        d="M16 7v4M16 21v4M7 16h4M21 16h4"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
      <path
        d="M10.34 10.34l2.83 2.83M18.83 18.83l2.83 2.83M10.34 21.66l2.83-2.83M18.83 13.17l2.83-2.83"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
      <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth="0.65" />
    </svg>
  );
}
