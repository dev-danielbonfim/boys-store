interface BrandCrestProps {
  className?: string;
}

export function BrandCrest({ className = 'w-9 h-9' }: BrandCrestProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="32" cy="32" r="25" stroke="currentColor" strokeWidth="1" strokeOpacity="0.35" />
      {/* Crown */}
      <path
        d="M22 22L25 14L32 19L39 14L42 22H22Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.14"
      />
      {/* Stylized Geometric Lion Head */}
      <path
        d="M21 26H43L40 39L32 46L24 39L21 26Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M27 32H29.5M34.5 32H37" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M30 37L32 39.5L34 37" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      {/* Laurel arcs */}
      <path
        d="M14 26C12 36 16 46 25 51"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M50 26C52 36 48 46 39 51"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
