export function TechIcon({ id, size = 24 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': true,
    style: { display: 'block', flexShrink: 0 },
  };

  switch (id) {
    case 'react':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#61DAFB"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#61DAFB"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg {...common}>
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E" />
          <path
            d="M11.6 15.9c0 1.45-.85 2.15-2.1 2.15-.95 0-1.6-.45-1.95-1.1l1.15-.7c.2.35.4.65.85.65.45 0 .75-.18.75-.85v-4.55h1.3v4.4Zm1.5.55 1.15-.68c.3.5.68.88 1.38.88.58 0 .95-.28.95-.68 0-.48-.38-.65-1-.92l-.35-.15c-1-.43-1.65-.96-1.65-2.1 0-1.05.8-1.85 2.05-1.85.88 0 1.52.3 1.98 1.1l-1.1.7c-.24-.42-.5-.6-.88-.6-.4 0-.65.25-.65.6 0 .42.25.58.85.84l.35.15c1.18.5 1.85 1.02 1.85 2.18 0 1.25-.98 1.93-2.3 1.93-1.28 0-2.1-.62-2.63-1.45Z"
            fill="#1E1E1E"
          />
        </svg>
      );

    case 'html':
      return (
        <svg {...common}>
          <path d="M3.5 2.5h17l-1.55 17.1L12 21.5l-6.95-1.9L3.5 2.5Z" fill="#E34F26" />
          <path d="M12 4v15.95l5.6-1.55L18.85 4H12Z" fill="#EF652A" />
          <path
            d="M12 9.4H8.65L8.42 6.8H12V4.7H6.15l.6 6.8H12V9.4Zm0 6.1-.02.01-2.4-.65-.15-1.7H7.32l.28 3.35 4.38 1.22.02-.01V15.5Z"
            fill="#EBEBEB"
          />
          <path
            d="M12 9.4v2.1h2.98l-.28 3.36-2.7.73v2.18l4.4-1.22.4-4.55.1-1.15.2-1.45H12Zm0-4.7v2.1h5.65l.18-2.1H12Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'php':
      return (
        <svg {...common}>
          <ellipse cx="12" cy="12" rx="10.5" ry="6.2" fill="#777BB4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="5.2" stroke="rgba(255,255,255,0.28)" strokeWidth="0.7" />
          <text
            x="12"
            y="14.1"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="6.6"
            fontWeight="700"
            fontStyle="italic"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            letterSpacing="-0.3"
          >
            php
          </text>
        </svg>
      );

    case 'python':
      return (
        <svg {...common}>
          <path
            d="M11.9 2.5c-4.7 0-4.4 2.04-4.4 2.04v2.1h4.5v.63H5.7S2.5 6.9 2.5 11.6c0 4.7 2.8 4.53 2.8 4.53h1.66v-2.18s-.09-2.8 2.75-2.8h4.73s2.66.04 2.66-2.57V5.17S17.5 2.5 11.9 2.5Zm-2.62 1.56a.83.83 0 1 1 0 1.66.83.83 0 0 1 0-1.66Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21.5c4.7 0 4.4-2.04 4.4-2.04v-2.1H12v-.63h6.3s3.2.37 3.2-4.33c0-4.7-2.8-4.53-2.8-4.53h-1.66v2.18s.09 2.8-2.75 2.8H9.56s-2.66-.04-2.66 2.57v3.41s-.4 2.67 5.2 2.67Zm2.62-1.56a.83.83 0 1 1 0-1.66.83.83 0 0 1 0 1.66Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'java':
      return (
        <svg {...common}>
          <path
            d="M9.6 15.8c-1.8.4-1.2 1.1.4 1.3 1.9.25 4.9.15 6.5-.35.5-.15.6-.4.25-.55"
            stroke="#5382A1"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M8.8 18.2c-2.2.5-1.2 1.35.95 1.6 2.5.3 6.2.12 7.8-.65.6-.3.3-.65-.2-.75"
            stroke="#5382A1"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M7.5 11.4h7.8v2.15a3.2 3.2 0 0 1-3.2 3.2h-1.4a3.2 3.2 0 0 1-3.2-3.2V11.4Z"
            fill="#5382A1"
            fillOpacity="0.18"
            stroke="#5382A1"
            strokeWidth="1.35"
          />
          <path
            d="M15.3 11.8h1.15a1.65 1.65 0 0 1 0 3.3H15"
            stroke="#5382A1"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M11.6 9.5c-.8-1.2.9-2 .15-3.4-.5-.95-.1-1.7.75-2.6M14.1 9.3c-.6-.95.6-1.5.1-2.55"
            stroke="#E76F00"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'c':
      return (
        <svg {...common}>
          <path
            d="M12 2.2 20.5 7v10L12 21.8 3.5 17V7L12 2.2Z"
            fill="#00599C"
          />
          <path
            d="M20.5 12v5L12 21.8 3.5 17l8.5-5h8.5Z"
            fill="#004482"
          />
          <path
            d="M15.4 9.7A4.1 4.1 0 1 0 15.4 14.3"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'cpp':
      return (
        <svg {...common}>
          <path
            d="M12 2.2 20.5 7v10L12 21.8 3.5 17V7L12 2.2Z"
            fill="#00599C"
          />
          <path
            d="M20.5 12v5L12 21.8 3.5 17l8.5-5h8.5Z"
            fill="#004482"
          />
          <path
            d="M12.6 9.5A3.6 3.6 0 1 0 12.6 14.5"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M14.4 11v2m-1-1h2M17.4 11v2m-1-1h2"
            stroke="#FFFFFF"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'kotlin':
      return (
        <svg {...common}>
          <defs>
            <linearGradient id="kotlin-logo-grad" x1="21" y1="3" x2="3" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E44857" />
              <stop offset="50%" stopColor="#C711E1" />
              <stop offset="100%" stopColor="#7F52FF" />
            </linearGradient>
          </defs>
          <path d="M21 21H3V3h18l-9 9 9 9Z" fill="url(#kotlin-logo-grad)" />
        </svg>
      );

    case 'mysql':
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6.2" rx="7.2" ry="2.6" fill="#00758F" fillOpacity="0.22" stroke="#00758F" strokeWidth="1.5" />
          <path
            d="M4.8 6.2v5.4c0 1.44 3.22 2.6 7.2 2.6s7.2-1.16 7.2-2.6V6.2"
            stroke="#00758F"
            strokeWidth="1.5"
          />
          <path
            d="M4.8 11.6v5.4c0 1.44 3.22 2.6 7.2 2.6s7.2-1.16 7.2-2.6v-5.4"
            stroke="#F29111"
            strokeWidth="1.5"
          />
          <circle cx="15.5" cy="9.2" r="0.9" fill="#F29111" />
        </svg>
      );

    default:
      return null;
  }
}
