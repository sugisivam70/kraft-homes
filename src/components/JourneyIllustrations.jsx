// Minimal Architectural Line Illustrations for the 8-Stage Kraft Homes Journey
// Styled in Carbon Black (#141414), Warm Bronze (#B39A7D), and Brand Red (#D71920)

export default function JourneyIllustration({ stageNumber, isActive = false }) {
  const accent = isActive ? '#D71920' : '#B39A7D';
  const stroke = '#141414';

  switch (stageNumber) {
    case '01':
      // 01 — WE UNDERSTAND: Dialogue & lifestyle spatial sketch
      return (
        <svg viewBox="0 0 96 64" className="w-16 h-11" fill="none" aria-hidden="true">
          <rect x="10" y="12" width="44" height="32" rx="2" stroke={stroke} strokeWidth="1.5" />
          <path d="M22 44 L18 53 L30 44" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="18" y1="23" x2="44" y2="23" stroke={accent} strokeWidth="1.6" />
          <line x1="18" y1="31" x2="38" y2="31" stroke={stroke} strokeWidth="1.2" opacity="0.5" />
          <rect x="46" y="20" width="38" height="28" rx="2" fill="#F7F5F0" stroke={accent} strokeWidth="1.5" />
          <circle cx="58" cy="34" r="4" stroke={stroke} strokeWidth="1.4" />
          <path d="M67 34 H77 M72 29 V39" stroke="#D71920" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case '02':
      // 02 — WE PLAN: Site measurements, laser scale & quotation
      return (
        <svg viewBox="0 0 96 64" className="w-16 h-11" fill="none" aria-hidden="true">
          <rect x="12" y="14" width="54" height="38" stroke={stroke} strokeWidth="1.5" />
          <line x1="20" y1="24" x2="58" y2="24" stroke={stroke} strokeWidth="1.2" opacity="0.45" />
          <line x1="20" y1="33" x2="48" y2="33" stroke={stroke} strokeWidth="1.2" opacity="0.45" />
          <line x1="20" y1="42" x2="40" y2="42" stroke={accent} strokeWidth="1.5" />
          <path d="M68 12 H84 V52 H68" stroke={accent} strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="76" cy="32" r="4.5" stroke="#D71920" strokeWidth="1.6" />
          <line x1="76" y1="16" x2="76" y2="24" stroke={stroke} strokeWidth="1.2" />
          <line x1="76" y1="40" x2="76" y2="48" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );

    case '03':
      // 03 — WE DESIGN: 2D blueprint morphing into 3D kitchen perspective
      return (
        <svg viewBox="0 0 96 64" className="w-16 h-11" fill="none" aria-hidden="true">
          <path d="M12 46 L12 18 L48 12 L48 40 Z" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M48 12 L84 20 L84 48 L48 40" stroke={accent} strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="28" y1="15" x2="28" y2="43" stroke={stroke} strokeWidth="1.1" opacity="0.45" />
          <rect x="56" y="24" width="18" height="14" stroke="#D71920" strokeWidth="1.4" />
          <line x1="12" y1="53" x2="84" y2="53" stroke={accent} strokeWidth="1.2" strokeDasharray="3 3" />
        </svg>
      );

    case '04':
      // 04 — YOU APPROVE: Signed specification elevation & red approval mark
      return (
        <svg viewBox="0 0 96 64" className="w-16 h-11" fill="none" aria-hidden="true">
          <rect x="18" y="10" width="46" height="44" rx="1" stroke={stroke} strokeWidth="1.5" />
          <rect x="25" y="18" width="32" height="12" stroke={accent} strokeWidth="1.3" />
          <line x1="25" y1="36" x2="46" y2="36" stroke={stroke} strokeWidth="1.2" opacity="0.5" />
          <line x1="25" y1="43" x2="40" y2="43" stroke={stroke} strokeWidth="1.2" opacity="0.5" />
          <circle cx="66" cy="40" r="12" fill="#F7F5F0" stroke="#D71920" strokeWidth="1.8" />
          <path d="M60 40 L64 44 L73 35" stroke="#D71920" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case '05':
      // 05 — WE GET THINGS READY: Precision modules, finishes & hardware preparation
      return (
        <svg viewBox="0 0 96 64" className="w-16 h-11" fill="none" aria-hidden="true">
          <rect x="12" y="14" width="24" height="38" stroke={stroke} strokeWidth="1.5" />
          <line x1="12" y1="28" x2="36" y2="28" stroke={accent} strokeWidth="1.4" />
          <line x1="12" y1="40" x2="36" y2="40" stroke={accent} strokeWidth="1.4" />
          <rect x="42" y="20" width="20" height="32" stroke={accent} strokeWidth="1.5" />
          <rect x="68" y="14" width="16" height="38" stroke={stroke} strokeWidth="1.5" />
          <circle cx="76" cy="24" r="3" fill="#D71920" />
          <line x1="71" y1="34" x2="81" y2="34" stroke={stroke} strokeWidth="1.3" />
          <line x1="71" y1="41" x2="81" y2="41" stroke={stroke} strokeWidth="1.3" />
        </svg>
      );

    case '06':
      // 06 — WE INSTALL: On-site alignment & precision modular fitting
      return (
        <svg viewBox="0 0 96 64" className="w-16 h-11" fill="none" aria-hidden="true">
          <rect x="12" y="26" width="72" height="24" stroke={stroke} strokeWidth="1.5" />
          <line x1="36" y1="26" x2="36" y2="50" stroke={stroke} strokeWidth="1.3" />
          <line x1="60" y1="26" x2="60" y2="50" stroke={stroke} strokeWidth="1.3" />
          {/* Alignment Spirit Level on Counter */}
          <rect x="24" y="13" width="48" height="8" rx="1" fill="#F7F5F0" stroke={accent} strokeWidth="1.5" />
          <rect x="44" y="14" width="8" height="6" stroke="#D71920" strokeWidth="1.4" />
          <circle cx="48" cy="17" r="1.5" fill="#D71920" />
          <line x1="18" y1="32" x2="30" y2="32" stroke="#D71920" strokeWidth="1.5" />
        </svg>
      );

    case '07':
      // 07 — WE HAND OVER: Architectural threshold, key & completed living space
      return (
        <svg viewBox="0 0 96 64" className="w-16 h-11" fill="none" aria-hidden="true">
          <rect x="18" y="10" width="32" height="44" stroke={stroke} strokeWidth="1.5" />
          <path d="M50 10 L76 18 V54 H50" stroke={accent} strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="42" cy="34" r="2.2" fill="#D71920" />
          {/* Minimal architectural key icon */}
          <circle cx="67" cy="28" r="5" stroke="#D71920" strokeWidth="1.6" />
          <path d="M67 33 V46 M67 40 H72 M67 44 H71" stroke="#D71920" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case '08':
    default:
      // 08 — WE CARE: Enduring after-sales shield & dedicated support
      return (
        <svg viewBox="0 0 96 64" className="w-16 h-11" fill="none" aria-hidden="true">
          <path
            d="M48 10 L74 20 V34 C74 47 62 55 48 59 C34 55 22 47 22 34 V20 L48 10 Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M48 17 L66 24 V33 C66 42 57 48 48 51 C39 48 30 42 30 33 V24 L48 17 Z"
            stroke={accent}
            strokeWidth="1.2"
          />
          <path
            d="M41 34 C41 30 47 30 48 34 C49 30 55 30 55 34 C55 39 48 43 48 43 C48 43 41 39 41 34 Z"
            fill="#D71920"
            fillOpacity="0.9"
          />
        </svg>
      );
  }
}
