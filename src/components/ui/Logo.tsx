interface LogoProps {
  size?: number;
  className?: string;
  title?: string;
}

/**
 * Mark GeoPharma Quest: jaringan grid koordinat dengan simpul kapsul obat.
 * Dibuat sebagai SVG murni agar tetap tajam di segala ukuran.
 */
export function Logo({ size = 32, className = "", title = "GeoPharma Quest" }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      role="img"
      aria-label={title}
      className={className}
    >
      <defs>
        <clipPath id="gq-capsule">
          <path d="M6.2 12.6a4.4 4.4 0 0 1 6.22-6.22l7.78 7.78a4.4 4.4 0 0 1-6.22 6.22z" />
        </clipPath>
      </defs>

      {/* grid koordinat */}
      <path d="M16 1.5v29M1.5 16h29" stroke="currentColor" strokeWidth="0.9" opacity="0.32" />
      <rect
        x="1.6"
        y="1.6"
        width="28.8"
        height="28.8"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.75"
      />
      <path
        d="M4.6 8.4h22.8M4.6 23.6h22.8"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.2"
      />

      {/* kapsul obat (dua simpul jaringan) */}
      <g transform="rotate(-45 16 16)">
        <path
          d="M9.4 9.4a6.5 6.5 0 0 1 13.2 0 6.5 6.5 0 0 1 0 13.2 6.5 6.5 0 0 1-13.2 0 6.5 6.5 0 0 1 0-13.2z"
          fill="currentColor"
          opacity="0.14"
        />
        <path
          d="M9.4 9.4a6.5 6.5 0 0 1 13.2 0 6.5 6.5 0 0 1 0 13.2 6.5 6.5 0 0 1-13.2 0 6.5 6.5 0 0 1 0-13.2z"
          stroke="currentColor"
          strokeWidth="1.9"
        />
        <path d="M16 9.5v13" stroke="currentColor" strokeWidth="1.9" />
      </g>

      {/* titik simpul peta */}
      <circle cx="6.4" cy="6.4" r="2.1" fill="currentColor" />
      <circle cx="25.6" cy="25.6" r="2.1" fill="currentColor" />
    </svg>
  );
}
