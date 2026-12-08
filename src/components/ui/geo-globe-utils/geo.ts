import * as React from "react";
import { WORLD_LAND_POLYGONS } from "./geo-data";
import { clamp, mixRgb, rgba, TAU, type RGB } from "./math";

export const DEG = Math.PI / 180;

export const GEO_TOKENS = [
  "--background",
  "--foreground",
  "--card",
  "--border",
  "--lumesec",
  "--lumesec-soft",
  "--lumesec-shine",
  "--lumesec-glint",
  "--lumesec-success",
  "--lumesec-warning",
  "--lumesec-info",
  "--destructive",
] as const;

export const ARROW_DIRECTIONS: Readonly<
  Record<string, { readonly dx: number; readonly dy: number }>
> = {
  ArrowLeft: { dx: -1, dy: 0 },
  ArrowRight: { dx: 1, dy: 0 },
  ArrowUp: { dx: 0, dy: -1 },
  ArrowDown: { dx: 0, dy: 1 },
};

export interface LatLon {
  readonly lat: number;
  readonly lon: number;
}

export type Vec3 = readonly [number, number, number];

export interface ScreenPoint {
  x: number;
  y: number;
  z: number;
}

export interface GlobeView {
  cx: number;
  cy: number;
  radius: number;
  rotation: Float64Array<ArrayBufferLike>;
}

export interface ArcLengthTable {
  xs: Float32Array;
  ys: Float32Array;
  distances: Float32Array;
  count: number;
  length: number;
}

export interface SphereLattice {
  readonly count: number;
  readonly xyz: Float32Array;
  readonly jitter: Float32Array;
}

export interface GeoInk {
  readonly dark: boolean;
  readonly card: RGB;
  readonly foreground: RGB;
  readonly border: RGB;
  readonly accent: RGB;
  readonly soft: RGB;
  readonly shine: RGB;
  readonly glint: RGB;
  readonly hot: RGB;
  readonly landStrong: RGB;
  readonly coast: RGB;
  readonly info: RGB;
  readonly success: RGB;
  readonly warning: RGB;
  readonly destructive: RGB;
}

export interface GlobeMotion {
  lon: number;
  lat: number;
  zoom: number;
  vLon: number;
  vLat: number;
  vZoom: number;
  target: { lon: number; lat: number; zoom?: number } | null;
  dragging: boolean;
  autoRotate: number;
  idleTimer: number;
  stiffness: number;
  damping: number;
  latLimit: number;
}

export interface LabelAnchor {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly priority: number;
  readonly gap?: number;
}

export interface LabelPlacement {
  readonly side: "right" | "left" | "top" | "bottom";
  readonly visible: boolean;
}

export interface DotBatch {
  add(x: number, y: number, radius: number, tone: number, alpha: number): void;
  flush(context: CanvasRenderingContext2D): void;
}

export function wrapLongitude(lon: number): number {
  const w = ((((lon + 180) % 360) + 360) % 360) - 180;
  return w === -180 ? 180 : w;
}

export function isValidLatLon(
  value: Partial<LatLon> | null | undefined,
): value is LatLon {
  return Boolean(
    value &&
      typeof value.lat === "number" &&
      typeof value.lon === "number" &&
      Number.isFinite(value.lat) &&
      Number.isFinite(value.lon) &&
      value.lat >= -90 &&
      value.lat <= 90,
  );
}

export function angleDelta(fromLon: number, toLon: number): number {
  return wrapLongitude(toLon - fromLon);
}

/** Unit vector in world space: +X = 0°E, +Y = North Pole, +Z = 90°E. */
export function latLonToVector(lat: number, lon: number): Vec3 {
  const phi = lat * DEG;
  const lambda = lon * DEG;
  const cosPhi = Math.cos(phi);
  return [
    cosPhi * Math.cos(lambda),
    Math.sin(phi),
    cosPhi * Math.sin(lambda),
  ];
}

export function centralAngle(a: LatLon, b: LatLon): number {
  const va = latLonToVector(a.lat, a.lon);
  const vb = latLonToVector(b.lat, b.lon);
  const dot = clamp(va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2], -1, 1);
  return Math.acos(dot);
}

export function rotationFromView(
  lon: number,
  lat: number,
  out: Float64Array<ArrayBufferLike> = new Float64Array(9),
): Float64Array<ArrayBufferLike> {
  const lambda = lon * DEG;
  const phi = lat * DEG;
  const sinL = Math.sin(lambda);
  const cosL = Math.cos(lambda);
  const sinP = Math.sin(phi);
  const cosP = Math.cos(phi);

  // Camera view basis rows:
  // Right (east): [-sinL, 0, cosL]
  // Up (north projected): [-sinP*cosL, cosP, -sinP*sinL]
  // Forward (toward viewer): [cosP*cosL, sinP, cosP*sinL]
  out[0] = -sinL;
  out[1] = 0;
  out[2] = cosL;

  out[3] = -sinP * cosL;
  out[4] = cosP;
  out[5] = -sinP * sinL;

  out[6] = cosP * cosL;
  out[7] = sinP;
  out[8] = cosP * sinL;

  return out;
}

export function createScreenPoint(): ScreenPoint {
  return { x: 0, y: 0, z: 0 };
}

export function projectLatLonGlobe(
  view: GlobeView,
  lat: number,
  lon: number,
  out: ScreenPoint,
): boolean {
  const phi = lat * DEG;
  const lambda = lon * DEG;
  const cosPhi = Math.cos(phi);
  const x = cosPhi * Math.cos(lambda);
  const y = Math.sin(phi);
  const z = cosPhi * Math.sin(lambda);

  const m = view.rotation;
  const vx = m[0] * x + m[1] * y + m[2] * z;
  const vy = m[3] * x + m[4] * y + m[5] * z;
  const vz = m[6] * x + m[7] * y + m[8] * z;

  out.x = view.cx + vx * view.radius;
  out.y = view.cy - vy * view.radius;
  out.z = vz;
  return vz > 0;
}

export function isOccluded(vx: number, vy: number, vz: number): boolean {
  return vz < 0 && vx * vx + vy * vy < 1;
}

export function arcLift(angle: number, liftFactor: number): number {
  return Math.sin(clamp(angle / Math.PI, 0, 1) * Math.PI * 0.5) * liftFactor;
}

export function globeArc(
  from: LatLon,
  to: LatLon,
  options: { segments: number; lift: number },
): Float32Array {
  const segments = Math.max(2, options.segments);
  const out = new Float32Array((segments + 1) * 3);
  const a = latLonToVector(from.lat, from.lon);
  const b = latLonToVector(to.lat, to.lon);
  const dot = clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1);
  const omega = Math.acos(dot);
  const sinOmega = Math.sin(omega);

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    let x: number;
    let y: number;
    let z: number;

    if (sinOmega < 1e-4) {
      x = a[0] + (b[0] - a[0]) * t;
      y = a[1] + (b[1] - a[1]) * t;
      z = a[2] + (b[2] - a[2]) * t;
      const inv = 1 / (Math.hypot(x, y, z) || 1);
      x *= inv;
      y *= inv;
      z *= inv;
    } else {
      const k0 = Math.sin((1 - t) * omega) / sinOmega;
      const k1 = Math.sin(t * omega) / sinOmega;
      x = a[0] * k0 + b[0] * k1;
      y = a[1] * k0 + b[1] * k1;
      z = a[2] * k0 + b[2] * k1;
    }

    const r = 1 + Math.sin(t * Math.PI) * options.lift;
    out[i * 3] = x * r;
    out[i * 3 + 1] = y * r;
    out[i * 3 + 2] = z * r;
  }

  return out;
}

export function buildArcLength(
  xs: Float32Array,
  ys: Float32Array,
  count: number,
  reuse?: ArcLengthTable,
): ArcLengthTable {
  const table: ArcLengthTable = reuse ?? {
    xs,
    ys,
    distances: new Float32Array(count),
    count,
    length: 0,
  };
  table.xs = xs;
  table.ys = ys;
  table.count = count;

  let acc = 0;
  table.distances[0] = 0;
  for (let i = 1; i < count; i++) {
    acc += Math.hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1]);
    table.distances[i] = acc;
  }
  table.length = acc;
  return table;
}

export function pointAtDistance(
  table: ArcLengthTable,
  s: number,
  out: { x: number; y: number; angle: number },
): void {
  const { xs, ys, distances, count, length } = table;
  if (count <= 0) return;
  if (s <= 0 || length <= 1e-6) {
    out.x = xs[0];
    out.y = ys[0];
    out.angle = count > 1 ? Math.atan2(ys[1] - ys[0], xs[1] - xs[0]) : 0;
    return;
  }
  if (s >= length) {
    out.x = xs[count - 1];
    out.y = ys[count - 1];
    out.angle =
      count > 1
        ? Math.atan2(
            ys[count - 1] - ys[count - 2],
            xs[count - 1] - xs[count - 2],
          )
        : 0;
    return;
  }

  let low = 0;
  let high = count - 2;
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    if (distances[mid] <= s) low = mid;
    else high = mid - 1;
  }

  const d0 = distances[low];
  const d1 = distances[low + 1];
  const segLen = d1 - d0;
  const t = segLen > 1e-6 ? (s - d0) / segLen : 0;
  out.x = xs[low] + (xs[low + 1] - xs[low]) * t;
  out.y = ys[low] + (ys[low + 1] - ys[low]) * t;
  out.angle = Math.atan2(ys[low + 1] - ys[low], xs[low + 1] - xs[low]);
}

export function forEachDot(
  table: ArcLengthTable,
  spacing: number,
  startDist: number,
  endDist: number,
  visit: (x: number, y: number, s: number) => void,
): void {
  if (spacing <= 0 || endDist <= startDist || table.length <= 1e-4) return;
  const { xs, ys, distances, count } = table;
  const first = Math.ceil(startDist / spacing) * spacing;
  let idx = 0;
  for (let s = first; s <= endDist; s += spacing) {
    while (idx < count - 2 && distances[idx + 1] < s) idx++;
    const d0 = distances[idx];
    const d1 = distances[idx + 1];
    const seg = d1 - d0;
    const t = seg > 1e-6 ? (s - d0) / seg : 0;
    const x = xs[idx] + (xs[idx + 1] - xs[idx]) * t;
    const y = ys[idx] + (ys[idx + 1] - ys[idx]) * t;
    visit(x, y, s);
  }
}

export function cubicBezier(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): (t: number) => number {
  return (t: number) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let u = t;
    for (let i = 0; i < 6; i++) {
      const x =
        3 * (1 - u) * (1 - u) * u * x1 +
        3 * (1 - u) * u * u * x2 +
        u * u * u -
        t;
      const dx =
        3 * (1 - u) * (1 - u) * x1 +
        6 * (1 - u) * u * (x2 - x1) +
        3 * u * u * (1 - x2);
      if (Math.abs(dx) < 1e-5) break;
      u = clamp(u - x / dx, 0, 1);
    }
    return (
      3 * (1 - u) * (1 - u) * u * y1 +
      3 * (1 - u) * u * u * y2 +
      u * u * u
    );
  };
}

function sampleGradient(stops: readonly RGB[], t: number): RGB {
  if (stops.length === 0) return [24, 59, 99];
  if (stops.length === 1) return stops[0];
  const scaled = clamp(t, 0, 1) * (stops.length - 1);
  const idx = Math.min(stops.length - 2, Math.floor(scaled));
  return mixRgb(stops[idx], stops[idx + 1], scaled - idx);
}

export function createDotBatch(
  capacity: number,
  colors: readonly RGB[],
  options: { tones: number; levels?: number },
): DotBatch {
  const tones = Math.max(1, options.tones);
  const levels = Math.max(4, options.levels ?? 16);
  const buckets = tones * levels;
  const xs = new Float32Array(capacity);
  const ys = new Float32Array(capacity);
  const rs = new Float32Array(capacity);
  const bucketHead = new Int32Array(buckets);
  const next = new Int32Array(capacity);
  const styles: string[] = new Array(buckets);

  for (let t = 0; t < tones; t++) {
    const rgb = sampleGradient(colors, tones > 1 ? t / (tones - 1) : 0);
    for (let a = 0; a < levels; a++) {
      const alpha = (a + 1) / levels;
      styles[t * levels + a] = rgba(rgb, alpha);
    }
  }

  let count = 0;
  bucketHead.fill(-1);

  return {
    add(x: number, y: number, radius: number, tone: number, alpha: number) {
      if (count >= capacity || alpha <= 0.01) return;
      const ti =
        tones === 1 ? 0 : clamp(Math.round(tone * (tones - 1)), 0, tones - 1);
      const ai = clamp(Math.round(alpha * levels) - 1, 0, levels - 1);
      const b = ti * levels + ai;
      xs[count] = x;
      ys[count] = y;
      rs[count] = radius;
      next[count] = bucketHead[b];
      bucketHead[b] = count;
      count++;
    },
    flush(context: CanvasRenderingContext2D) {
      if (count === 0) return;
      for (let b = 0; b < buckets; b++) {
        let i = bucketHead[b];
        if (i === -1) continue;
        context.fillStyle = styles[b];
        context.beginPath();
        while (i !== -1) {
          const r = rs[i];
          const x = xs[i];
          const y = ys[i];
          context.moveTo(x + r, y);
          context.arc(x, y, r, 0, TAU);
          i = next[i];
        }
        context.fill();
        bucketHead[b] = -1;
      }
      count = 0;
    },
  };
}

function pointInPolygon(
  lon: number,
  lat: number,
  ring: readonly [number, number][],
): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];
    const intersect =
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi || 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function isLand(lon: number, lat: number): boolean {
  for (let p = 0; p < WORLD_LAND_POLYGONS.length; p++) {
    if (pointInPolygon(lon, lat, WORLD_LAND_POLYGONS[p])) return true;
  }
  return false;
}

export function spacingForRadius(radius: number, pitchPx: number): number {
  const safeR = Math.max(40, radius);
  return clamp((pitchPx / safeR) * (180 / Math.PI), 0.55, 5.5);
}

export function sphereLattice(options: {
  spacingDeg: number;
  method?: "rows";
  landOnly?: boolean;
}): SphereLattice {
  const stepLat = clamp(options.spacingDeg, 0.55, 8);
  const landOnly = options.landOnly ?? true;
  const pts: number[] = [];
  const jits: number[] = [];
  let seed = 1337;

  for (let lat = -84; lat <= 84; lat += stepLat) {
    const cosPhi = Math.cos(lat * DEG);
    if (cosPhi < 0.08) continue;
    const stepLon = stepLat / cosPhi;
    const offset = ((Math.round(lat / stepLat) & 1) * stepLon) / 2;
    for (let lon = -180 + offset; lon < 180; lon += stepLon) {
      if (landOnly && !isLand(lon, lat)) continue;
      const v = latLonToVector(lat, lon);
      pts.push(v[0], v[1], v[2]);
      seed = (seed * 1664525 + 1013904223) >>> 0;
      jits.push(seed / 4294967296);
    }
  }

  return {
    count: pts.length / 3,
    xyz: new Float32Array(pts),
    jitter: new Float32Array(jits),
  };
}

export function traceGlobeCoastlines(
  context: CanvasRenderingContext2D,
  view: GlobeView,
): void {
  const m = view.rotation;
  const { cx, cy, radius } = view;

  for (let p = 0; p < WORLD_LAND_POLYGONS.length; p++) {
    const ring = WORLD_LAND_POLYGONS[p];
    let drawing = false;
    for (let i = 0; i <= ring.length; i++) {
      const [lon, lat] = ring[i % ring.length];
      const phi = lat * DEG;
      const lambda = lon * DEG;
      const cosPhi = Math.cos(phi);
      const x = cosPhi * Math.cos(lambda);
      const y = Math.sin(phi);
      const z = cosPhi * Math.sin(lambda);

      const vx = m[0] * x + m[1] * y + m[2] * z;
      const vy = m[3] * x + m[4] * y + m[5] * z;
      const vz = m[6] * x + m[7] * y + m[8] * z;

      if (vz > 0.02) {
        const sx = cx + vx * radius;
        const sy = cy - vy * radius;
        if (!drawing) {
          context.moveTo(sx, sy);
          drawing = true;
        } else {
          context.lineTo(sx, sy);
        }
      } else {
        drawing = false;
      }
    }
  }
}

export function graticuleSvgPath(options: {
  size: number;
  centerLon: number;
  centerLat: number;
  step: number;
}): string {
  const half = options.size / 2;
  const view: GlobeView = {
    cx: half,
    cy: half,
    radius: half,
    rotation: rotationFromView(options.centerLon, options.centerLat),
  };
  const pt = createScreenPoint();
  const parts: string[] = [];
  const step = Math.max(15, options.step);

  for (let lat = -60; lat <= 60; lat += step) {
    let pen = false;
    for (let lon = -180; lon <= 180; lon += 6) {
      if (projectLatLonGlobe(view, lat, lon, pt)) {
        parts.push(`${pen ? "L" : "M"}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`);
        pen = true;
      } else {
        pen = false;
      }
    }
  }

  for (let lon = -180; lon < 180; lon += step) {
    let pen = false;
    for (let lat = -84; lat <= 84; lat += 6) {
      if (projectLatLonGlobe(view, lat, lon, pt)) {
        parts.push(`${pen ? "L" : "M"}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`);
        pen = true;
      } else {
        pen = false;
      }
    }
  }

  return parts.join("");
}

export function ringFront(
  distance: number,
  radius: number,
  width: number,
  jitter: number,
  jitterAmount: number,
): number {
  const delta = Math.abs(distance - radius + (jitter - 0.5) * jitterAmount);
  if (delta >= width) return 0;
  const u = 1 - delta / width;
  return u * u;
}

export function geoInk(palette: Record<string, RGB>): GeoInk {
  const card = palette["--card"] ?? [255, 255, 255];
  const foreground = palette["--foreground"] ?? [24, 59, 99];
  const border = palette["--border"] ?? [216, 226, 238];
  const accent = palette["--lumesec"] ?? [24, 59, 99];
  const soft = palette["--lumesec-soft"] ?? [169, 212, 245];
  const shine = palette["--lumesec-shine"] ?? [201, 163, 74];
  const glint = palette["--lumesec-glint"] ?? [234, 244, 252];
  const info = palette["--lumesec-info"] ?? [74, 144, 196];
  const success = palette["--lumesec-success"] ?? [24, 59, 99];
  const warning = palette["--lumesec-warning"] ?? [201, 163, 74];
  const destructive = palette["--destructive"] ?? [180, 62, 62];

  const lum = (card[0] * 0.299 + card[1] * 0.587 + card[2] * 0.114) / 255;
  const dark = lum < 0.45;

  return {
    dark,
    card,
    foreground,
    border,
    accent,
    soft,
    shine,
    glint,
    hot: dark ? glint : shine,
    landStrong: mixRgb(card, foreground, dark ? 0.55 : 0.48),
    coast: mixRgb(card, foreground, dark ? 0.8 : 0.72),
    info,
    success,
    warning,
    destructive,
  };
}

export function toneColor(
  ink: GeoInk,
  tone: "accent" | "info" | "success" | "warning" | "destructive",
): RGB {
  switch (tone) {
    case "info":
      return ink.info;
    case "success":
      return ink.success;
    case "warning":
      return ink.warning;
    case "destructive":
      return ink.destructive;
    default:
      return ink.accent;
  }
}

export function createGlobeMotion(options: {
  lon: number;
  lat: number;
  stiffness: number;
  damping: number;
  latLimit: number;
}): GlobeMotion {
  return {
    lon: wrapLongitude(options.lon),
    lat: clamp(options.lat, -options.latLimit, options.latLimit),
    zoom: 1,
    vLon: 0,
    vLat: 0,
    vZoom: 0,
    target: null,
    dragging: false,
    autoRotate: 0,
    idleTimer: 0,
    stiffness: options.stiffness,
    damping: options.damping,
    latLimit: options.latLimit,
  };
}

export function flyTo(
  motion: GlobeMotion,
  target: LatLon,
  zoom?: number,
): void {
  motion.target = {
    lon: wrapLongitude(target.lon),
    lat: clamp(target.lat, -motion.latLimit, motion.latLimit),
    zoom,
  };
  motion.idleTimer = 2.5;
}

export function nudgeGlobe(
  motion: GlobeMotion,
  dLon: number,
  dLat: number,
  dZoom = 0,
): void {
  const baseLon = motion.target?.lon ?? motion.lon;
  const baseLat = motion.target?.lat ?? motion.lat;
  const baseZoom = motion.target?.zoom ?? motion.zoom;
  motion.target = {
    lon: wrapLongitude(baseLon + dLon),
    lat: clamp(baseLat + dLat, -motion.latLimit, motion.latLimit),
    zoom: clamp(baseZoom + dZoom, 0.75, 3.6),
  };
  motion.idleTimer = 2.5;
}

export function stepGlobeMotion(
  motion: GlobeMotion,
  dt: number,
  reduced: boolean,
): boolean {
  const h = Math.min(0.04, Math.max(0.001, dt));
  if (motion.idleTimer > 0) {
    motion.idleTimer = Math.max(0, motion.idleTimer - h);
  }

  if (motion.dragging) {
    return true;
  }

  if (motion.target) {
    const dLon = angleDelta(motion.lon, motion.target.lon);
    const dLat = motion.target.lat - motion.lat;
    const tZoom = motion.target.zoom ?? motion.zoom;
    const dZoom = tZoom - motion.zoom;

    if (reduced) {
      motion.lon = motion.target.lon;
      motion.lat = motion.target.lat;
      motion.zoom = tZoom;
      motion.vLon = 0;
      motion.vLat = 0;
      motion.vZoom = 0;
      motion.target = null;
      return false;
    }

    const damp = 2 * motion.damping * Math.sqrt(motion.stiffness);
    motion.vLon += (motion.stiffness * dLon - damp * motion.vLon) * h;
    motion.vLat += (motion.stiffness * dLat - damp * motion.vLat) * h;
    motion.vZoom += (motion.stiffness * dZoom - damp * motion.vZoom) * h;

    motion.lon = wrapLongitude(motion.lon + motion.vLon * h);
    motion.lat = clamp(motion.lat + motion.vLat * h, -motion.latLimit, motion.latLimit);
    motion.zoom = clamp(motion.zoom + motion.vZoom * h, 0.75, 3.6);

    const settled =
      Math.abs(dLon) < 0.05 &&
      Math.abs(dLat) < 0.05 &&
      Math.abs(dZoom) < 0.002 &&
      Math.abs(motion.vLon) < 0.05 &&
      Math.abs(motion.vLat) < 0.05;
    if (settled) {
      motion.lon = motion.target.lon;
      motion.lat = motion.target.lat;
      motion.zoom = tZoom;
      motion.vLon = 0;
      motion.vLat = 0;
      motion.vZoom = 0;
      motion.target = null;
    } else {
      return true;
    }
  }

  let moving = false;
  if (Math.abs(motion.vLon) > 0.02 || Math.abs(motion.vLat) > 0.02) {
    const decay = Math.exp(-h * 4.5);
    motion.lon = wrapLongitude(motion.lon + motion.vLon * h);
    motion.lat = clamp(motion.lat + motion.vLat * h, -motion.latLimit, motion.latLimit);
    motion.vLon *= decay;
    motion.vLat *= decay;
    moving = true;
  } else {
    motion.vLon = 0;
    motion.vLat = 0;
  }

  if (!reduced && motion.autoRotate !== 0 && motion.idleTimer <= 0) {
    motion.lon = wrapLongitude(motion.lon + motion.autoRotate * h);
    moving = true;
  }

  return moving;
}

export function useGlobeDrag(
  ref: React.RefObject<HTMLElement | null>,
  motionRef: React.RefObject<GlobeMotion>,
  options: {
    radius: () => number;
    axis?: "x" | "xy";
    onChange?: () => void;
    onTap?: () => void;
  },
): void {
  const optsRef = React.useRef(options);
  optsRef.current = options;

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let pointerId: number | null = null;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;
    let lastTime = 0;
    let moved = false;

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      lastTime = performance.now();
      moved = false;
      const m = motionRef.current;
      m.dragging = true;
      m.target = null;
      m.vLon = 0;
      m.vLat = 0;
      m.idleTimer = 2.5;
      try {
        el.setPointerCapture(pointerId);
      } catch {
        // ignore
      }
      optsRef.current.onChange?.();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 4) {
        moved = true;
      }
      const now = performance.now();
      const dt = Math.max(0.008, (now - lastTime) / 1000);
      const r = Math.max(60, optsRef.current.radius());
      const degPerPx = 180 / (Math.PI * r);

      const m = motionRef.current;
      const dLon = -dx * degPerPx;
      const dLat = optsRef.current.axis === "x" ? 0 : dy * degPerPx;

      m.lon = wrapLongitude(m.lon + dLon);
      m.lat = clamp(m.lat + dLat, -m.latLimit, m.latLimit);
      m.vLon = dLon / dt;
      m.vLat = dLat / dt;
      m.idleTimer = 2.5;

      lastX = e.clientX;
      lastY = e.clientY;
      lastTime = now;
      optsRef.current.onChange?.();
    };

    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      pointerId = null;
      const m = motionRef.current;
      m.dragging = false;
      m.idleTimer = 2.5;
      optsRef.current.onChange?.();
      if (!moved) {
        optsRef.current.onTap?.();
      }
    };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);

    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    };
  }, [ref, motionRef]);
}

export function placeLabels(
  anchors: readonly LabelAnchor[],
  width: number,
  height: number,
): LabelPlacement[] {
  const sides: LabelPlacement["side"][] = ["right", "left", "top", "bottom"];
  return anchors.map((a, idx) => {
    const gap = a.gap ?? 12;
    for (const side of sides) {
      const bx =
        side === "right"
          ? a.x + gap
          : side === "left"
            ? a.x - gap - a.width
            : a.x - a.width / 2;
      const by =
        side === "top"
          ? a.y - gap - a.height
          : side === "bottom"
            ? a.y + gap
            : a.y - a.height / 2;
      const inBounds =
        bx >= 0 &&
        by >= 0 &&
        bx + a.width <= width &&
        by + a.height <= height;
      if (!inBounds) continue;
      let overlaps = false;
      for (let j = 0; j < anchors.length; j++) {
        if (j === idx) continue;
        const o = anchors[j];
        if (
          o.x > bx - 4 &&
          o.x < bx + a.width + 4 &&
          o.y > by - 4 &&
          o.y < by + a.height + 4
        ) {
          overlaps = true;
          break;
        }
      }
      if (!overlaps) return { side, visible: true };
    }
    return { side: "right", visible: false };
  });
}

export function spatialNavigate(
  points: readonly { x: number; y: number }[],
  currentIndex: number,
  direction: { dx: number; dy: number },
): number {
  const origin = points[currentIndex];
  if (!origin) return currentIndex;
  let bestIdx = currentIndex;
  let bestScore = Infinity;

  for (let i = 0; i < points.length; i++) {
    if (i === currentIndex) continue;
    const dx = points[i].x - origin.x;
    const dy = points[i].y - origin.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 1e-4) continue;
    const proj = dx * direction.dx + dy * direction.dy;
    if (proj <= 0) continue;
    const perp = Math.abs(dx * direction.dy - dy * direction.dx);
    const score = dist + perp * 2.2;
    if (score < bestScore) {
      bestScore = score;
      bestIdx = i;
    }
  }
  return bestIdx;
}
