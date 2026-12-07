import * as THREE from 'three'

/** Procedural spur gear profile (trapezoidal teeth) with a bore and optional lightening holes. */
export function gearShape(teeth: number, m: number, bore: number, holes = 0) {
  const rp = (m * teeth) / 2
  const ro = rp + m
  const rr = rp - 1.25 * m
  const pitch = (Math.PI * 2) / teeth
  const s = new THREE.Shape()
  for (let i = 0; i < teeth; i++) {
    const c = i * pitch
    const pts: [number, number][] = [
      [rr, c - 0.27 * pitch],
      [ro, c - 0.11 * pitch],
      [ro, c + 0.11 * pitch],
      [rr, c + 0.27 * pitch],
    ]
    pts.forEach(([r, a], j) => {
      const x = r * Math.cos(a)
      const y = r * Math.sin(a)
      if (i === 0 && j === 0) s.moveTo(x, y)
      else s.lineTo(x, y)
    })
  }
  s.closePath()
  const b = new THREE.Path()
  b.absarc(0, 0, bore, 0, Math.PI * 2, true)
  s.holes.push(b)
  if (holes > 0) {
    const rc = (bore + rr) / 2 + m * 0.2
    const rh = ((rr - bore) / 2) * 0.52
    for (let i = 0; i < holes; i++) {
      const a = (i / holes) * Math.PI * 2 + Math.PI / holes
      const h = new THREE.Path()
      h.absarc(rc * Math.cos(a), rc * Math.sin(a), rh, 0, Math.PI * 2, true)
      s.holes.push(h)
    }
  }
  return s
}

export function gearGeometry(teeth: number, m: number, thickness: number, bore: number, holes = 0) {
  const bevel = m * 0.14
  const g = new THREE.ExtrudeGeometry(gearShape(teeth, m, bore, holes), {
    depth: thickness - bevel * 2,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 2,
    curveSegments: 28,
  })
  g.translate(0, 0, -(thickness - bevel * 2) / 2)
  return g
}

/** Flat ring (washer / bearing race), extruded along Z and centred. */
export function ringGeometry(outer: number, inner: number, depth: number, bevel = 0.012) {
  const s = new THREE.Shape()
  s.absarc(0, 0, outer, 0, Math.PI * 2, false)
  const h = new THREE.Path()
  h.absarc(0, 0, inner, 0, Math.PI * 2, true)
  s.holes.push(h)
  const g = new THREE.ExtrudeGeometry(s, {
    depth: depth - bevel * 2,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 2,
    curveSegments: 40,
  })
  g.translate(0, 0, -(depth - bevel * 2) / 2)
  return g
}

/** Rounded mounting plate with circular cut-outs. */
export function plateGeometry(w: number, h: number, r: number, depth: number, cuts: [number, number, number][]) {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false)
  s.lineTo(x + w, y + h - r)
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false)
  s.lineTo(x + r, y + h)
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false)
  s.lineTo(x, y + r)
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false)
  cuts.forEach(([cx, cy, cr]) => {
    const p = new THREE.Path()
    p.absarc(cx, cy, cr, 0, Math.PI * 2, true)
    s.holes.push(p)
  })
  const bevel = 0.015
  const g = new THREE.ExtrudeGeometry(s, {
    depth: depth - bevel * 2,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 2,
    curveSegments: 24,
  })
  g.translate(0, 0, -(depth - bevel * 2) / 2)
  return g
}

/** Half of a tensile "dog-bone" specimen: grip tab at the origin, gauge extending along +Y. */
export function dogboneHalfGeometry(depth = 0.07) {
  const tabW = 0.42
  const tabH = 0.5
  const gW = 0.17
  const len = 1.0
  const s = new THREE.Shape()
  s.moveTo(-tabW / 2, 0)
  s.lineTo(tabW / 2, 0)
  s.lineTo(tabW / 2, tabH)
  s.quadraticCurveTo(gW / 2, tabH + 0.04, gW / 2, tabH + 0.2)
  s.lineTo(gW / 2, len)
  s.lineTo(-gW / 2, len)
  s.lineTo(-gW / 2, tabH + 0.2)
  s.quadraticCurveTo(-gW / 2, tabH + 0.04, -tabW / 2, tabH)
  s.closePath()
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 12 })
  g.translate(0, 0, -depth / 2)
  return g
}

export const DOGBONE_HALF_LENGTH = 1.0
