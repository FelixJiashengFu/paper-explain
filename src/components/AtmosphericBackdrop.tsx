import type { CSSProperties } from 'react'

/**
 * Architectural optical-bench backdrop built strictly from real DOM gradients and inline SVG
 * coordinate geometry so WebGL2 Liquid Glass (`dom-snapshot.ts`) refracts sharp structural
 * lines and subtle specular fields without cartoonish multi-hue blobs.
 */
export function AtmosphericBackdrop({ isDark }: { isDark: boolean }) {
  const baseStyle: CSSProperties = {
    background: isDark
      ? 'linear-gradient(180deg, #07090d 0%, #0b0f17 48%, #07090e 100%)'
      : 'linear-gradient(180deg, #f3f5f8 0%, #ebeff5 52%, #f4f6f9 100%)',
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
      style={baseStyle}
    >
      {/* Subtle monochrome specular light plane (top-left optical wash) */}
      <div
        className="absolute -top-40 -left-32 h-[36rem] w-[52rem] rounded-full"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse at 45% 45%, rgba(148, 163, 184, 0.08), rgba(51, 65, 85, 0.03) 55%, transparent 74%)'
            : 'radial-gradient(ellipse at 45% 45%, rgba(255, 255, 255, 0.92), rgba(226, 232, 240, 0.35) 55%, transparent 76%)',
        }}
      />

      {/* Restrained cool-slate diagonal field (bottom-right) */}
      <div
        className="absolute -right-28 -bottom-36 h-[34rem] w-[46rem] rounded-full"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse at 55% 55%, rgba(37, 99, 235, 0.08), rgba(15, 23, 42, 0.02) 55%, transparent 74%)'
            : 'radial-gradient(ellipse at 55% 55%, rgba(203, 213, 225, 0.42), rgba(226, 232, 240, 0.14) 55%, transparent 74%)',
        }}
      />

      {/* Precision SVG optical grid, calibration axes & registration ticks */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 960"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="optical-grid-64" width="64" height="64" patternUnits="userSpaceOnUse">
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke={isDark ? 'rgba(148, 163, 184, 0.065)' : 'rgba(15, 23, 42, 0.055)'}
              strokeWidth="0.75"
            />
          </pattern>
        </defs>

        <rect width="1440" height="960" fill="url(#optical-grid-64)" />

        {/* Architectural hairline diagonal calibration vectors & datum lines */}
        <g
          fill="none"
          stroke={isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(15, 23, 42, 0.09)'}
          strokeWidth="0.9"
        >
          <line x1="0" y1="224" x2="1440" y2="224" />
          <line x1="0" y1="736" x2="1440" y2="736" />
          <line x1="256" y1="0" x2="256" y2="960" />
          <line x1="1184" y1="0" x2="1184" y2="960" />
          <line x1="192" y1="960" x2="1152" y2="0" strokeDasharray="4 8" />
        </g>

        {/* Precision registration crosshairs & concentric metrology circles */}
        <g
          fill="none"
          stroke={isDark ? 'rgba(96, 165, 250, 0.16)' : 'rgba(30, 58, 138, 0.12)'}
          strokeWidth="1"
        >
          <circle cx="256" cy="224" r="36" />
          <path d="M 244 224 L 268 224 M 256 212 L 256 236" />

          <circle cx="1184" cy="736" r="48" />
          <path d="M 1170 736 L 1198 736 M 1184 722 L 1184 750" />
        </g>
      </svg>
    </div>
  )
}
