import React from 'react';

/**
 * Distinctive floral gemstone-inspired monogram SVG for YASASWINI.
 * Combines an octagonal emerald-cut facet frame, four symmetrical botanical petals,
 * starlight prong accents, and an intertwined architectural 'Y' crest.
 */
export function YasaswiniMonogram({ size = 40, className = '', animated = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`yasaswini-monogram ${animated ? 'is-animated' : ''} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="yasaswiniGoldGrad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E5C99A" />
          <stop offset="50%" stopColor="#C6A16B" />
          <stop offset="100%" stopColor="#9A7847" />
        </linearGradient>
      </defs>

      {/* Outer floral halo petals */}
      <path
        d="M32 4C36 13 38 18 32 24C26 18 28 13 32 4Z"
        stroke="url(#yasaswiniGoldGrad)"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M32 60C36 51 38 46 32 40C26 46 28 51 32 60Z"
        stroke="url(#yasaswiniGoldGrad)"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M4 32C13 28 18 26 24 32C18 38 13 36 4 32Z"
        stroke="url(#yasaswiniGoldGrad)"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M60 32C51 28 46 26 40 32C46 38 51 36 60 32Z"
        stroke="url(#yasaswiniGoldGrad)"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />

      {/* Diagonal delicate botanical leaves */}
      <path
        d="M12.5 12.5C19.5 15.5 22.5 18.5 24 24C18.5 22.5 15.5 19.5 12.5 12.5Z"
        stroke="url(#yasaswiniGoldGrad)"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <path
        d="M51.5 12.5C44.5 15.5 41.5 18.5 40 24C45.5 22.5 48.5 19.5 51.5 12.5Z"
        stroke="url(#yasaswiniGoldGrad)"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <path
        d="M12.5 51.5C19.5 48.5 22.5 45.5 24 40C18.5 41.5 15.5 44.5 12.5 51.5Z"
        stroke="url(#yasaswiniGoldGrad)"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <path
        d="M51.5 51.5C44.5 48.5 41.5 45.5 40 40C45.5 41.5 48.5 44.5 51.5 51.5Z"
        stroke="url(#yasaswiniGoldGrad)"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />

      {/* Central emerald-cut octagonal gemstone frame */}
      <polygon
        points="24,14 40,14 50,24 50,40 40,50 24,50 14,40 14,24"
        stroke="url(#yasaswiniGoldGrad)"
        strokeWidth="1.25"
        fill="rgba(18, 58, 44, 0.45)"
      />
      <polygon
        points="26.5,18.5 37.5,18.5 45.5,26.5 45.5,37.5 37.5,45.5 26.5,45.5 18.5,37.5 18.5,26.5"
        stroke="url(#yasaswiniGoldGrad)"
        strokeWidth="0.75"
        strokeOpacity="0.6"
      />

      {/* Architectural serif-inspired 'Y' monogram */}
      <path
        d="M25.5 24.5L32 33.2L38.5 24.5M32 33.2V41.5M29.2 41.5H34.8"
        stroke="#F4EFE5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Cardinal gemstone micro-beads */}
      <circle cx="32" cy="14" r="1.4" fill="#E5C99A" />
      <circle cx="32" cy="50" r="1.4" fill="#E5C99A" />
      <circle cx="14" cy="32" r="1.4" fill="#E5C99A" />
      <circle cx="50" cy="32" r="1.4" fill="#E5C99A" />
    </svg>
  );
}

/**
 * Full brand lockup pairing the floral gemstone monogram with the YASASWINI wordmark.
 */
export function YasaswiniWordmark({ size = 'md', showSubtitle = true }) {
  const iconSize = size === 'lg' ? 48 : size === 'sm' ? 32 : 38;
  return (
    <span className={`brand-lockup brand-lockup-${size}`}>
      <YasaswiniMonogram size={iconSize} />
      <span className="brand-wordmark-text">
        <span className="wordmark-title">YASASWINI</span>
        {showSubtitle && <span className="wordmark-sub">FINE JEWELLERY STUDIO</span>}
      </span>
    </span>
  );
}
