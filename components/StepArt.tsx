/** Decorative pictures for the three steps. CSS crops each one to its own shape. */
const svgProps = {
  className: "step-art",
  viewBox: "0 0 260 260",
  "aria-hidden": true,
  focusable: false,
} as const;

export function LookUpArt() {
  return (
    <svg {...svgProps}>
      <path d="M0 0h260v260H0z" fill="#FFFAF7" />
      <path d="M0 196h260v64H0z" fill="#4CE0B3" />
      <rect x="76" y="50" width="82" height="30" rx="8" fill="#141D1C" />
      <rect x="66" y="76" width="102" height="138" rx="20" fill="#ED6A5E" />
      <path d="M66 112h102v66H66z" fill="#FFFAF7" />
      <path d="M80 130h48M80 145h34M80 160h42" stroke="#377771" strokeWidth="6" strokeLinecap="round" />
      <path d="M190 180l30 32" stroke="#141D1C" strokeWidth="16" strokeLinecap="round" />
      <circle cx="164" cy="152" r="38" fill="#DBE5E2" stroke="#377771" strokeWidth="11" />
      <g transform="rotate(35 164 152)">
        <path d="M153 152v-10a11 11 0 0 1 22 0v10z" fill="#FF8E72" />
        <path d="M153 152v10a11 11 0 0 0 22 0v-10z" fill="#377771" />
      </g>
    </svg>
  );
}

export function TimeArt() {
  return (
    <svg {...svgProps}>
      <path d="M0 0h130v260H0z" fill="#FFDBCB" />
      <path d="M130 0h130v260H130z" fill="#377771" />
      <circle cx="78" cy="104" r="28" fill="#ED6A5E" />
      <path
        d="M78 58v-10M78 160v-10M32 104H22M45 71l-7-7M111 71l7-7M45 137l-7 7M111 137l7 7"
        stroke="#ED6A5E"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path d="M214 124a34 34 0 1 1-30-50 27 27 0 0 0 30 50z" fill="#FFFAF7" />
      <path d="M212 70l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#4CE0B3" />
      <path d="M130 184H92a24 24 0 0 0 0 48h38z" fill="#FF8E72" />
      <path d="M130 184h38a24 24 0 0 1 0 48h-38z" fill="#4CE0B3" />
    </svg>
  );
}

export function CheckArt() {
  return (
    <svg {...svgProps}>
      <path d="M0 0h260v260H0z" fill="#377771" />
      <circle cx="200" cy="60" r="96" fill="#4CE0B3" />
      <rect x="52" y="44" width="142" height="180" rx="18" fill="#FFFAF7" />
      <rect x="92" y="32" width="62" height="26" rx="10" fill="#141D1C" />
      <g fill="#ED6A5E">
        <rect x="72" y="80" width="28" height="28" rx="8" />
        <rect x="72" y="124" width="28" height="28" rx="8" />
      </g>
      <rect x="73.5" y="169.5" width="25" height="25" rx="7" fill="none" stroke="#6F7977" strokeWidth="3" />
      <path
        d="M79 94l6 6 10-11M79 138l6 6 10-11"
        fill="none"
        stroke="#FFFAF7"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M114 94h58M114 138h44M114 182h52" stroke="#BFC9C6" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}
