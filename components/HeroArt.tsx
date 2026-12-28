/** Decorative sunrise behind a counter with supplements, a mug and a glass of water. */
export function HeroArt() {
  const arches = [
    { r: 262, color: "#4CE0B3" },
    { r: 218, color: "#FFAF87" },
    { r: 174, color: "#FF8E72" },
  ];

  return (
    <svg
      className="hero-art"
      viewBox="0 0 1200 360"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" strokeWidth="44">
        {arches.map(({ r, color }) => (
          <path
            key={color}
            className="arch"
            pathLength="1"
            stroke={color}
            d={`M${600 - r} 340a${r} ${r} 0 0 1 ${r * 2} 0`}
          />
        ))}
      </g>
      <path d="M448 340a152 152 0 0 1 304 0z" fill="#ED6A5E" />

      {/* Bottles */}
      <rect x="512" y="150" width="76" height="30" rx="8" fill="#141D1C" />
      <rect x="500" y="176" width="100" height="164" rx="20" fill="#FFFAF7" />
      <path d="M500 220h100v76H500z" fill="#377771" />
      <circle cx="550" cy="258" r="19" fill="#FFAF87" />
      <rect x="426" y="224" width="60" height="24" rx="7" fill="#FFFAF7" />
      <rect x="416" y="244" width="80" height="96" rx="16" fill="#00504B" />
      <path d="M416 274h80v38h-80z" fill="#4CE0B3" />

      {/* Glass of water */}
      <path d="M618 222h72l-8 118h-56z" fill="#F2FFFC" opacity=".55" />
      <path d="M620.5 258h67L682 340h-56z" fill="#92D2CB" />

      {/* Mug */}
      <path d="M776 270h14a20 20 0 0 1 0 40h-14" fill="none" stroke="#FFFAF7" strokeWidth="11" />
      <path d="M704 252h76v62a26 26 0 0 1-26 26h-24a26 26 0 0 1-26-26z" fill="#FFFAF7" />

      {/* Capsules and leaves, visible on wider screens */}
      <g transform="rotate(-8 270 318)">
        <path d="M270 298h-36a20 20 0 0 0 0 40h36z" fill="#FFAF87" />
        <path d="M270 298h36a20 20 0 0 1 0 40h-36z" fill="#FFFAF7" />
      </g>
      <g fill="#4CE0B3">
        <path d="M960 340c-6-60 10-110 52-140 14 54-4 108-52 140z" />
        <path d="M954 340c-46-14-70-50-66-98 42 12 68 48 66 98z" />
        <path d="M966 340c18-40 52-58 94-50-12 36-48 54-94 50z" />
      </g>
      <path d="M0 338h1200v22H0z" fill="#FFDBCB" />
    </svg>
  );
}
