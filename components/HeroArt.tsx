/** Decorative 1970s-style arches around a day-and-night capsule. */
export function HeroArt() {
  const arches = [
    { r: 218, color: "#FA699E" },
    { r: 182, color: "#FF9FC7" },
    { r: 146, color: "#4ADD82" },
    { r: 110, color: "#B3175A" },
  ];

  return (
    <svg className="hero-art" viewBox="0 0 480 420" aria-hidden="true" focusable="false">
      <g fill="none" strokeWidth="26">
        {arches.map(({ r, color }) => (
          <path
            key={color}
            className="arch"
            pathLength="1"
            stroke={color}
            d={`M${240 - r} 420V${240}a${r} ${r} 0 0 1 ${r * 2} 0V420`}
          />
        ))}
      </g>
      <g transform="rotate(18 240 290)">
        <path d="M190 285v-45a50 50 0 0 1 100 0v45z" fill="#FF9FC7" />
        <path d="M190 285v45a50 50 0 0 0 100 0v-45z" fill="#4ADD82" />
        <circle cx="240" cy="243" r="17" fill="#4A0F2B" />
        <path d="M250 347a20 20 0 1 1 0-34 17 17 0 0 0 0 34z" fill="#4A0F2B" />
      </g>
    </svg>
  );
}
