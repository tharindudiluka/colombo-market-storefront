/**
 * Category icon for the Ayurvedic Products link: a sprouting leaf pair above a small bowl. Plain line artwork on the
 * shared 24px grid (1.6 stroke, round caps) that inherits the surrounding text colour, so it follows the nav's hover
 * and active states. No text, no medical or religious symbols, not a brand logo.
 */
export function AyurvedaIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 13V8.5" />
      <path d="M12 9.5C9.2 9.5 7.2 7.6 7.2 4.6c2.8 0 4.8 1.9 4.8 4.9Z" />
      <path d="M12 8c0-2.6 1.8-4.4 4.8-4.4 0 2.8-1.8 4.4-4.8 4.4Z" />
      <path d="M3.5 13.5h17a8.5 7 0 0 1-17 0Z" />
      <path d="M9 21h6" />
    </svg>
  );
}
