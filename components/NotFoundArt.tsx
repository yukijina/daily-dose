/** Decorative "404" on a counter, with a capsule for the zero and a spilled bottle. */
export function NotFoundArt() {
  return (
    <svg
      className="hero-art"
      viewBox="0 0 1200 360"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      {/* The digits stay near the middle so narrow screens don't crop them. */}
      <g fill="none" stroke="#FFFAF7" strokeWidth="40" strokeLinecap="round" strokeLinejoin="round">
        <path className="arch" pathLength="1" d="M468 318V120L374 250h130" />
        <path className="arch" pathLength="1" d="M790 318V120l-94 130h130" />
      </g>
      <path d="M542 219v-61a58 58 0 0 1 116 0v61z" fill="#FF8E72" />
      <path d="M542 219v61a58 58 0 0 0 116 0v-61z" fill="#4CE0B3" />
      <path d="M568 186v-28a32 32 0 0 1 14-26" fill="none" stroke="#FFDBCB" strokeWidth="11" strokeLinecap="round" />

      {/* Tipped-over bottle, its cap and spilled capsules, visible on wider screens */}
      <g transform="translate(-24)">
        <rect x="190" y="258" width="34" height="60" rx="6" fill="#FFDBCB" />
        <rect x="50" y="238" width="156" height="100" rx="20" fill="#FFFAF7" />
        <path d="M82 238h72v100H82z" fill="#ED6A5E" />
        <circle cx="118" cy="288" r="19" fill="#FFAF87" />
        <path d="M262 306h-18a16 16 0 0 0 0 32h18z" fill="#FFAF87" />
        <path d="M262 306h18a16 16 0 0 1 0 32h-18z" fill="#FFFAF7" />
      </g>
      <rect x="292" y="312" width="50" height="26" rx="7" fill="#141D1C" />

      <g transform="rotate(-8 930 318)">
        <path d="M930 298h-26a20 20 0 0 0 0 40h26z" fill="#FFAF87" />
        <path d="M930 298h26a20 20 0 0 1 0 40h-26z" fill="#FFFAF7" />
      </g>
      <g fill="#4CE0B3" transform="translate(90)">
        <path d="M960 340c-6-60 10-110 52-140 14 54-4 108-52 140z" />
        <path d="M954 340c-46-14-70-50-66-98 42 12 68 48 66 98z" />
        <path d="M966 340c18-40 52-58 94-50-12 36-48 54-94 50z" />
      </g>
      <path d="M0 338h1200v22H0z" fill="#FFDBCB" />
    </svg>
  );
}
