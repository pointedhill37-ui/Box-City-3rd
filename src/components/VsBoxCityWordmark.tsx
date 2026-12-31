import React from 'react';
import type { FighterPaletteId } from '../game/types';

export interface VsBoxCityWordmarkProps {
  palette: FighterPaletteId;
  focused: boolean;
  locked?: boolean;
  widthPx: number;
  floatDelaySec?: number;
  paused?: boolean;
}

type WordmarkStyleId =
  | 'chrome_logo'
  | 'dock_stencil'
  | 'comic_burst'
  | 'paint_splash'
  | 'club_neon'
  | 'carnival_woodblock'
  | 'flame_graffiti'
  | 'coliseum_gold'
  | 'penthouse_deco'
  | 'alley_wildstyle'
  | 'ghost_drip'
  | 'dragon_brush'
  | 'clown_splatter'
  | 'coach_autograph'
  | 'tiger_slash';

const PALETTE_TO_STYLE: Record<string, WordmarkStyleId> = {
  champ_joe: 'chrome_logo',
  champ_stone: 'dock_stencil',
  champ_hitman: 'comic_burst',
  champ_pacman: 'paint_splash',
  champ_sugar: 'club_neon',
  champ_gypsy: 'carnival_woodblock',
  street_red: 'flame_graffiti',
  champ_greatest: 'coliseum_gold',
  champ_champ: 'penthouse_deco',
  mask_up: 'alley_wildstyle',
  ghost: 'ghost_drip',
  dragon: 'dragon_brush',
  clown_boxer: 'clown_splatter',
  coach: 'coach_autograph',
  white_tiger: 'tiger_slash',
  twin_guard: 'club_neon',
};

interface StyleSpec {
  fontFamily: string;
  fontWeight: number;
  letterSpacing: string;
  layout: 'single' | 'stacked' | 'arched' | 'slanted_split';
  skewX: number;
  rotateDeg: number;
  extrudeLayers: number;
  extrudeDx: number;
  extrudeDy: number;
  extrudeColor: string;
  extrudeEdgeColor: string;
  strokeColor: string;
  strokeWidth: number;
  gradStops: Array<{ offset: string; color: string }>;
  gradAngle: { x1: string; y1: string; x2: string; y2: string };
  glowColor: string;
  accentColor: string;
  secondaryColor: string;
}

const STYLE_SPECS: Record<WordmarkStyleId, StyleSpec> = {
  // 1. Smoke: Original Box City thumbnail logo DNA — riveted chrome-to-crimson steel + horizontal red speed bars
  chrome_logo: {
    fontFamily: '"Anton", Impact, sans-serif',
    fontWeight: 900,
    letterSpacing: '0.04em',
    layout: 'single',
    skewX: -4,
    rotateDeg: -2,
    extrudeLayers: 9,
    extrudeDx: 1.5,
    extrudeDy: 2.0,
    extrudeColor: '#272c44',
    extrudeEdgeColor: '#05070e',
    strokeColor: '#0b0e18',
    strokeWidth: 7,
    gradStops: [
      { offset: '0%', color: '#93c5fd' },
      { offset: '34%', color: '#f8fafc' },
      { offset: '52%', color: '#fef08a' },
      { offset: '66%', color: '#dc2626' },
      { offset: '100%', color: '#7f1d1d' },
    ],
    gradAngle: { x1: '0%', y1: '0%', x2: '0%', y2: '100%' },
    glowColor: '#ef4444',
    accentColor: '#22c55e',
    secondaryColor: '#e2e8f0',
  },
  // 2. Stone Hands: Rugged Dockyard Stencil & Cracked Iron Block
  dock_stencil: {
    fontFamily: '"Black Ops One", Impact, sans-serif',
    fontWeight: 700,
    letterSpacing: '0.06em',
    layout: 'stacked',
    skewX: -6,
    rotateDeg: -3,
    extrudeLayers: 10,
    extrudeDx: -1.8,
    extrudeDy: 2.2,
    extrudeColor: '#450a0a',
    extrudeEdgeColor: '#05070e',
    strokeColor: '#0f172a',
    strokeWidth: 6.5,
    gradStops: [
      { offset: '0%', color: '#f8fafc' },
      { offset: '42%', color: '#cbd5e1' },
      { offset: '68%', color: '#ef4444' },
      { offset: '100%', color: '#991b1b' },
    ],
    gradAngle: { x1: '0%', y1: '0%', x2: '15%', y2: '100%' },
    glowColor: '#ef4444',
    accentColor: '#16a34a',
    secondaryColor: '#f8fafc',
  },
  // 3. Hitman: Giant Comic-Book Wall Mural exploding out of a halftone starburst
  comic_burst: {
    fontFamily: '"Bangers", Impact, cursive',
    fontWeight: 400,
    letterSpacing: '0.07em',
    layout: 'single',
    skewX: -10,
    rotateDeg: -5,
    extrudeLayers: 9,
    extrudeDx: 2.1,
    extrudeDy: 2.2,
    extrudeColor: '#090d16',
    extrudeEdgeColor: '#78350f',
    strokeColor: '#05070c',
    strokeWidth: 8,
    gradStops: [
      { offset: '0%', color: '#fef9c3' },
      { offset: '45%', color: '#facc15' },
      { offset: '100%', color: '#ea580c' },
    ],
    gradAngle: { x1: '0%', y1: '0%', x2: '0%', y2: '100%' },
    glowColor: '#facc15',
    accentColor: '#facc15',
    secondaryColor: '#ef4444',
  },
  // 4. Pop-Man: Electric Street Paint Wall Splash
  paint_splash: {
    fontFamily: '"Permanent Marker", cursive',
    fontWeight: 400,
    letterSpacing: '0.04em',
    layout: 'slanted_split',
    skewX: -8,
    rotateDeg: -6,
    extrudeLayers: 8,
    extrudeDx: 1.8,
    extrudeDy: 2.1,
    extrudeColor: '#1e3a8a',
    extrudeEdgeColor: '#05070e',
    strokeColor: '#05070e',
    strokeWidth: 7,
    gradStops: [
      { offset: '0%', color: '#e0f2fe' },
      { offset: '42%', color: '#38bdf8' },
      { offset: '100%', color: '#2563eb' },
    ],
    gradAngle: { x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
    glowColor: '#38bdf8',
    accentColor: '#facc15',
    secondaryColor: '#f43f5e',
  },
  // 5. Sweet Science: Floating 3D Club Neon Marquee Tubes
  club_neon: {
    fontFamily: '"Bungee Shade", Impact, cursive',
    fontWeight: 400,
    letterSpacing: '0.03em',
    layout: 'stacked',
    skewX: -3,
    rotateDeg: 2,
    extrudeLayers: 7,
    extrudeDx: 1.6,
    extrudeDy: 1.8,
    extrudeColor: '#4c1d95',
    extrudeEdgeColor: '#090514',
    strokeColor: '#1e1b4b',
    strokeWidth: 4.5,
    gradStops: [
      { offset: '0%', color: '#fdf4ff' },
      { offset: '45%', color: '#f0abfc' },
      { offset: '100%', color: '#c026d3' },
    ],
    gradAngle: { x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
    glowColor: '#d946ef',
    accentColor: '#fb7185',
    secondaryColor: '#38bdf8',
  },
  // 6. Gypsy King: Vintage Big-Top Carnival Arched Woodblock Poster
  carnival_woodblock: {
    fontFamily: '"Rye", Georgia, serif',
    fontWeight: 400,
    letterSpacing: '0.04em',
    layout: 'arched',
    skewX: 0,
    rotateDeg: 0,
    extrudeLayers: 9,
    extrudeDx: 0,
    extrudeDy: 2.3,
    extrudeColor: '#7f1d1d',
    extrudeEdgeColor: '#1a0606',
    strokeColor: '#1c0a0a',
    strokeWidth: 6.5,
    gradStops: [
      { offset: '0%', color: '#fef3c7' },
      { offset: '45%', color: '#fbbf24' },
      { offset: '82%', color: '#dc2626' },
      { offset: '100%', color: '#991b1b' },
    ],
    gradAngle: { x1: '0%', y1: '0%', x2: '0%', y2: '100%' },
    glowColor: '#f59e0b',
    accentColor: '#facc15',
    secondaryColor: '#dc2626',
  },
  // 7. Big G: Flaming Backyard Wet-Paint Graffiti Throw-Up
  flame_graffiti: {
    fontFamily: '"Rubik Wet Paint", Impact, cursive',
    fontWeight: 400,
    letterSpacing: '0.04em',
    layout: 'single',
    skewX: -6,
    rotateDeg: -3,
    extrudeLayers: 9,
    extrudeDx: 2.0,
    extrudeDy: 2.2,
    extrudeColor: '#431407',
    extrudeEdgeColor: '#090402',
    strokeColor: '#0c0502',
    strokeWidth: 7,
    gradStops: [
      { offset: '0%', color: '#fef08a' },
      { offset: '40%', color: '#fb923c' },
      { offset: '78%', color: '#ea580c' },
      { offset: '100%', color: '#b91c1c' },
    ],
    gradAngle: { x1: '0%', y1: '0%', x2: '0%', y2: '100%' },
    glowColor: '#f97316',
    accentColor: '#fde047',
    secondaryColor: '#dc2626',
  },
  // 8. The Greatest: Monumental Chiseled Coliseum Gold & Marble
  coliseum_gold: {
    fontFamily: '"Cinzel Decorative", Georgia, serif',
    fontWeight: 900,
    letterSpacing: '0.07em',
    layout: 'stacked',
    skewX: 0,
    rotateDeg: 0,
    extrudeLayers: 10,
    extrudeDx: 0,
    extrudeDy: 2.2,
    extrudeColor: '#713f12',
    extrudeEdgeColor: '#1c1917',
    strokeColor: '#1c1917',
    strokeWidth: 5.5,
    gradStops: [
      { offset: '0%', color: '#ffffff' },
      { offset: '36%', color: '#fef08a' },
      { offset: '70%', color: '#eab308' },
      { offset: '100%', color: '#a16207' },
    ],
    gradAngle: { x1: '0%', y1: '0%', x2: '10%', y2: '100%' },
    glowColor: '#fde047',
    accentColor: '#fef08a',
    secondaryColor: '#f59e0b',
  },
  // 9. The Champ: Penthouse 24K Art-Deco Skyscraper Gold Monument
  penthouse_deco: {
    fontFamily: '"Anton", Impact, sans-serif',
    fontWeight: 900,
    letterSpacing: '0.09em',
    layout: 'single',
    skewX: 0,
    rotateDeg: 0,
    extrudeLayers: 11,
    extrudeDx: 0,
    extrudeDy: 2.4,
    extrudeColor: '#78350f',
    extrudeEdgeColor: '#05070e',
    strokeColor: '#090d16',
    strokeWidth: 7,
    gradStops: [
      { offset: '0%', color: '#fffbeb' },
      { offset: '30%', color: '#fde68a' },
      { offset: '55%', color: '#f59e0b' },
      { offset: '82%', color: '#fef08a' },
      { offset: '100%', color: '#92400e' },
    ],
    gradAngle: { x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
    glowColor: '#f59e0b',
    accentColor: '#fde047',
    secondaryColor: '#ffffff',
  },
  // 10. Mask Up: Crazy Wildstyle Alley Graffiti Autograph Tag
  alley_wildstyle: {
    fontFamily: '"Sedgwick Ave Display", cursive',
    fontWeight: 400,
    letterSpacing: '0.03em',
    layout: 'slanted_split',
    skewX: -12,
    rotateDeg: -7,
    extrudeLayers: 9,
    extrudeDx: 2.2,
    extrudeDy: 2.0,
    extrudeColor: '#3b0764',
    extrudeEdgeColor: '#05070e',
    strokeColor: '#05070e',
    strokeWidth: 7.5,
    gradStops: [
      { offset: '0%', color: '#ecfccb' },
      { offset: '42%', color: '#4ade80' },
      { offset: '100%', color: '#15803d' },
    ],
    gradAngle: { x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
    glowColor: '#4ade80',
    accentColor: '#a855f7',
    secondaryColor: '#facc15',
  },
  // 11. Ghost: Dripping Spectral Wall Graffiti
  ghost_drip: {
    fontFamily: '"Creepster", cursive',
    fontWeight: 400,
    letterSpacing: '0.07em',
    layout: 'single',
    skewX: -6,
    rotateDeg: 3,
    extrudeLayers: 9,
    extrudeDx: -1.8,
    extrudeDy: 2.2,
    extrudeColor: '#1e1b4b',
    extrudeEdgeColor: '#030712',
    strokeColor: '#030712',
    strokeWidth: 7,
    gradStops: [
      { offset: '0%', color: '#fef3c7' },
      { offset: '48%', color: '#f59e0b' },
      { offset: '100%', color: '#78350f' },
    ],
    gradAngle: { x1: '0%', y1: '0%', x2: '0%', y2: '100%' },
    glowColor: '#d97706',
    accentColor: '#38bdf8',
    secondaryColor: '#fde68a',
  },
  // 12. Dragon: Ferocious Sumi-e Brush Calligraphy Autograph
  dragon_brush: {
    fontFamily: '"Kaushan Script", cursive',
    fontWeight: 400,
    letterSpacing: '0.03em',
    layout: 'slanted_split',
    skewX: -10,
    rotateDeg: -5,
    extrudeLayers: 8,
    extrudeDx: 2.0,
    extrudeDy: 2.0,
    extrudeColor: '#0c4a6e',
    extrudeEdgeColor: '#020617',
    strokeColor: '#020617',
    strokeWidth: 7,
    gradStops: [
      { offset: '0%', color: '#ffffff' },
      { offset: '45%', color: '#7dd3fc' },
      { offset: '100%', color: '#0284c7' },
    ],
    gradAngle: { x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
    glowColor: '#38bdf8',
    accentColor: '#ef4444',
    secondaryColor: '#e0f2fe',
  },
  // 13. Clown Boxer: Chaotic Carnival-Punk Graffiti Splatter
  clown_splatter: {
    fontFamily: '"Bangers", Impact, cursive',
    fontWeight: 400,
    letterSpacing: '0.08em',
    layout: 'stacked',
    skewX: 8,
    rotateDeg: 6,
    extrudeLayers: 9,
    extrudeDx: -2.1,
    extrudeDy: 2.1,
    extrudeColor: '#4c0519',
    extrudeEdgeColor: '#05070e',
    strokeColor: '#05070e',
    strokeWidth: 7.5,
    gradStops: [
      { offset: '0%', color: '#fef08a' },
      { offset: '45%', color: '#fb7185' },
      { offset: '100%', color: '#e11d48' },
    ],
    gradAngle: { x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
    glowColor: '#f43f5e',
    accentColor: '#a3e635',
    secondaryColor: '#38bdf8',
  },
  // 14. Coach: Crazy Sharpie Championship Autograph with Swoosh Flourish
  coach_autograph: {
    fontFamily: '"Permanent Marker", cursive',
    fontWeight: 400,
    letterSpacing: '0.05em',
    layout: 'single',
    skewX: -12,
    rotateDeg: -4,
    extrudeLayers: 8,
    extrudeDx: 1.8,
    extrudeDy: 2.0,
    extrudeColor: '#422006',
    extrudeEdgeColor: '#05070e',
    strokeColor: '#090d16',
    strokeWidth: 7,
    gradStops: [
      { offset: '0%', color: '#ffffff' },
      { offset: '38%', color: '#fde047' },
      { offset: '100%', color: '#ca8a04' },
    ],
    gradAngle: { x1: '0%', y1: '0%', x2: '0%', y2: '100%' },
    glowColor: '#facc15',
    accentColor: '#f8fafc',
    secondaryColor: '#f59e0b',
  },
  // 15. White Tiger: Razor Claw-Slashed Platinum & Ice 3D Tag
  tiger_slash: {
    fontFamily: '"Sedgwick Ave Display", cursive',
    fontWeight: 400,
    letterSpacing: '0.05em',
    layout: 'single',
    skewX: -9,
    rotateDeg: -2,
    extrudeLayers: 10,
    extrudeDx: 2.0,
    extrudeDy: 2.1,
    extrudeColor: '#1e293b',
    extrudeEdgeColor: '#020617',
    strokeColor: '#020617',
    strokeWidth: 7.5,
    gradStops: [
      { offset: '0%', color: '#ffffff' },
      { offset: '48%', color: '#e2e8f0' },
      { offset: '78%', color: '#94a3b8' },
      { offset: '100%', color: '#38bdf8' },
    ],
    gradAngle: { x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
    glowColor: '#e2e8f0',
    accentColor: '#ef4444',
    secondaryColor: '#38bdf8',
  },
};

/**
 * Renders a bespoke floating 3D graphic-art "BOX CITY" wordmark tailored to each
 * Versus Mode fighter (riveted chrome logo, graffiti wildstyle, comic paint burst,
 * neon marquee, carnival woodblock, calligraphy autograph, claw-slashed ice, etc.).
 */
export const VsBoxCityWordmark: React.FC<VsBoxCityWordmarkProps> = React.memo(
  ({ palette, focused, locked = false, widthPx, floatDelaySec = 0, paused = false }) => {
    const styleId: WordmarkStyleId = PALETTE_TO_STYLE[palette] ?? 'chrome_logo';
    const spec = STYLE_SPECS[styleId];
    const uid = `bc-wm-${palette}`;
    const heightPx = Math.round(widthPx * 0.56);

    const renderTextContent = (
      fill: string,
      stroke: string,
      strokeWidth: number,
      dx = 0,
      dy = 0,
      key?: string
    ) => {
      const commonStyle: React.CSSProperties = {
        fontFamily: spec.fontFamily,
        fontWeight: spec.fontWeight,
        letterSpacing: spec.letterSpacing,
        paintOrder: 'stroke fill',
        strokeLinejoin: 'round',
      };

      if (spec.layout === 'stacked') {
        return (
          <g key={key} transform={`translate(${dx}, ${dy})`}>
            <text
              x="260"
              y="102"
              textAnchor="middle"
              fontSize="106"
              fill={fill}
              stroke={stroke}
              strokeWidth={strokeWidth}
              style={{ ...commonStyle, letterSpacing: '0.14em' }}
            >
              BOX
            </text>
            <text
              x="260"
              y="224"
              textAnchor="middle"
              fontSize="100"
              fill={fill}
              stroke={stroke}
              strokeWidth={strokeWidth}
              style={{ ...commonStyle, letterSpacing: '0.16em' }}
            >
              CITY
            </text>
          </g>
        );
      }

      if (spec.layout === 'slanted_split') {
        return (
          <g key={key} transform={`translate(${dx}, ${dy})`}>
            <text
              x="146"
              y="112"
              textAnchor="middle"
              fontSize="108"
              fill={fill}
              stroke={stroke}
              strokeWidth={strokeWidth}
              style={commonStyle}
            >
              BOX
            </text>
            <text
              x="384"
              y="214"
              textAnchor="middle"
              fontSize="104"
              fill={fill}
              stroke={stroke}
              strokeWidth={strokeWidth}
              style={commonStyle}
            >
              CITY
            </text>
          </g>
        );
      }

      if (spec.layout === 'arched') {
        return (
          <g key={key} transform={`translate(${dx}, ${dy})`}>
            <text
              fontSize="78"
              fill={fill}
              stroke={stroke}
              strokeWidth={strokeWidth}
              style={commonStyle}
            >
              <textPath
                href={`#${uid}-arch`}
                startOffset="50%"
                textAnchor="middle"
              >
                BOX &#160; CITY
              </textPath>
            </text>
          </g>
        );
      }

      return (
        <g key={key} transform={`translate(${dx}, ${dy})`}>
          <text
            x="114"
            y="174"
            textAnchor="middle"
            fontSize="104"
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            style={commonStyle}
          >
            BOX
          </text>
          <text
            x="404"
            y="174"
            textAnchor="middle"
            fontSize="104"
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            style={commonStyle}
          >
            CITY
          </text>
        </g>
      );
    };

    // Use 4 evenly spaced extrusion slices spanning the full depth (identical solid 3D look at <50% SVG cost)
    const maxStep = Math.max(1, spec.extrudeLayers);
    const sliceCount = Math.min(4, maxStep);
    const extrudeIndices = Array.from({ length: sliceCount }, (_, idx) => {
      if (sliceCount === 1) return maxStep;
      const t = 1 - idx / (sliceCount - 1);
      return Number((1 + t * (maxStep - 1)).toFixed(2));
    });

    return (
      <div
        aria-hidden="true"
        style={{
          width: `${widthPx}px`,
          height: `${heightPx}px`,
          contain: 'layout style',
          animationDelay: focused ? `${floatDelaySec.toFixed(2)}s` : undefined,
          animationPlayState: paused ? 'paused' : 'running',
          filter: locked
            ? 'grayscale(0.88) brightness(0.45)'
            : focused && !paused
            ? `drop-shadow(0 0 18px ${spec.glowColor}88) drop-shadow(0 12px 18px rgba(0,0,0,0.9))`
            : 'none',
        }}
        className={`${focused ? 'animate-boxcity-float-3d' : ''} ${
          focused && !locked ? 'vs-wheel-glow' : ''
        } select-none pointer-events-none`}
      >
        <svg
          viewBox="0 0 520 290"
          className="w-full h-full overflow-visible"
          role="presentation"
        >
          <defs>
            <linearGradient
              id={`${uid}-fill`}
              x1={spec.gradAngle.x1}
              y1={spec.gradAngle.y1}
              x2={spec.gradAngle.x2}
              y2={spec.gradAngle.y2}
            >
              {spec.gradStops.map((s) => (
                <stop key={s.offset} offset={s.offset} stopColor={s.color} />
              ))}
            </linearGradient>

            <linearGradient id={`${uid}-gloss`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.48" />
              <stop offset="46%" stopColor="#ffffff" stopOpacity="0.06" />
              <stop offset="50%" stopColor="#000000" stopOpacity="0" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
            </linearGradient>

            <path
              id={`${uid}-arch`}
              d="M 28,208 Q 260,64 492,208"
              fill="none"
            />
          </defs>

          {/* Back graphic-art aura / wall paint / comic burst / marquee / calligraphy props */}
          <g
            transform={`translate(260 145) rotate(${spec.rotateDeg}) skewX(${spec.skewX}) translate(-260 -145)`}
          >
            {styleId === 'chrome_logo' && (
              <g opacity="0.92">
                {/* Horizontal crimson speed bars matching the Box City thumbnail cover logo */}
                {[-34, -14, 6, 26, 46].map((dy, i) => (
                  <React.Fragment key={i}>
                    <rect
                      x={12 - i * 4}
                      y={132 + dy}
                      width={62 + i * 3}
                      height={7}
                      rx={2}
                      fill="#dc2626"
                      stroke="#05070e"
                      strokeWidth="2"
                    />
                    <rect
                      x={446 + i}
                      y={132 + dy}
                      width={62 + i * 3}
                      height={7}
                      rx={2}
                      fill="#dc2626"
                      stroke="#05070e"
                      strokeWidth="2"
                    />
                  </React.Fragment>
                ))}
                {/* Faint emerald alley smoke curl */}
                <path
                  d="M 48,225 Q 145,254 260,236 T 472,222"
                  fill="none"
                  stroke="#22c55e"
                  strokeWidth="6"
                  strokeLinecap="round"
                  opacity="0.48"
                />
              </g>
            )}

            {styleId === 'dock_stencil' && (
              <g opacity="0.9">
                {/* Industrial dockyard steel plate & hazard chevron stripes */}
                <polygon
                  points="44,44 484,36 470,256 32,248"
                  fill="#0f172a"
                  fillOpacity="0.58"
                  stroke="#ef4444"
                  strokeWidth="4"
                />
                <rect x="52" y="236" width="130" height="8" fill="#16a34a" />
                <rect x="194" y="236" width="130" height="8" fill="#f8fafc" />
                <rect x="336" y="236" width="130" height="8" fill="#ef4444" />
              </g>
            )}

            {styleId === 'comic_burst' && (
              <g>
                {/* Explosive yellow & crimson comic-book POW starburst */}
                <polygon
                  points="260,8 302,68 378,24 374,90 462,68 422,126 508,148 430,180 484,234 392,226 396,282 320,240 260,286 206,240 128,278 134,224 42,232 94,180 14,148 100,126 60,68 148,90 146,24 218,68"
                  fill="#dc2626"
                  stroke="#05070e"
                  strokeWidth="6"
                  strokeLinejoin="round"
                  opacity="0.88"
                />
                <polygon
                  points="260,34 294,82 356,48 352,102 426,88 394,134 464,152 398,176 440,218 366,210 368,256 306,222 260,258 214,222 152,254 156,210 82,216 122,174 58,152 128,134 96,88 168,102 166,48 226,82"
                  fill="#facc15"
                  stroke="#05070e"
                  strokeWidth="4"
                  opacity="0.85"
                />
              </g>
            )}

            {styleId === 'paint_splash' && (
              <g>
                {/* Bold wall-paint roller swipe & flying spray droplets */}
                <path
                  d="M 38,108 Q 160,52 340,74 T 490,104 L 474,226 Q 310,258 156,232 T 46,204 Z"
                  fill="#1d4ed8"
                  fillOpacity="0.45"
                  stroke="#38bdf8"
                  strokeWidth="3.5"
                />
                <circle cx="52" cy="72" r="14" fill="#facc15" stroke="#05070e" strokeWidth="3" />
                <circle cx="476" cy="76" r="11" fill="#f43f5e" stroke="#05070e" strokeWidth="3" />
                <circle cx="454" cy="242" r="16" fill="#38bdf8" stroke="#05070e" strokeWidth="3" />
                <circle cx="88" cy="248" r="10" fill="#facc15" stroke="#05070e" strokeWidth="3" />
                <path
                  d="M 86,216 C 84,242 94,254 90,270"
                  stroke="#38bdf8"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path
                  d="M 416,210 C 414,242 426,256 420,276"
                  stroke="#facc15"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </g>
            )}

            {styleId === 'club_neon' && (
              <g>
                {/* Floating neon nightclub sign frame */}
                <rect
                  x="44"
                  y="32"
                  width="432"
                  height="226"
                  rx="24"
                  fill="#120624"
                  fillOpacity="0.58"
                  stroke="#e879f9"
                  strokeWidth="6"
                />
                <rect
                  x="56"
                  y="44"
                  width="408"
                  height="202"
                  rx="16"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                  strokeDasharray="16 8"
                  opacity="0.85"
                />
              </g>
            )}

            {styleId === 'carnival_woodblock' && (
              <g>
                {/* Big-top arched gold banner & glowing marquee bulbs */}
                <path
                  d="M 24,228 Q 260,82 496,228 L 472,262 Q 260,136 48,262 Z"
                  fill="#450a0a"
                  fillOpacity="0.72"
                  stroke="#fbbf24"
                  strokeWidth="5"
                />
                {/* Royal crown icon floating above the carnival arch */}
                <path
                  d="M 224,96 L 214,56 L 242,74 L 260,40 L 278,74 L 306,56 L 296,96 Z"
                  fill="#fbbf24"
                  stroke="#1c0a0a"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                {[68, 128, 192, 260, 328, 392, 452].map((bx, i) => {
                  const t = (bx - 260) / 230;
                  const by = 122 + t * t * 92;
                  return (
                    <circle
                      key={i}
                      cx={bx}
                      cy={by}
                      r="5.5"
                      fill="#fef08a"
                      stroke="#78350f"
                      strokeWidth="2"
                    />
                  );
                })}
              </g>
            )}

            {styleId === 'flame_graffiti' && (
              <g>
                {/* Backyard graffiti spray halo + fire licks + paint drips */}
                <path
                  d="M 48,184 Q 72,72 136,112 Q 186,28 248,92 Q 312,18 364,98 Q 428,48 474,166 Q 496,222 444,234 L 74,234 Q 26,224 48,184 Z"
                  fill="#7c2d12"
                  fillOpacity="0.52"
                  stroke="#fb923c"
                  strokeWidth="3.5"
                />
                {[118, 206, 314, 410].map((dx, i) => (
                  <path
                    key={i}
                    d={`M ${dx},212 L ${dx},${244 + (i % 2) * 20}`}
                    stroke={i % 2 === 0 ? '#f97316' : '#ef4444'}
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                ))}
              </g>
            )}

            {styleId === 'coliseum_gold' && (
              <g>
                {/* Chiseled Roman laurel & championship ring crest */}
                <ellipse
                  cx="260"
                  cy="148"
                  rx="222"
                  ry="112"
                  fill="#1c1917"
                  fillOpacity="0.45"
                  stroke="#fde047"
                  strokeWidth="4"
                  strokeDasharray="18 7"
                />
                <polygon
                  points="260,16 268,36 290,36 272,48 279,68 260,56 241,68 248,48 230,36 252,36"
                  fill="#fef08a"
                  stroke="#422006"
                  strokeWidth="2.5"
                />
              </g>
            )}

            {styleId === 'penthouse_deco' && (
              <g>
                {/* Art-Deco golden skyscraper wings & penthouse crown rays */}
                <polygon
                  points="14,126 112,92 112,208 14,174"
                  fill="#f59e0b"
                  fillOpacity="0.34"
                  stroke="#fde047"
                  strokeWidth="3.5"
                />
                <polygon
                  points="506,126 408,92 408,208 506,174"
                  fill="#f59e0b"
                  fillOpacity="0.34"
                  stroke="#fde047"
                  strokeWidth="3.5"
                />
                <line x1="60" y1="68" x2="460" y2="68" stroke="#fde047" strokeWidth="4" />
                <line x1="88" y1="224" x2="432" y2="224" stroke="#fde047" strokeWidth="4" />
              </g>
            )}

            {styleId === 'alley_wildstyle' && (
              <g>
                {/* Wildstyle graffiti directional arrows & aerosol spray dots */}
                <path
                  d="M 24,148 L 88,92 L 78,128 L 434,82 L 424,52 L 498,96 L 432,146 L 440,116 L 86,162 L 96,192 Z"
                  fill="#7e22ce"
                  fillOpacity="0.58"
                  stroke="#4ade80"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M 64,236 Q 220,278 446,220"
                  fill="none"
                  stroke="#facc15"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
                <circle cx="44" cy="76" r="8" fill="#4ade80" />
                <circle cx="478" cy="212" r="10" fill="#a855f7" />
              </g>
            )}

            {styleId === 'ghost_drip' && (
              <g>
                {/* Melting wall graffiti drips & eerie spectral aura */}
                {[92, 168, 254, 344, 426].map((dx, i) => (
                  <path
                    key={i}
                    d={`M ${dx},192 C ${dx - 4},228 ${dx + 6},246 ${dx},${256 + (i % 3) * 14}`}
                    stroke={i % 2 === 0 ? '#f59e0b' : '#38bdf8'}
                    strokeWidth="9"
                    strokeLinecap="round"
                    opacity="0.82"
                  />
                ))}
              </g>
            )}

            {styleId === 'dragon_brush' && (
              <g>
                {/* Sweeping martial-arts ink-brush arc + crimson hanko seal */}
                <path
                  d="M 26,214 Q 186,44 486,104 Q 316,136 116,256 Z"
                  fill="#0284c7"
                  fillOpacity="0.34"
                />
                <path
                  d="M 42,232 Q 248,266 474,198"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="10"
                  strokeLinecap="round"
                  opacity="0.88"
                />
                <rect
                  x="432"
                  y="36"
                  width="42"
                  height="42"
                  rx="6"
                  fill="#dc2626"
                  stroke="#fef2f2"
                  strokeWidth="3"
                />
                <circle cx="453" cy="57" r="9" fill="none" stroke="#fef2f2" strokeWidth="3" />
              </g>
            )}

            {styleId === 'clown_splatter' && (
              <g>
                {/* Chaotic carnival punk zigzag & neon paint splatters */}
                <polyline
                  points="26,86 78,44 128,94 184,36 246,84 308,34 366,86 426,38 492,84"
                  fill="none"
                  stroke="#a3e635"
                  strokeWidth="8"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <circle cx="62" cy="212" r="18" fill="#38bdf8" stroke="#05070e" strokeWidth="4" />
                <circle cx="458" cy="204" r="20" fill="#facc15" stroke="#05070e" strokeWidth="4" />
                <circle cx="476" cy="112" r="12" fill="#f43f5e" stroke="#05070e" strokeWidth="3" />
              </g>
            )}

            {styleId === 'coach_autograph' && (
              <g>
                {/* Bold crazy double-swoosh sharpie signature underline */}
                <path
                  d="M 44,218 Q 252,188 476,204 Q 288,236 118,248"
                  fill="none"
                  stroke="#facc15"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 44,218 Q 252,188 476,204 Q 288,236 118,248"
                  fill="none"
                  stroke="#05070e"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            )}

            {styleId === 'tiger_slash' && (
              <g>
                {/* Three glowing crimson-white claw slashes across the 3D platinum tag */}
                {[0, 1, 2].map((i) => (
                  <path
                    key={i}
                    d={`M ${88 + i * 68},254 Q ${210 + i * 54},136 ${332 + i * 44},26`}
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth={11 - i * 1.5}
                    strokeLinecap="round"
                    opacity="0.72"
                  />
                ))}
              </g>
            )}

            {/* True Multi-Slice 3D Extrusion Depth Stack */}
            {extrudeIndices.map((step, i) =>
              renderTextContent(
                i === 0 ? spec.extrudeEdgeColor : spec.extrudeColor,
                spec.extrudeEdgeColor,
                i === 0 ? spec.strokeWidth + 4.5 : spec.strokeWidth + 2.5,
                step * spec.extrudeDx,
                step * spec.extrudeDy,
                `ext-${i}`
              )
            )}

            {/* Primary Front Sculpted Graphic Face */}
            {renderTextContent(
              `url(#${uid}-fill)`,
              spec.strokeColor,
              spec.strokeWidth,
              0,
              0,
              'front-face'
            )}

            {/* Specular 3D Top Bevel Gloss Overlay */}
            {renderTextContent(
              `url(#${uid}-gloss)`,
              'none',
              0,
              0,
              -1,
              'front-gloss'
            )}

            {/* Foreground accent detail on select styles */}
            {styleId === 'tiger_slash' && (
              <g opacity="0.82">
                {[0, 1, 2].map((i) => (
                  <path
                    key={`fg-${i}`}
                    d={`M ${94 + i * 68},248 Q ${212 + i * 54},134 ${328 + i * 44},32`}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth={3.5 - i * 0.5}
                    strokeLinecap="round"
                  />
                ))}
              </g>
            )}
          </g>
        </svg>
      </div>
    );
  }
);

VsBoxCityWordmark.displayName = 'VsBoxCityWordmark';

export interface VsFighterNameLogoProps {
  palette: FighterPaletteId;
  name: string;
  focused: boolean;
  locked?: boolean;
  widthPx: number;
  floatDelaySec?: number;
  paused?: boolean;
}

/**
 * Renders each fighter's own name as a floating 3D graphic-art emblem hovering
 * across their stomach on the Versus Mode wheel, matching the exact font,
 * 3D extrusion, gradients, and visual style of their background BOX CITY logo.
 */
export const VsFighterNameLogo: React.FC<VsFighterNameLogoProps> = React.memo(
  ({ palette, name, focused, locked = false, widthPx, floatDelaySec = 0, paused = false }) => {
    const styleId: WordmarkStyleId = PALETTE_TO_STYLE[palette] ?? 'chrome_logo';
    const spec = STYLE_SPECS[styleId];
    const uid = `bc-nm-${palette}`;
    const displayText = name.toUpperCase();
    const charLen = displayText.length;

    // Fit short & long fighter names cleanly into the floating 3D emblem with zero clipping
    const baseFontSize =
      charLen <= 5
        ? 104
        : charLen <= 7
        ? 92
        : charLen <= 10
        ? 78
        : charLen <= 12
        ? 68
        : 60;
    const fontSize =
      styleId === 'coliseum_gold' || styleId === 'carnival_woodblock'
        ? Math.round(baseFontSize * 0.88)
        : styleId === 'club_neon'
        ? Math.round(baseFontSize * 0.86)
        : baseFontSize;

    const heightPx = Math.round(widthPx * 0.3);
    const extrudeCount = Math.min(8, spec.extrudeLayers);
    const nameSlices = Math.min(4, Math.max(1, extrudeCount));
    const extrudeIndices = Array.from({ length: nameSlices }, (_, idx) => {
      if (nameSlices === 1) return extrudeCount;
      const t = 1 - idx / (nameSlices - 1);
      return Number((1 + t * (extrudeCount - 1)).toFixed(2));
    });

    const commonTextStyle: React.CSSProperties = {
      fontFamily: spec.fontFamily,
      fontWeight: spec.fontWeight,
      letterSpacing: charLen >= 11 ? '0.03em' : spec.letterSpacing,
      paintOrder: 'stroke fill',
      strokeLinejoin: 'round',
    };

    return (
      <div
        aria-hidden="true"
        style={{
          width: `${widthPx}px`,
          height: `${heightPx}px`,
          contain: 'layout style',
          animationDelay: focused ? `${floatDelaySec.toFixed(2)}s` : undefined,
          animationPlayState: paused ? 'paused' : 'running',
          filter: locked
            ? 'grayscale(0.88) brightness(0.55)'
            : focused && !paused
            ? `drop-shadow(0 0 14px ${spec.glowColor}aa) drop-shadow(0 8px 14px rgba(0,0,0,0.92))`
            : 'none',
        }}
        className={`${focused ? 'animate-boxcity-float-3d' : ''} ${
          focused && !locked ? 'vs-wheel-glow' : ''
        } select-none pointer-events-none`}
      >
        <svg
          viewBox="0 0 600 180"
          className="w-full h-full overflow-visible"
          role="presentation"
        >
          <defs>
            <linearGradient
              id={`${uid}-fill`}
              x1={spec.gradAngle.x1}
              y1={spec.gradAngle.y1}
              x2={spec.gradAngle.x2}
              y2={spec.gradAngle.y2}
            >
              {spec.gradStops.map((s) => (
                <stop key={s.offset} offset={s.offset} stopColor={s.color} />
              ))}
            </linearGradient>

            <linearGradient id={`${uid}-gloss`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.52" />
              <stop offset="46%" stopColor="#ffffff" stopOpacity="0.06" />
              <stop offset="52%" stopColor="#000000" stopOpacity="0" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          <g
            transform={`translate(300 90) rotate(${(spec.rotateDeg * 0.7).toFixed(
              1
            )}) skewX(${(spec.skewX * 0.85).toFixed(1)}) translate(-300 -90)`}
          >
            {/* Compact thematic back accent ribbon/swoosh framing the 3D name over the fighter's stomach */}
            {styleId === 'chrome_logo' && (
              <g opacity="0.9">
                {[-18, 0, 18].map((dy, i) => (
                  <React.Fragment key={i}>
                    <rect
                      x={14 - i * 3}
                      y={86 + dy}
                      width={46}
                      height={6}
                      rx={2}
                      fill="#dc2626"
                      stroke="#05070e"
                      strokeWidth="2"
                    />
                    <rect
                      x={540 + i * 3}
                      y={86 + dy}
                      width={46}
                      height={6}
                      rx={2}
                      fill="#dc2626"
                      stroke="#05070e"
                      strokeWidth="2"
                    />
                  </React.Fragment>
                ))}
              </g>
            )}

            {(styleId === 'coach_autograph' ||
              styleId === 'alley_wildstyle' ||
              styleId === 'dragon_brush') && (
              <path
                d="M 52,146 Q 290,122 548,136 Q 340,162 126,166"
                fill="none"
                stroke={spec.accentColor}
                strokeWidth="8"
                strokeLinecap="round"
                opacity="0.92"
              />
            )}

            {(styleId === 'flame_graffiti' || styleId === 'ghost_drip') && (
              <g opacity="0.88">
                {[145, 255, 365, 455].map((dx, i) => (
                  <path
                    key={i}
                    d={`M ${dx},128 L ${dx},${156 + (i % 2) * 14}`}
                    stroke={i % 2 === 0 ? spec.glowColor : spec.accentColor}
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                ))}
              </g>
            )}

            {(styleId === 'club_neon' || styleId === 'penthouse_deco') && (
              <g opacity="0.88">
                <line
                  x1="64"
                  y1="32"
                  x2="536"
                  y2="32"
                  stroke={spec.accentColor}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <line
                  x1="88"
                  y1="152"
                  x2="512"
                  y2="152"
                  stroke={spec.glowColor}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* Multi-layer 3D Extrusion Depth */}
            {extrudeIndices.map((step, i) => (
              <text
                key={`nm-ext-${i}`}
                x={300 + step * spec.extrudeDx * 0.9}
                y={122 + step * spec.extrudeDy * 0.9}
                textAnchor="middle"
                fontSize={fontSize}
                fill={i === 0 ? spec.extrudeEdgeColor : spec.extrudeColor}
                stroke={spec.extrudeEdgeColor}
                strokeWidth={i === 0 ? spec.strokeWidth + 4.5 : spec.strokeWidth + 2.5}
                style={commonTextStyle}
              >
                {displayText}
              </text>
            ))}

            {/* Sculpted Front Face */}
            <text
              x="300"
              y="122"
              textAnchor="middle"
              fontSize={fontSize}
              fill={`url(#${uid}-fill)`}
              stroke={spec.strokeColor}
              strokeWidth={spec.strokeWidth + 0.5}
              style={commonTextStyle}
            >
              {displayText}
            </text>

            {/* Specular 3D Top Bevel Highlight */}
            <text
              x="300"
              y="121"
              textAnchor="middle"
              fontSize={fontSize}
              fill={`url(#${uid}-gloss)`}
              stroke="none"
              style={commonTextStyle}
            >
              {displayText}
            </text>

            {styleId === 'tiger_slash' && (
              <g opacity="0.78">
                {[0, 1, 2].map((i) => (
                  <path
                    key={`nm-slash-${i}`}
                    d={`M ${172 + i * 76},158 Q ${242 + i * 68},90 ${316 + i * 60},24`}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth={3 - i * 0.4}
                    strokeLinecap="round"
                  />
                ))}
              </g>
            )}
          </g>
        </svg>
      </div>
    );
  }
);

VsFighterNameLogo.displayName = 'VsFighterNameLogo';

export interface VsFighterInfoFloatProps {
  palette: FighterPaletteId;
  primaryLine: string;
  secondaryLine?: string;
  focused: boolean;
  locked?: boolean;
  defeated?: boolean;
  widthPx: number;
  floatDelaySec?: number;
  paused?: boolean;
}

const SOLID_INFO_STYLES: Record<
  WordmarkStyleId,
  { fontFamily: string; fontWeight: number; color: string; widthFactor: number }
> = {
  chrome_logo: {
    fontFamily: '"Anton", Impact, sans-serif',
    fontWeight: 400,
    color: '#f8fafc',
    widthFactor: 1.0,
  },
  dock_stencil: {
    fontFamily: '"Anton", Impact, sans-serif',
    fontWeight: 400,
    color: '#f87171',
    widthFactor: 1.0,
  },
  comic_burst: {
    fontFamily: '"Bangers", Impact, cursive',
    fontWeight: 400,
    color: '#fde047',
    widthFactor: 1.04,
  },
  paint_splash: {
    fontFamily: '"Permanent Marker", cursive',
    fontWeight: 400,
    color: '#38bdf8',
    widthFactor: 0.86,
  },
  club_neon: {
    fontFamily: '"Anton", Impact, sans-serif',
    fontWeight: 400,
    color: '#f0abfc',
    widthFactor: 1.0,
  },
  carnival_woodblock: {
    fontFamily: '"Anton", Impact, sans-serif',
    fontWeight: 400,
    color: '#fbbf24',
    widthFactor: 1.0,
  },
  flame_graffiti: {
    fontFamily: '"Bangers", Impact, cursive',
    fontWeight: 400,
    color: '#fb923c',
    widthFactor: 1.04,
  },
  coliseum_gold: {
    fontFamily: '"Anton", Impact, sans-serif',
    fontWeight: 400,
    color: '#fde047',
    widthFactor: 1.0,
  },
  penthouse_deco: {
    fontFamily: '"Anton", Impact, sans-serif',
    fontWeight: 400,
    color: '#fcd34d',
    widthFactor: 1.0,
  },
  alley_wildstyle: {
    fontFamily: '"Permanent Marker", cursive',
    fontWeight: 400,
    color: '#4ade80',
    widthFactor: 0.86,
  },
  ghost_drip: {
    fontFamily: '"Bangers", Impact, cursive',
    fontWeight: 400,
    color: '#fbbf24',
    widthFactor: 1.04,
  },
  dragon_brush: {
    fontFamily: '"Kaushan Script", cursive',
    fontWeight: 400,
    color: '#7dd3fc',
    widthFactor: 0.9,
  },
  clown_splatter: {
    fontFamily: '"Bangers", Impact, cursive',
    fontWeight: 400,
    color: '#fb7185',
    widthFactor: 1.04,
  },
  coach_autograph: {
    fontFamily: '"Permanent Marker", cursive',
    fontWeight: 400,
    color: '#fde047',
    widthFactor: 0.86,
  },
  tiger_slash: {
    fontFamily: '"Anton", Impact, sans-serif',
    fontWeight: 400,
    color: '#f1f5f9',
    widthFactor: 1.0,
  },
};

/**
 * Renders the fighter's home arena, lock/unlock status, and tagline/unlock hint
 * as bold, solid-colored, high-contrast floating 3D text underneath the spinning road.
 * Uses strictly solid non-hollow fonts and flat solid colors (zero fades) for instant legibility.
 */
export const VsFighterInfoFloat: React.FC<VsFighterInfoFloatProps> = React.memo(
  ({
    palette,
    primaryLine,
    secondaryLine,
    focused,
    locked = false,
    defeated = false,
    widthPx,
    floatDelaySec = 0,
    paused = false,
  }) => {
    const styleId: WordmarkStyleId = PALETTE_TO_STYLE[palette] ?? 'chrome_logo';
    const solidStyle = SOLID_INFO_STYLES[styleId];

    const topText = primaryLine.toUpperCase();
    const bottomText = secondaryLine ? secondaryLine.toUpperCase() : '';
    const hasTwoLines = bottomText.length > 0;

    const topLen = topText.length;
    const rawTopSize =
      topLen <= 18
        ? 42
        : topLen <= 25
        ? 38
        : topLen <= 32
        ? 34
        : 30;
    const topFontSize = Math.round(rawTopSize * solidStyle.widthFactor);

    const botLen = bottomText.length;
    const rawBotSize =
      botLen <= 26
        ? 29
        : botLen <= 36
        ? 26
        : botLen <= 46
        ? 23.5
        : 21;
    const botFontSize = Math.round(rawBotSize * solidStyle.widthFactor);

    const viewBoxW = 560;
    const viewBoxH = hasTwoLines ? 116 : 64;
    const heightPx = Math.round(widthPx * (viewBoxH / viewBoxW));

    const commonTextStyle: React.CSSProperties = {
      fontFamily: solidStyle.fontFamily,
      fontWeight: solidStyle.fontWeight,
      letterSpacing: '0.045em',
      paintOrder: 'stroke fill',
      strokeLinejoin: 'round',
    };

    const topY = locked ? 52 : 46;
    const botY = 96;

    const primarySolidColor = locked ? '#fbbf24' : solidStyle.color;
    const secondarySolidColor = locked
      ? '#fef08a'
      : defeated
      ? '#6ee7b7'
      : '#ffffff';

    return (
      <div
        aria-hidden="true"
        style={{
          width: `${widthPx}px`,
          height: `${heightPx}px`,
          contain: 'layout style',
          animationDelay: focused ? `${floatDelaySec.toFixed(2)}s` : undefined,
          animationPlayState: paused ? 'paused' : 'running',
          filter:
            focused && !paused
              ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.94))'
              : 'none',
        }}
        className={`${focused ? 'animate-boxcity-float-3d' : ''} ${
          focused ? 'vs-wheel-glow' : ''
        } select-none pointer-events-none`}
      >
        <svg
          viewBox={`0 0 ${viewBoxW} ${viewBoxH}`}
          className="w-full h-full overflow-visible"
          role="presentation"
        >
          {/* Crisp solid golden vector padlock neatly inside SVG bounds above locked status */}
          {locked ? (
            <g transform="translate(271, 2)">
              <path
                d="M 4,10 V 6.5 A 5,5 0 0 1 14,6.5 V 10"
                fill="none"
                stroke="#05070e"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M 4,10 V 6.5 A 5,5 0 0 1 14,6.5 V 10"
                fill="none"
                stroke="#fde047"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <rect
                x="1.5"
                y="9.5"
                width="15"
                height="11.5"
                rx="2.5"
                fill="#fbbf24"
                stroke="#05070e"
                strokeWidth="2.5"
              />
              <circle cx="9" cy="14.5" r="1.6" fill="#05070e" />
              <rect x="8.2" y="15.2" width="1.6" height="3.2" rx="0.6" fill="#05070e" />
            </g>
          ) : null}

          {/* Primary Solid Floating 3D Line (Home Arena / Locked / Defeated) */}
          <text
            x={viewBoxW / 2 + 2.5}
            y={topY + 3.5}
            textAnchor="middle"
            fontSize={topFontSize}
            fill="#05070e"
            stroke="#05070e"
            strokeWidth={5.5}
            style={commonTextStyle}
          >
            {topText}
          </text>
          <text
            x={viewBoxW / 2}
            y={topY}
            textAnchor="middle"
            fontSize={topFontSize}
            fill={primarySolidColor}
            stroke="#05070e"
            strokeWidth={4}
            style={commonTextStyle}
          >
            {topText}
          </text>

          {/* Secondary Solid Floating 3D Line (Unlock Requirement or Fighter Tagline) */}
          {hasTwoLines ? (
            <>
              <text
                x={viewBoxW / 2 + 2}
                y={botY + 3}
                textAnchor="middle"
                fontSize={botFontSize}
                fill="#05070e"
                stroke="#05070e"
                strokeWidth={4.5}
                style={commonTextStyle}
              >
                {bottomText}
              </text>
              <text
                x={viewBoxW / 2}
                y={botY}
                textAnchor="middle"
                fontSize={botFontSize}
                fill={secondarySolidColor}
                stroke="#05070e"
                strokeWidth={3.2}
                style={commonTextStyle}
              >
                {bottomText}
              </text>
            </>
          ) : null}
        </svg>
      </div>
    );
  }
);

VsFighterInfoFloat.displayName = 'VsFighterInfoFloat';

