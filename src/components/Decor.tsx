interface DecorProps {
  className?: string;
  size?: number;
}

/** Four-point sticker star used sparingly as a brand accent. */
export function Sparkle({ className, size = 24 }: DecorProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M24 2.5C25.8 14.5 31.5 21.2 45.5 24C31.5 26.8 25.8 33.5 24 45.5C22.2 33.5 16.5 26.8 2.5 24C16.5 21.2 22.2 14.5 24 2.5Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A tiny pink pig nose: a recurring mascot cue without redrawing the logo. */
export function PigNose({ className, size = 28 }: DecorProps) {
  return (
    <svg
      className={className}
      width={size}
      height={Math.round(size * 0.8)}
      viewBox="0 0 40 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse
        cx="20"
        cy="16"
        rx="17"
        ry="12.5"
        fill="var(--pink, #FFB6C7)"
        stroke="currentColor"
        strokeWidth="2.8"
      />
      <path
        d="M13.8 11.3C13 14 13 18 13.8 20.7M26.2 11.3C27 14 27 18 26.2 20.7"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M10.5 8.5C11.8 6.9 13.8 6.2 15.8 6.2"
        stroke="rgba(255,255,255,.72)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
