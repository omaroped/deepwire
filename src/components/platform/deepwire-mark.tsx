/* DeepWire logo mark: one wire that dips "deep" into a W, with three nodes
   (green, coral accent, blue). The wire uses currentColor so the badge
   inverts correctly in light and dark mode; the nodes keep fixed colours. */
export function DeepWireMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="48 160 416 232"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M84 196 H168 L212 356 L256 244 L300 356 L344 196 H428"
        fill="none"
        stroke="currentColor"
        strokeWidth={34}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="84" cy="196" r="32" fill="#4f9a66" />
      <circle cx="256" cy="244" r="32" fill="#d97757" />
      <circle cx="428" cy="196" r="32" fill="#3a78b5" />
    </svg>
  );
}
