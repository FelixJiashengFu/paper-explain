const rad = Math.PI / 180

// A one-axis example of §4.2: R_T = I, R_S = R_y(-tilt), z points north.
// At the poles longitude and the raster area ratio are undefined.
export function transport(longitude: number, latitude: number, tilt: number) {
  const l = longitude * rad,
    p = latitude * rad,
    a = tilt * rad
  const x = Math.cos(p) * Math.cos(l)
  const y = Math.cos(p) * Math.sin(l)
  const z = Math.sin(p)
  const tx = Math.cos(a) * x - Math.sin(a) * z
  const tz = Math.sin(a) * x + Math.cos(a) * z
  const ring = Math.hypot(tx, y)
  const lon = ring < 1e-10 ? null : ((Math.atan2(y, tx) / rad + 540) % 360) - 180
  const lat = Math.atan2(tz, ring) / rad
  return {
    lon,
    lat,
    u: lon === null ? null : lon / 360 + 0.5,
    v: 0.5 - lat / 180,
    weight: Math.cos(p),
    area: lon === null ? null : Math.cos(p) / ring,
  }
}

// Split at the wrap and at points with undefined longitude.
export function projectCircle(latitude: number, tilt: number) {
  let last: number | null = null
  let path = ''
  for (let longitude = -180; longitude <= 180; longitude++) {
    const { u, v } = transport(longitude, latitude, tilt)
    if (u !== null) {
      const move = last === null || Math.abs(u - last) > 0.5
      path += (move ? 'M' : 'L') + (u * 480).toFixed(2) + ' ' + (v * 240).toFixed(2)
    }
    last = u
  }
  return path
}

// Table 3, DINOv3-L. Means over seeds 42–44 for adapted encoders.
export const variants = [
  { name: 'DINOv3-L', upright: 51.0, rotated: 46.08, depth: 67.25 },
  { name: 'P-Same', upright: 52.02, rotated: 50.33, depth: 75.14 },
  { name: 'P-Cross', upright: 52.38, rotated: 51.54, depth: 76.33 },
  { name: 'C-Same', upright: 51.47, rotated: 48.85, depth: 77.62 },
  { name: 'C-Cross', upright: 51.6, rotated: 50.04, depth: 78.19 },
]
export function alignmentGain(target: 'P' | 'C') {
  const index = target === 'P' ? 2 : 4
  const same = variants[index - 1],
    cross = variants[index]
  return { index, rotated: cross.rotated - same.rotated, depth: cross.depth - same.depth }
}
