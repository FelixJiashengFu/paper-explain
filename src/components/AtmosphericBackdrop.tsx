import type { CSSProperties } from 'react'

/**
 * Real-DOM atmospheric strata backdrop designed for WebGL2 Liquid Glass refraction (`dom-snapshot.ts`).
 * Uses pure DOM layers, linear/radial gradients, and inline SVG contour geometry (no pseudo-elements,
 * CSS masks, or CSS rotate) so every GlassCard, GlassButton, and GlassTabs refracts visible shapes.
 */
export function AtmosphericBackdrop({ isDark }: { isDark: boolean }) {
  const skyStyle: CSSProperties = {
    background: isDark
      ? 'linear-gradient(165deg, #060b14 0%, #0b1829 38%, #0f2438 68%, #091322 100%)'
      : 'linear-gradient(165deg, #e7f1fa 0%, #f1f6fb 36%, #e3eff9 68%, #edf4fa 100%)',
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
      style={skyStyle}
    >
      {/* Upper Troposphere Cold Vapor Band */}
      <div
        className="absolute -top-32 -left-24 h-[34rem] w-[42rem] rounded-full"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 40% 45%, rgba(56, 189, 248, 0.24), rgba(14, 116, 144, 0.08) 55%, transparent 74%)'
            : 'radial-gradient(circle at 40% 45%, rgba(56, 189, 248, 0.32), rgba(125, 211, 252, 0.14) 52%, transparent 76%)',
        }}
      />

      {/* Sulfuric Acid Amber Thermal Band */}
      <div
        className="absolute top-[18%] -right-24 h-[30rem] w-[36rem] rounded-full"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 55% 45%, rgba(245, 158, 11, 0.18), rgba(217, 119, 6, 0.06) 54%, transparent 75%)'
            : 'radial-gradient(circle at 55% 45%, rgba(251, 146, 60, 0.24), rgba(253, 186, 116, 0.12) 52%, transparent 75%)',
        }}
      />

      {/* Ammonia Base Cyan-Emerald Plume */}
      <div
        className="absolute top-[52%] -left-16 h-[32rem] w-[38rem] rounded-full"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 45% 55%, rgba(20, 184, 166, 0.18), rgba(13, 148, 136, 0.05) 56%, transparent 76%)'
            : 'radial-gradient(circle at 45% 55%, rgba(45, 212, 191, 0.24), rgba(153, 246, 228, 0.11) 52%, transparent 76%)',
        }}
      />

      {/* Deep Horizon Barrier Glow */}
      <div
        className="absolute -bottom-32 right-[10%] h-[28rem] w-[44rem] rounded-full"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.2), rgba(37, 99, 235, 0.04) 58%, transparent 75%)'
            : 'radial-gradient(circle at 50% 50%, rgba(96, 165, 250, 0.26), rgba(191, 219, 254, 0.1) 56%, transparent 76%)',
        }}
      />

      {/* Crisp Atmospheric Isobars & Cluster Lattice SVG (Refracts cleanly through glass rims) */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 960"
        preserveAspectRatio="xMidYMid slice"
      >
        <g
          fill="none"
          stroke={isDark ? 'rgba(148, 197, 255, 0.14)' : 'rgba(15, 76, 129, 0.11)'}
          strokeWidth="1.25"
        >
          <path d="M-40 160 C 320 90, 680 240, 1480 120" />
          <path d="M-40 240 C 360 175, 720 315, 1480 205" />
          <path d="M-40 440 C 380 370, 820 510, 1480 395" />
          <path d="M-40 650 C 440 560, 920 710, 1480 610" />
          <path d="M-40 820 C 460 755, 960 885, 1480 790" />
        </g>

        {/* Subtle geometric molecular nodes & circuit diamond lines */}
        <g
          fill={isDark ? 'rgba(56, 189, 248, 0.18)' : 'rgba(14, 116, 144, 0.13)'}
          stroke={isDark ? 'rgba(245, 158, 11, 0.16)' : 'rgba(217, 119, 6, 0.14)'}
          strokeWidth="1.1"
        >
          <circle cx="190" cy="180" r="14" fill="none" />
          <circle cx="190" cy="180" r="3" />
          <circle cx="1220" cy="235" r="22" fill="none" />
          <circle cx="1220" cy="235" r="4" />
          <circle cx="310" cy="610" r="18" fill="none" />
          <circle cx="1110" cy="705" r="28" fill="none" />
          <path
            d="M 1140 190 L 1220 140 L 1300 190 L 1220 240 Z"
            fill="none"
            strokeDasharray="4 4"
          />
          <path
            d="M 110 560 L 190 510 L 270 560 L 190 610 Z"
            fill="none"
            strokeDasharray="4 4"
          />
        </g>
      </svg>
    </div>
  )
}
