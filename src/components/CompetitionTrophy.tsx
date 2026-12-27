interface CompetitionTrophyProps {
  activeIndex: number;
  scrollProgress: number;
}

/**
 * Three bespoke architectural padel championship trophies rendered as crisp inline SVGs
 * (zero raster images). Transforms gently follow ScrollTrigger progress.
 */
export function CompetitionTrophy({ activeIndex, scrollProgress }: CompetitionTrophyProps) {
  // Subtle continuous tilt & vertical levitation tied to scroll progress
  const tiltDeg = Math.sin(scrollProgress * Math.PI * 2) * 3.5;
  const floatY = Math.cos(scrollProgress * Math.PI * 2) * -8;
  const glowScale = 0.94 + Math.sin(scrollProgress * Math.PI) * 0.14;

  const getLayerStyle = (idx: number) => {
    const isActive = idx === activeIndex;
    const delta = idx - activeIndex;
    return {
      opacity: isActive ? 1 : 0,
      transform: isActive
        ? `translate3d(0, ${floatY.toFixed(1)}px, 0) rotate(${tiltDeg.toFixed(2)}deg) scale(1)`
        : `translate3d(0, ${delta > 0 ? 34 : -34}px, 0) rotate(${delta > 0 ? 5 : -5}deg) scale(0.92)`,
      transition:
        'opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
    };
  };

  return (
    <div
      className="relative w-full h-full flex items-center justify-center select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Scroll-reactive ambient lime & slate spotlight behind the trophy */}
      <div
        className="absolute w-[min(86%,26rem)] aspect-square rounded-full blur-3xl bg-[radial-gradient(circle,rgba(199,247,17,0.22)_0%,rgba(199,247,17,0.06)_44%,rgba(10,10,10,0)_74%)] transition-transform duration-300"
        style={{ transform: `scale(${glowScale.toFixed(3)})` }}
      />

      {/* Soft grounded floor shadow ellipse */}
      <div className="absolute bottom-[6%] sm:bottom-[8%] w-[52%] max-w-[230px] h-6 rounded-full blur-xl bg-black/80" />
      <div className="absolute bottom-[8%] sm:bottom-[10%] w-[36%] max-w-[160px] h-[2px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(199,247,17,0.55)_0%,rgba(199,247,17,0)_75%)]" />

      {/* Trophy 01 — Friday Americano Open: The Glass Cup */}
      <svg
        viewBox="0 0 420 500"
        className="absolute w-[78%] max-w-[360px] h-full object-contain drop-shadow-[0_32px_48px_rgba(0,0,0,0.65)]"
        style={getLayerStyle(0)}
        fill="none"
      >
        <defs>
          <linearGradient id="t1-obsidian" x1="120" y1="60" x2="300" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B3D42" />
            <stop offset="32%" stopColor="#1B1C20" />
            <stop offset="68%" stopColor="#0E0F12" />
            <stop offset="100%" stopColor="#26282E" />
          </linearGradient>
          <linearGradient id="t1-metal" x1="110" y1="90" x2="310" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7C8088" />
            <stop offset="28%" stopColor="#E6E8EC" />
            <stop offset="56%" stopColor="#858A94" />
            <stop offset="82%" stopColor="#F5F6F8" />
            <stop offset="100%" stopColor="#5C6068" />
          </linearGradient>
          <linearGradient id="t1-lime" x1="120" y1="80" x2="300" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E8FF72" />
            <stop offset="48%" stopColor="#C7F711" />
            <stop offset="100%" stopColor="#86B200" />
          </linearGradient>
          <linearGradient id="t1-sheen" x1="168" y1="100" x2="212" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <linearGradient id="t1-plinth" x1="130" y1="395" x2="290" y2="460" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2C2E33" />
            <stop offset="50%" stopColor="#141518" />
            <stop offset="100%" stopColor="#0C0C0E" />
          </linearGradient>
        </defs>

        {/* Sculpted sculptural outer handles (panoramic glass-frame curves) */}
        <path
          d="M126 118 C70 118 68 206 138 228"
          stroke="url(#t1-metal)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M294 118 C350 118 352 206 282 228"
          stroke="url(#t1-metal)"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Chalice main body */}
        <path
          d="M124 102 L296 102 L276 232 C270 272 246 298 210 302 C174 298 150 272 144 232 Z"
          fill="url(#t1-obsidian)"
        />
        {/* Metallic bevel sheen on left face */}
        <path
          d="M138 106 L186 106 L176 244 C172 268 164 282 154 274 C146 266 140 248 138 226 Z"
          fill="url(#t1-sheen)"
        />
        {/* Perforated subtle padel motif inside chalice face */}
        <g fill="#C7F711" fillOpacity="0.26">
          <circle cx="190" cy="166" r="2.8" />
          <circle cx="210" cy="166" r="2.8" />
          <circle cx="230" cy="166" r="2.8" />
          <circle cx="180" cy="186" r="2.8" />
          <circle cx="200" cy="186" r="2.8" />
          <circle cx="220" cy="186" r="2.8" />
          <circle cx="240" cy="186" r="2.8" />
          <circle cx="190" cy="206" r="2.8" />
          <circle cx="210" cy="206" r="2.8" />
          <circle cx="230" cy="206" r="2.8" />
          <circle cx="200" cy="226" r="2.8" />
          <circle cx="220" cy="226" r="2.8" />
        </g>

        {/* Top rim interior glow + lip */}
        <ellipse cx="210" cy="102" rx="86" ry="15" fill="#131417" stroke="url(#t1-lime)" strokeWidth="4" />
        <ellipse cx="210" cy="102" rx="76" ry="9" fill="#0B0B0D" />
        <path
          d="M132 108 C154 121 266 121 288 108"
          stroke="url(#t1-metal)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Fluted architectural neck & collar */}
        <path d="M196 300 L224 300 L232 372 L188 372 Z" fill="url(#t1-obsidian)" />
        <rect x="190" y="298" width="40" height="8" rx="4" fill="url(#t1-metal)" />
        <rect x="180" y="366" width="60" height="9" rx="4.5" fill="url(#t1-lime)" />

        {/* Stepped championship plinth */}
        <path d="M150 375 L270 375 L284 404 L136 404 Z" fill="url(#t1-plinth)" />
        <path d="M130 404 L290 404 L302 456 L118 456 Z" fill="url(#t1-obsidian)" />
        <rect x="148" y="424" width="124" height="3" rx="1.5" fill="url(#t1-lime)" fillOpacity="0.88" />
        <rect x="122" y="454" width="176" height="4" rx="2" fill="url(#t1-metal)" fillOpacity="0.55" />
      </svg>

      {/* Trophy 02 — Cadence Coastal Cup: The Coastal Disc */}
      <svg
        viewBox="0 0 420 500"
        className="absolute w-[78%] max-w-[360px] h-full object-contain drop-shadow-[0_32px_48px_rgba(0,0,0,0.65)]"
        style={getLayerStyle(1)}
        fill="none"
      >
        <defs>
          <linearGradient id="t2-ring" x1="88" y1="84" x2="332" y2="330" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F4F6F9" />
            <stop offset="28%" stopColor="#8F949E" />
            <stop offset="56%" stopColor="#ECEEF2" />
            <stop offset="82%" stopColor="#4B4E56" />
            <stop offset="100%" stopColor="#D6D9DF" />
          </linearGradient>
          <linearGradient id="t2-core" x1="120" y1="100" x2="300" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#26282F" />
            <stop offset="52%" stopColor="#0E0F12" />
            <stop offset="100%" stopColor="#1E2026" />
          </linearGradient>
          <linearGradient id="t2-lime" x1="100" y1="90" x2="320" y2="310" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ECFF85" />
            <stop offset="50%" stopColor="#C7F711" />
            <stop offset="100%" stopColor="#7DA800" />
          </linearGradient>
          <linearGradient id="t2-base" x1="130" y1="360" x2="290" y2="458" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2A2C32" />
            <stop offset="50%" stopColor="#121316" />
            <stop offset="100%" stopColor="#202228" />
          </linearGradient>
        </defs>

        {/* Outer sculpted championship titanium ring */}
        <circle cx="210" cy="206" r="118" fill="none" stroke="url(#t2-ring)" strokeWidth="18" />
        {/* Electric lime arc accent sweeping along top-right */}
        <path
          d="M210 88 A118 118 0 0 1 324 236"
          fill="none"
          stroke="url(#t2-lime)"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Recessed obsidian padel-face disc */}
        <circle cx="210" cy="206" r="88" fill="url(#t2-core)" />
        {/* Fine architectural diagonal gloss */}
        <path
          d="M148 142 C178 118 228 114 268 138 L156 268 C132 234 128 178 148 142 Z"
          fill="white"
          fillOpacity="0.06"
        />

        {/* Balanced perforated padel racket pattern inside monolith */}
        <g fill="#C7F711" fillOpacity="0.34">
          <circle cx="192" cy="166" r="3.4" />
          <circle cx="210" cy="166" r="3.4" />
          <circle cx="228" cy="166" r="3.4" />
          <circle cx="176" cy="186" r="3.4" />
          <circle cx="194" cy="186" r="3.4" />
          <circle cx="210" cy="186" r="3.4" />
          <circle cx="226" cy="186" r="3.4" />
          <circle cx="244" cy="186" r="3.4" />
          <circle cx="176" cy="206" r="3.4" />
          <circle cx="194" cy="206" r="3.4" />
          <circle cx="210" cy="206" r="4.2" fill="#C7F711" fillOpacity="0.9" />
          <circle cx="226" cy="206" r="3.4" />
          <circle cx="244" cy="206" r="3.4" />
          <circle cx="176" cy="226" r="3.4" />
          <circle cx="194" cy="226" r="3.4" />
          <circle cx="210" cy="226" r="3.4" />
          <circle cx="226" cy="226" r="3.4" />
          <circle cx="244" cy="226" r="3.4" />
          <circle cx="192" cy="246" r="3.4" />
          <circle cx="210" cy="246" r="3.4" />
          <circle cx="228" cy="246" r="3.4" />
        </g>

        {/* Sculpted center strut + tapered monolith plinth */}
        <path d="M196 320 L224 320 L236 376 L184 376 Z" fill="url(#t2-ring)" />
        <rect x="172" y="370" width="76" height="8" rx="4" fill="url(#t2-lime)" />
        <path d="M138 378 L282 378 L296 456 L124 456 Z" fill="url(#t2-base)" />
        <rect x="158" y="418" width="104" height="3" rx="1.5" fill="url(#t2-ring)" fillOpacity="0.7" />
        <rect x="128" y="454" width="164" height="4" rx="2" fill="url(#t2-lime)" fillOpacity="0.65" />
      </svg>

      {/* Trophy 03 — Premier Doubles League: The Twin Pillar */}
      <svg
        viewBox="0 0 420 500"
        className="absolute w-[78%] max-w-[360px] h-full object-contain drop-shadow-[0_32px_48px_rgba(0,0,0,0.65)]"
        style={getLayerStyle(2)}
        fill="none"
      >
        <defs>
          <radialGradient id="t3-ball" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#F4FF9B" />
            <stop offset="45%" stopColor="#C7F711" />
            <stop offset="100%" stopColor="#5D7D00" />
          </radialGradient>
          <linearGradient id="t3-blade-left" x1="120" y1="80" x2="210" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F2F4F8" />
            <stop offset="35%" stopColor="#8A909B" />
            <stop offset="72%" stopColor="#26282E" />
            <stop offset="100%" stopColor="#141518" />
          </linearGradient>
          <linearGradient id="t3-blade-right" x1="210" y1="80" x2="300" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5C6069" />
            <stop offset="32%" stopColor="#DDE0E6" />
            <stop offset="72%" stopColor="#1F2126" />
            <stop offset="100%" stopColor="#0E0F12" />
          </linearGradient>
          <linearGradient id="t3-base" x1="124" y1="390" x2="296" y2="460" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2C2E35" />
            <stop offset="50%" stopColor="#121316" />
            <stop offset="100%" stopColor="#202227" />
          </linearGradient>
        </defs>

        {/* Orbital lime halo ring around levitating championship sphere */}
        <ellipse
          cx="210"
          cy="144"
          rx="86"
          ry="24"
          transform="rotate(-14 210 144)"
          stroke="#C7F711"
          strokeOpacity="0.65"
          strokeWidth="3"
        />

        {/* Levitating championship padel ball sphere */}
        <circle cx="210" cy="144" r="46" fill="url(#t3-ball)" />
        {/* Clean minimal regulation padel seam arc */}
        <path
          d="M174 120 C196 138 224 148 250 130"
          stroke="#0A0A0A"
          strokeOpacity="0.22"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M174 166 C198 150 226 154 244 176"
          stroke="#FFFFFF"
          strokeOpacity="0.35"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Twin sculpted architectural blades symbolizing doubles partners */}
        <path
          d="M138 148 C134 252 162 326 204 378 L184 378 C142 326 112 246 118 144 C120 124 138 124 138 148 Z"
          fill="url(#t3-blade-left)"
        />
        <path
          d="M282 148 C286 252 258 326 216 378 L236 378 C278 326 308 246 302 144 C300 124 282 124 282 148 Z"
          fill="url(#t3-blade-right)"
        />
        {/* Inner slim lime vertical light blade */}
        <rect x="207" y="216" width="6" height="156" rx="3" fill="#C7F711" fillOpacity="0.88" />

        {/* Architectural stepped plinth */}
        <rect x="158" y="376" width="104" height="14" rx="4" fill="#2A2C32" />
        <rect x="132" y="390" width="156" height="66" rx="8" fill="url(#t3-base)" />
        <rect x="154" y="422" width="112" height="3" rx="1.5" fill="#C7F711" fillOpacity="0.85" />
        <rect x="138" y="454" width="144" height="4" rx="2" fill="#E6E8EC" fillOpacity="0.45" />
      </svg>
    </div>
  );
}
