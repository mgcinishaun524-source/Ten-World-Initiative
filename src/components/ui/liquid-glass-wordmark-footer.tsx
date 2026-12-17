"use client";

/**
 * LiquidGlassWordmarkFooter
 * Three.js-powered 3D glass wordmark footer with liquid/elastic glass physics.
 * Assembled from the original component source (footer_part1 to 6.txt).
 */

import React, {
  CSSProperties,
  FormEvent,
  ReactNode,
  RefObject,
  Suspense,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import * as THREE from "three";
// @ts-ignore: FontLoader lives in the examples/jsm path
import { FontLoader } from "three/examples/jsm/loaders/FontLoader.js";
// @ts-ignore: TextGeometry lives in the examples/jsm path
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import { gsap, ScrollTrigger } from "gsap/all";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* -------------------------------------------------------------------------- */
/*  Embedded typeface, Inter-style numerals / Latin subset                    */
/* -------------------------------------------------------------------------- */

// Stripped-down typeface JSON built from the original footer_part1 glyph data.
// We only need the characters used in the Ten World Initiative wordmark.
const TYPEFACE_JSON = {
  glyphs: {
    T: {
      x_min: -0.609375, x_max: 808, ha: 878,
      o: "m 808 831 l 508 831 l 508 0 l 298 0 l 298 831 l 0 831 l 0 1013 l 808 1013 l 808 831",
    },
    e: {
      x_min: 0, x_max: 708, ha: 808,
      o: "m 708 321 l 207 321 q 254 186 207 236 q 362 141 298 141 q 501 227 453 141 l 700 227 q 566 36 662 104 q 362 -26 477 -26 q 112 72 213 -26 q 0 369 0 182 q 95 683 0 573 q 358 793 191 793 q 619 677 531 793 q 708 321 708 561 m 501 453 q 460 571 501 531 q 353 612 420 612 q 247 570 287 612 q 207 453 207 529 l 501 453",
    },
    n: {
      x_min: 0, x_max: 673, ha: 786,
      o: "m 673 0 l 474 0 l 474 371 q 450 497 474 453 q 357 548 420 548 q 247 492 282 548 q 213 356 213 437 l 213 0 l 14 0 l 14 748 l 205 748 l 205 660 q 295 741 244 712 q 410 771 346 771 q 579 700 519 771 q 673 507 673 622 l 673 0",
    },
    " ": { x_min: 0, x_max: 0, ha: 853 },
    W: {
      x_min: 0, x_max: 1056, ha: 1150,
      o: "m 1056 749 l 848 0 l 647 0 l 527 536 l 412 0 l 211 0 l 0 749 l 202 749 l 325 226 l 429 748 l 633 748 l 740 229 l 864 749 l 1056 749",
    },
    o: {
      x_min: 0, x_max: 764, ha: 863,
      o: "m 380 -25 q 105 87 211 -25 q 0 372 0 200 q 104 660 0 545 q 380 775 209 775 q 658 659 552 775 q 764 372 764 544 q 658 87 764 200 q 380 -25 552 -25 m 379 142 q 515 216 466 142 q 557 373 557 280 q 515 530 557 465 q 379 607 466 607 q 245 530 294 607 q 204 373 204 465 q 245 218 204 283 q 379 142 294 142",
    },
    r: {
      x_min: 0, x_max: 480, ha: 525,
      o: "m 480 561 q 408 571 436 571 q 319 538 353 571 q 285 435 285 505 l 285 0 l 86 0 l 86 749 l 277 749 l 277 640 q 361 732 312 701 q 468 763 410 763 q 480 762 476 763 l 480 561",
    },
    l: {
      x_min: 14, x_max: 214, ha: 326,
      o: "m 214 0 l 14 0 l 14 1013 l 214 1013 l 214 0",
    },
    d: {
      x_min: 0, x_max: 718, ha: 808,
      o: "m 718 1013 l 718 0 l 527 0 l 527 86 q 437 6 492 35 q 315 -24 383 -24 q 76 94 161 -24 q 0 374 0 199 q 76 647 0 537 q 315 775 164 775 q 435 745 379 775 q 524 663 491 715 l 524 1013 l 718 1013 m 358 601 q 232 526 278 601 q 193 374 193 462 q 232 224 193 288 q 358 143 280 143 q 487 219 440 143 q 528 374 528 285 q 489 530 528 466 q 358 601 442 601",
    },
    I: {
      x_min: 42, x_max: 250, ha: 413,
      o: "m 250 0 l 42 0 l 42 1013 l 250 1013 l 250 0",
    },
    i: {
      x_min: 14, x_max: 214, ha: 326,
      o: "m 214 830 l 14 830 l 14 1013 l 214 1013 l 214 830 m 214 0 l 14 0 l 14 748 l 214 748 l 214 0",
    },
    t: {
      x_min: 0, x_max: 462, ha: 525,
      o: "m 462 592 l 301 592 l 301 192 q 318 125 301 148 q 374 103 336 103 q 406 104 390 103 q 462 110 423 106 l 462 -4 q 412 -17 437 -11 q 356 -24 387 -24 q 207 23 258 -24 q 157 170 157 71 l 157 592 l 0 592 l 0 749 l 157 749 l 157 940 l 301 940 l 301 749 l 462 749 l 462 592",
    },
    a: {
      x_min: 0, x_max: 700, ha: 786,
      o: "m 700 0 l 488 0 q 465 93 469 45 q 365 5 427 37 q 233 -26 303 -26 q 65 37 130 -26 q 0 205 0 101 q 120 409 0 355 q 343 452 168 431 q 465 522 465 468 q 424 588 465 565 q 337 611 384 611 q 250 581 285 611 q 215 503 215 552 l 26 503 q 113 707 26 633 q 328 775 194 775 q 538 723 444 775 q 657 554 657 659 l 657 137 q 666 73 657 101 q 700 33 675 45 l 700 0 m 465 297 l 465 367 q 299 322 358 340 q 193 217 193 287 q 223 150 193 174 q 298 127 254 127 q 417 175 370 127 q 465 297 465 224",
    },
    v: {
      x_min: 0, x_max: 740, ha: 828,
      o: "m 740 749 l 473 0 l 266 0 l 0 749 l 222 749 l 373 211 l 529 749 l 740 749",
    },
    s: {
      x_min: 0, x_max: 681, ha: 775,
      o: "m 681 229 q 568 33 681 105 q 340 -29 471 -29 q 107 39 202 -29 q 0 245 0 114 l 201 245 q 252 155 201 189 q 358 128 295 128 q 436 144 401 128 q 482 205 482 166 q 363 284 482 255 q 143 348 181 329 q 25 533 25 408 q 129 716 25 647 q 340 778 220 778 q 554 710 465 778 q 658 522 643 643 l 463 522 q 419 596 458 570 q 327 622 380 622 q 255 606 290 622 q 221 556 221 590 q 339 473 221 506 q 561 404 528 420 q 681 229 681 344",
    },
    h: {
      x_min: 0, x_max: 673, ha: 786,
      o: "m 673 0 l 474 0 l 474 371 q 450 497 474 453 q 357 548 420 548 q 247 492 282 548 q 213 356 213 437 l 213 0 l 14 0 l 14 1013 l 213 1013 l 213 668 q 302 745 249 718 q 414 771 355 771 q 578 701 519 771 q 673 508 673 622 l 673 0",
    },
    "1": {
      x_min: 197, x_max: 628, ha: 828,
      o: "m 628 0 l 434 0 l 434 674 l 197 674 l 197 810 q 373 837 318 810 q 468 984 450 876 l 628 984 l 628 0",
    },
    "0": {
      x_min: 51, x_max: 779, ha: 828,
      o: "m 415 -26 q 142 129 242 -26 q 51 476 51 271 q 141 825 51 683 q 415 984 242 984 q 687 825 585 984 q 779 476 779 682 q 688 131 779 271 q 415 -26 587 -26 m 415 137 q 529 242 485 137 q 568 477 568 338 q 530 713 568 619 q 415 821 488 821 q 303 718 344 821 q 262 477 262 616 q 301 237 262 337 q 415 137 341 137",
    },
  },
  familyName: "TWI Display",
  ascender: 1024,
  descender: -256,
  underlinePosition: -128,
  underlineThickness: 55,
  boundingBox: { yMin: -278, xMin: -162, yMax: 1215, xMax: 1681 },
  resolution: 1000,
  original_font_information: { familyName: "TWI Display" },
  cssFontWeight: "normal",
  cssFontStyle: "normal",
};

// @ts-ignore: FontLoader accepts raw JSON
const font = new FontLoader().parse(TYPEFACE_JSON);

/* -------------------------------------------------------------------------- */
/*  Glass settings / helpers                                                  */
/* -------------------------------------------------------------------------- */

type GlassSettings = {
  blur: number;
  opacity: number;
  saturation: number;
  tint: string;
  edge: number;
  distortion: number;
};

const defaultGlass: GlassSettings = {
  blur: 2,
  opacity: 0.12,
  saturation: 1.3,
  tint: "#e9dcc9",
  edge: 0.8,
  distortion: 36,
};

type GlassProps = {
  glass?: Partial<GlassSettings>;
  theme?: "light" | "dark";
  accent?: string;
  motion?: boolean;
  className?: string;
  style?: CSSProperties;
};

const finiteRange = (
  value: number | undefined,
  fallback: number,
  min: number,
  max: number
) =>
  typeof value === "number" && Number.isFinite(value)
    ? Math.min(max, Math.max(min, value))
    : fallback;

function glassStyle(
  glass: Partial<GlassSettings> = {},
  accent?: string
): CSSProperties {
  const tint =
    glass.tint === undefined
      ? "var(--color-card, Canvas)"
      : /^#[0-9a-f]{6}$/i.test(glass.tint)
      ? glass.tint
      : defaultGlass.tint;
  const accentLight =
    accent &&
    /^#[0-9a-f]{6}$/i.test(accent) &&
    parseInt(accent.slice(1, 3), 16) * 0.299 +
      parseInt(accent.slice(3, 5), 16) * 0.587 +
      parseInt(accent.slice(5, 7), 16) * 0.114 >
      170;
  return {
    "--glass-blur": `${finiteRange(glass.blur, 2, 0, 40)}px`,
    "--glass-opacity": finiteRange(glass.opacity, 0.12, 0.04, 0.95),
    "--glass-saturation": finiteRange(glass.saturation, 1.3, 0.5, 2),
    "--glass-tint": tint,
    "--glass-edge": finiteRange(glass.edge, 0.8, 0, 1),
    "--glass-distortion": finiteRange(glass.distortion, 36, 0, 60),
    ...(accent
      ? {
          "--glass-accent": accent,
          "--g-accent-ink": accentLight ? "#183022" : "#f4fff5",
        }
      : {}),
  } as CSSProperties;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}

/* -------------------------------------------------------------------------- */
/*  Minimal CSS injected into the component scope                             */
/* -------------------------------------------------------------------------- */

const footerStyles = `
.lgwf{font-family:inherit;color-scheme:light;}
.lgwf[data-theme=dark]{color-scheme:dark;}
.lgwf[data-motion=off] *{transition:none!important;animation:none!important;}
.lgwf .g-footer-frame{position:relative;}
.lgwf .g-footer{position:relative;border-radius:28px;overflow:visible;}
.lgwf .g-footer-surface,.lgwf .g-footer-rim{position:absolute;inset:-32px;pointer-events:none;z-index:0;}
.lgwf .g-footer-surface{border-radius:calc(28px + 32px);overflow:hidden;
  backdrop-filter:blur(var(--glass-blur,2px)) saturate(var(--glass-saturation,1.3));
  background:color-mix(in srgb,var(--glass-tint,Canvas) calc(var(--glass-opacity,.12)*100%),transparent);}
.lgwf .g-footer-content{position:relative;z-index:1;padding:1.75rem 2rem 1.25rem;}
.lgwf .g-footer-intro{max-width:26rem;margin-bottom:1.25rem;}
.lgwf .g-footer-intro h2{font-size:1.1rem;font-weight:600;margin:0 0 .35rem;}
.lgwf .g-footer-intro p{color:color-mix(in srgb,currentColor 65%,transparent);font-size:.82rem;line-height:1.55;margin:0 0 .75rem;}
.lgwf .g-footer-brand{display:inline-flex;align-items:center;gap:.5rem;font-weight:600;text-decoration:none;color:inherit;margin-bottom:.5rem;}
.lgwf .g-footer-brand-icon{display:flex;align-items:center;}
.lgwf .g-footer-links{display:flex;flex-wrap:wrap;gap:1.5rem;padding:.9rem 1.25rem;border-radius:14px;margin-bottom:1rem;
  background:color-mix(in srgb,var(--glass-tint,Canvas) calc(var(--glass-opacity,.12)*100%),transparent);
  backdrop-filter:blur(calc(var(--glass-blur,2px)*.5));}
.lgwf .g-footer-links nav h3{font-size:.6rem;font-weight:700;letter-spacing:.15em;text-transform:uppercase;opacity:.55;margin:0 0 .45rem;}
.lgwf .g-footer-links nav a{display:flex;align-items:center;gap:.25rem;font-size:.78rem;text-decoration:none;color:inherit;opacity:.7;
  transition:opacity .15s;padding:.1rem 0;}
.lgwf .g-footer-links nav a:hover{opacity:1;}
.lgwf .g-footer-links nav a svg{width:.65rem;height:.65rem;opacity:.5;flex-shrink:0;}
.lgwf .g-footer-bottom{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem;
  padding-top:.6rem;border-top:1px solid color-mix(in srgb,currentColor 12%,transparent);font-size:.68rem;opacity:.5;}
.lgwf .g-footer-status{font-size:.72rem;min-height:1rem;margin-top:.2rem;opacity:.6;}
.lgwf .g-footer-form{display:flex;flex-direction:column;gap:.4rem;}
.lgwf .g-footer-input{display:flex;gap:.5rem;align-items:center;}
.lgwf .g-footer-input input{flex:1;padding:.4rem .65rem;border-radius:8px;border:1px solid color-mix(in srgb,currentColor 20%,transparent);
  background:transparent;color:inherit;font-size:.78rem;outline:none;}
.lgwf .g-footer-input input:focus{border-color:var(--glass-accent,currentColor);}
.lgwf .g-footer-input button{display:flex;align-items:center;justify-content:center;width:1.85rem;height:1.85rem;border-radius:8px;
  background:var(--glass-accent,currentColor);border:none;cursor:pointer;color:var(--g-accent-ink,#fff);}
.lgwf .g-footer-input button svg{width:.85rem;height:.85rem;}
.lgwf .g-footer-wave{fill:none;stroke:color-mix(in srgb,currentColor 22%,transparent);stroke-width:1.5;}
.lgwf .g-footer-liquid{position:absolute;inset:-32px;pointer-events:none;z-index:2;overflow:visible;}
.lgwf .g-footer-ripple{pointer-events:none;}
.lgwf .g-footer-ripple-shadow{fill:none;stroke:color-mix(in srgb,currentColor 20%,transparent);stroke-width:14;}
.lgwf .g-footer-ripple-highlight{fill:none;stroke:color-mix(in srgb,Canvas 55%,transparent);stroke-width:3;}
.lgwf .g-footer-pointer-lens{position:absolute;top:0;left:0;border-radius:50%;pointer-events:none;z-index:3;
  background:color-mix(in srgb,Canvas 20%,transparent);border:1.5px solid color-mix(in srgb,currentColor 35%,transparent);
  backdrop-filter:blur(4px);}
.lgwf .g-wordmark-canvas{position:relative;z-index:1;width:100%;height:140px;overflow:hidden;}
.lgwf .g-wordmark-canvas canvas{display:block;width:100%;height:100%;}
.lgwf .g-wordmark-fallback{display:block;padding:.5rem 0;font-size:clamp(2rem,6vw,4rem);font-weight:700;opacity:.12;}
.lgwf .g-visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;}
.lgwf .g-material{background:color-mix(in srgb,var(--glass-tint,Canvas) calc(var(--glass-opacity,.12)*100%),transparent);}
@media(max-width:640px){.lgwf .g-footer-content{padding:1.25rem 1rem 1rem;}
  .lgwf .g-footer-links{gap:1rem;padding:.65rem .85rem;}
  .lgwf .g-wordmark-canvas{height:90px;}}
`;

/* -------------------------------------------------------------------------- */
/*  Glass optics hook                                                         */
/* -------------------------------------------------------------------------- */

function useGlassOptics(scope: RefObject<HTMLDivElement | null>) {
  const key = useId().replace(/[^a-zA-Z0-9]/g, "");
  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    const supportsSVGBackdrop =
      /Chrome|Chromium|Edg/.test(navigator.userAgent) &&
      !/CriOS/.test(navigator.userAgent);
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", "0");
    svg.setAttribute("height", "0");
    svg.setAttribute("aria-hidden", "true");
    svg.style.position = "absolute";
    svg.style.pointerEvents = "none";
    const defs = document.createElementNS(ns, "defs");
    svg.append(defs);
    root.append(svg);
    const surfaces = Array.from(
      root.querySelectorAll<HTMLElement>(
        '.g-material:not([data-glass-optics="elastic"])'
      )
    );
    const sizes = new Map<HTMLElement, string>();
    const timers = new Map<HTMLElement, ReturnType<typeof setTimeout>>();
    const build = (el: HTMLElement) => {
      if (!supportsSVGBackdrop) return;
      const w = Math.round(el.offsetWidth),
        h = Math.round(el.offsetHeight);
      if (!w || !h) return;
      const style = getComputedStyle(el);
      const strength =
        parseFloat(style.getPropertyValue("--glass-distortion")) || 0;
      const index = surfaces.indexOf(el),
        id = `glass-optics-${key}-${index}`;
      const radius = Math.min(
        parseFloat(style.borderTopLeftRadius) || 26,
        w / 2,
        h / 2
      );
      const signature = [w, h, strength].join(":");
      if (sizes.get(el) === signature) return;
      sizes.set(el, signature);
      defs.querySelector(`[id="${id}"]`)?.remove();
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(w * 0.5);
      canvas.height = Math.ceil(h * 0.5);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const pixels = ctx.createImageData(canvas.width, canvas.height),
        data = pixels.data;
      const rect = (
        x: number,
        y: number,
        hw: number,
        hh: number,
        r: number
      ) => {
        const qx = Math.abs(x) - hw + r,
          qy = Math.abs(y) - hh + r;
        return (
          Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) +
          Math.min(Math.max(qx, qy), 0) -
          r
        );
      };
      const bevel = Math.min(18, h * 0.25);
      for (let py = 0; py < canvas.height; py++)
        for (let px = 0; px < canvas.width; px++) {
          const x = ((px + 0.5) * w) / canvas.width,
            y = ((py + 0.5) * h) / canvas.height;
          const d = rect(x - w / 2, y - h / 2, w / 2, h / 2, radius);
          const bend = d < 0 ? Math.sin(Math.min(1, -d / bevel) * Math.PI) : 0;
          const nx =
            (rect(x + 1 - w / 2, y - h / 2, w / 2, h / 2, radius) -
              rect(x - 1 - w / 2, y - h / 2, w / 2, h / 2, radius)) *
            0.5;
          const ny =
            (rect(x - w / 2, y + 1 - h / 2, w / 2, h / 2, radius) -
              rect(x - w / 2, y - 1 - h / 2, w / 2, h / 2, radius)) *
            0.5;
          const len = Math.hypot(nx, ny) || 1;
          const i = (py * canvas.width + px) * 4;
          data[i] = 128 + (nx / len) * bend * 110;
          data[i + 1] = 128 + (ny / len) * bend * 110;
          data[i + 2] = 128;
          data[i + 3] = 255;
        }
      ctx.putImageData(pixels, 0, 0);
      const filter = document.createElementNS(ns, "filter");
      Object.entries({
        id,
        x: "0",
        y: "0",
        width: "100%",
        height: "100%",
        "color-interpolation-filters": "sRGB",
      }).forEach(([k, v]) => filter.setAttribute(k, v));
      const map = document.createElementNS(ns, "feImage");
      Object.entries({
        href: canvas.toDataURL(),
        width: "100%",
        height: "100%",
        preserveAspectRatio: "none",
        result: "lens",
      }).forEach(([k, v]) => map.setAttribute(k, v));
      const displacement = document.createElementNS(
        ns,
        "feDisplacementMap"
      );
      Object.entries({
        in: "SourceGraphic",
        in2: "lens",
        scale: String(strength),
        xChannelSelector: "R",
        yChannelSelector: "G",
      }).forEach(([k, v]) => displacement.setAttribute(k, v));
      filter.append(map, displacement);
      defs.append(filter);
      el.style.setProperty("--glass-refraction", `url(#${id})`);
      (el as HTMLElement & { dataset: DOMStringMap }).dataset.refraction = "rim";
    };
    const queue = (el: HTMLElement, delay = 80) => {
      clearTimeout(timers.get(el));
      timers.set(el, setTimeout(() => build(el), delay));
    };
    const resize = new ResizeObserver((entries) =>
      entries.forEach((entry) => queue(entry.target as HTMLElement))
    );
    surfaces.forEach((el) => {
      build(el);
      resize.observe(el);
    });
    const changes = new MutationObserver(() =>
      surfaces.forEach((el) => queue(el, 0))
    );
    changes.observe(root, {
      attributes: true,
      attributeFilter: ["style", "data-theme"],
    });
    return () => {
      resize.disconnect();
      changes.disconnect();
      timers.forEach(clearTimeout);
      svg.remove();
      surfaces.forEach((el) => {
        el.style.removeProperty("--glass-refraction");
        delete (el as HTMLElement & { dataset: DOMStringMap }).dataset.refraction;
      });
    };
  }, [scope, key]);
}

/* -------------------------------------------------------------------------- */
/*  GlassScope wrapper                                                        */
/* -------------------------------------------------------------------------- */

function GlassScope({
  children,
  glass,
  theme,
  accent,
  className = "",
  style,
  motion = true,
}: GlassProps & { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGlassOptics(root);
  return (
    <div
      ref={root}
      className={`lgwf ${className}`}
      data-theme={theme}
      data-motion={motion ? "on" : "off"}
      style={{ ...glassStyle(glass, accent), ...style }}
    >
      <style>{footerStyles}</style>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Elastic edge / pointer physics                                            */
/* -------------------------------------------------------------------------- */

const PADDING = 32;
type Edge = { value: number; velocity: number; target: number; center: number };
type Point = { x: number; y: number };
type Ripple = Point & { age: number; reach: number };
const RIPPLE_DURATION = 1.25;
const CONTROL_SELECTOR = "a,button,input,textarea,select,[contenteditable]";
const smoothstep = (x: number) => {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
};

function GlassFooterMotion({
  footerRef,
  clipId,
  reduced,
  intensity,
  rippleStrength,
  cursorSize = 32,
  showCursor = true,
}: {
  footerRef: RefObject<HTMLElement | null>;
  clipId: string;
  reduced: boolean;
  intensity: number;
  rippleStrength: number;
  cursorSize?: number;
  showCursor?: boolean;
}) {
  const diameter = Number.isFinite(cursorSize)
    ? Math.max(18, Math.min(cursorSize, 56))
    : 32;
  const svg = useRef<SVGSVGElement>(null),
    clip = useRef<SVGPathElement>(null);
  const rim = useRef<SVGPathElement>(null),
    cursor = useRef<HTMLDivElement>(null);
  const rippleLayer = useRef<SVGGElement>(null);

  useLayoutEffect(() => {
    const footer = footerRef.current,
      surface = svg.current,
      outline = rim.current,
      clipping = clip.current,
      lens = cursor.current;
    if (!footer || !surface || !outline || !clipping || !lens) return;
    const amount = Number.isFinite(intensity) ? Math.max(0, Math.min(intensity, 1.5)) : 0;
    const strength = Number.isFinite(rippleStrength) ? Math.max(0, Math.min(rippleStrength, 1.5)) : 0;
    const enabled = !reduced && amount > 0;
    const rippleNodes = Array.from(
      rippleLayer.current?.querySelectorAll<SVGGElement>(".g-footer-ripple") ?? []
    );
    const rippleCircles = rippleNodes.map((node) =>
      Array.from(node.querySelectorAll("circle"))
    );
    const waves: (Ripple | null)[] = rippleNodes.map(() => null);
    let nextWave = 0;
    const edges: Edge[] = Array.from({ length: 4 }, () => ({
      value: 0,
      velocity: 0,
      target: 0,
      center: 0,
    }));
    const pointer = {
      x: 0, y: 0, targetX: 0, targetY: 0,
      visible: 0, targetVisible: 0, initialized: false,
    };
    let width = 1, height = 1, radius = 28, raf = 0, last = 0,
      inView = true, contact: number | null = null;
    let hasPointer = false, disposed = false;

    const round = (n: number) => Number(n.toFixed(3));
    const p = (point: Point) =>
      round(point.x + PADDING) + " " + round(point.y + PADDING);

    function bend(at: number, length: number, edge: Edge) {
      const taper =
        smoothstep((at - radius) / 26) *
        smoothstep((length - radius - at) / 26);
      return (
        edge.value *
        Math.exp(-((at - edge.center) ** 2) / (2 * 55 * 55)) *
        taper
      );
    }

    function draw() {
      let d = "M" + p({ x: radius, y: 0 });
      function curve(point: (t: number) => Point, length: number) {
        const count = Math.max(12, Math.min(90, Math.ceil(length / 12)));
        const step = 1 / count;
        const tangent = (t: number) => {
          const a = point(t - 0.001), b = point(t + 0.001);
          return { x: (b.x - a.x) / 0.002, y: (b.y - a.y) / 0.002 };
        };
        for (let i = 0; i < count; i++) {
          const t = i * step, a = point(t), b = point(t + step);
          const ta = tangent(t), tb = tangent(t + step);
          d +=
            " C" +
            p({ x: a.x + (ta.x * step) / 3, y: a.y + (ta.y * step) / 3 }) +
            " " +
            p({ x: b.x - (tb.x * step) / 3, y: b.y - (tb.y * step) / 3 }) +
            " " +
            p(b);
        }
      }
      curve((t) => {
        const x = radius + t * (width - 2 * radius);
        return { x, y: -bend(x, width, edges[0]) };
      }, width - 2 * radius);
      d += " Q" + p({ x: width, y: 0 }) + " " + p({ x: width, y: radius });
      curve((t) => {
        const y = radius + t * (height - 2 * radius);
        return { x: width + bend(y, height, edges[1]), y };
      }, height - 2 * radius);
      d +=
        " Q" +
        p({ x: width, y: height }) +
        " " +
        p({ x: width - radius, y: height });
      curve((t) => {
        const x = width - radius - t * (width - 2 * radius);
        return { x, y: height + bend(x, width, edges[2]) };
      }, width - 2 * radius);
      d +=
        " Q" + p({ x: 0, y: height }) + " " + p({ x: 0, y: height - radius });
      curve((t) => {
        const y = height - radius - t * (height - 2 * radius);
        return { x: -bend(y, height, edges[3]), y };
      }, height - 2 * radius);
      d += " Q" + p({ x: 0, y: 0 }) + " " + p({ x: radius, y: 0 }) + " Z";
      outline!.setAttribute("d", d);
      clipping!.setAttribute("d", d);
    }

    function targets() {
      const locations = [
        { at: pointer.x, out: -pointer.y, length: width },
        { at: pointer.y, out: pointer.x - width, length: height },
        { at: pointer.x, out: pointer.y - height, length: width },
        { at: pointer.y, out: -pointer.x, length: height },
      ];
      locations.forEach(({ at, out, length }, i) => {
        const edge = edges[i];
        if (hasPointer && at > radius && at < length - radius && Math.abs(out) < 75) {
          edge.center = at;
          const proximity = smoothstep(1 - Math.abs(out) / 75);
          edge.target = Math.max(-12, Math.min(22, 12 + out * 0.8)) * proximity * amount;
        } else edge.target = 0;
      });
    }

    function clearRipples() {
      waves.fill(null);
      rippleNodes.forEach((node) => { node.style.opacity = "0"; });
    }

    function ripple(event: PointerEvent) {
      if (!enabled || strength === 0 || !inView || document.hidden || event.button !== 0 || !event.isPrimary) return;
      if (event.target instanceof Element && event.target.closest(CONTROL_SELECTOR)) return;
      const point = locate(event);
      if (point.x < 0 || point.x > width || point.y < 0 || point.y > height || !waves.length) return;
      const slot = (nextWave++ % waves.length);
      waves[slot] = { ...point, age: 0, reach: Math.max(100, Math.min(270, width * 0.3)) };
      rippleNodes[slot].setAttribute("transform", `translate(${point.x + PADDING} ${point.y + PADDING})`);
      rippleNodes[slot].style.opacity = "0";
      wake();
    }

    function drawRipples(dt: number) {
      waves.forEach((wave, i) => {
        if (!wave) return;
        wave.age += dt;
        const progress = Math.min(1, wave.age / RIPPLE_DURATION);
        const r = 18 + wave.reach * (1 - (1 - progress) ** 2);
        const fadeIn = smoothstep(wave.age / 0.09);
        rippleNodes[i].style.opacity = String(
          Math.min(1, strength * 0.8 * fadeIn * (1 - progress) ** 1.4)
        );
        rippleCircles[i].forEach((circle) => circle.setAttribute("r", String(round(r))));
        if (progress === 1) { waves[i] = null; rippleNodes[i].style.opacity = "0"; }
      });
    }

    function tick(now: number) {
      raf = 0;
      if (disposed || !enabled || !inView || document.hidden) { last = 0; return; }
      const dt = Math.min(0.05, Math.max(0.001, (now - (last || now - 16.67)) / 1000));
      last = now;
      const follow = 1 - Math.exp(-18 * dt), fade = 1 - Math.exp(-16 * dt);
      pointer.x += (pointer.targetX - pointer.x) * follow;
      pointer.y += (pointer.targetY - pointer.y) * follow;
      pointer.visible += (pointer.targetVisible - pointer.visible) * fade;
      targets();
      const steps = Math.ceil(dt / (1 / 120)), h = dt / steps;
      for (let step = 0; step < steps; step++)
        for (const edge of edges) {
          edge.velocity += (-260 * (edge.value - edge.target) - 18 * edge.velocity) * h;
          edge.value += edge.velocity * h;
          if (Math.abs(edge.value) > 29) { edge.value = Math.sign(edge.value) * 29; edge.velocity = 0; }
        }
      draw();
      drawRipples(dt);
      lens!.style.transform =
        "translate3d(" + round(pointer.x - diameter / 2) + "px," + round(pointer.y - diameter / 2) + "px,0)";
      lens!.style.opacity = String(round(pointer.visible));
      const unsettled =
        edges.some((e) => Math.abs(e.value - e.target) > 0.015 || Math.abs(e.velocity) > 0.05) ||
        Math.abs(pointer.x - pointer.targetX) + Math.abs(pointer.y - pointer.targetY) > 0.1 ||
        Math.abs(pointer.visible - pointer.targetVisible) > 0.002 ||
        waves.some(Boolean);
      if (unsettled) wake();
      else {
        edges.forEach((e) => { e.value = e.target; e.velocity = 0; });
        draw();
        pointer.visible = pointer.targetVisible;
        lens!.style.opacity = String(pointer.visible);
        footer!.dataset.meniscusState = "idle";
        last = 0;
      }
    }

    function wake() {
      if (enabled && inView && !document.hidden && !disposed && !raf) {
        footer!.dataset.meniscusState = "active";
        raf = requestAnimationFrame(tick);
      }
    }

    function reset(immediate = false) {
      hasPointer = false; contact = null; pointer.targetVisible = 0;
      edges.forEach((e) => { e.target = 0; });
      if (immediate) {
        cancelAnimationFrame(raf); raf = 0; last = 0; pointer.visible = 0;
        pointer.initialized = false;
        clearRipples();
        edges.forEach((e) => { e.value = 0; e.velocity = 0; });
        lens!.style.opacity = "0"; draw();
        footer!.dataset.meniscusState = enabled ? "idle" : "reduced";
      } else wake();
    }

    function locate(event: PointerEvent) {
      const bounds = footer!.getBoundingClientRect();
      return {
        x: ((event.clientX - bounds.left) * width) / bounds.width,
        y: ((event.clientY - bounds.top) * height) / bounds.height,
      };
    }

    function update(event: PointerEvent) {
      if (!enabled || !inView || document.hidden) return;
      const point = locate(event);
      const near = point.x > -75 && point.x < width + 75 && point.y > -75 && point.y < height + 75;
      if (!near) { if (hasPointer) reset(); return; }
      const control = event.target instanceof Element && !!event.target.closest(CONTROL_SELECTOR);
      if (!pointer.initialized) { pointer.x = point.x; pointer.y = point.y; pointer.initialized = true; }
      pointer.targetX = point.x; pointer.targetY = point.y;
      pointer.targetVisible = showCursor ? (control ? 0.18 : 1) : 0;
      hasPointer = true; wake();
    }

    function move(event: PointerEvent) {
      if (event.pointerType === "touch" && event.pointerId !== contact) return;
      update(event);
    }

    function down(event: PointerEvent) {
      ripple(event);
      if (event.pointerType !== "touch") { update(event); return; }
      if (event.target instanceof Element && event.target.closest(CONTROL_SELECTOR)) return;
      const point = locate(event);
      if (point.x < -24 || point.x > width + 24 || point.y < -24 || point.y > height + 24) return;
      contact = event.pointerId; update(event);
    }

    function release(event: PointerEvent) {
      if (event.type === "pointercancel") { reset(true); return; }
      if (event.pointerId === contact) reset();
    }

    function leave(event: PointerEvent) { if (!event.relatedTarget) reset(); }
    function scroll() { if (hasPointer || waves.some(Boolean)) reset(true); }
    function visibility() { if (document.hidden) reset(true); }
    function blur() { reset(true); }

    function resize() {
      width = Math.max(1, footer!.offsetWidth);
      height = Math.max(1, footer!.offsetHeight);
      radius = Math.min(
        parseFloat(getComputedStyle(footer!).borderTopLeftRadius) || 28,
        width / 2,
        height / 2
      );
      surface!.setAttribute("viewBox", "0 0 " + (width + PADDING * 2) + " " + (height + PADDING * 2));
      reset(true);
    }

    const size = new ResizeObserver(resize);
    size.observe(footer);
    resize();

    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) reset(true);
    });
    intersection.observe(footer);

    if (enabled) {
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerdown", down, { passive: true });
      window.addEventListener("pointerup", release, { passive: true });
      window.addEventListener("pointercancel", release, { passive: true });
      document.addEventListener("pointerout", leave, { passive: true });
      window.addEventListener("scroll", scroll, { passive: true, capture: true });
      window.addEventListener("blur", blur);
      document.addEventListener("visibilitychange", visibility);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      size.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      document.removeEventListener("pointerout", leave);
      window.removeEventListener("scroll", scroll, true);
      window.removeEventListener("blur", blur);
      document.removeEventListener("visibilitychange", visibility);
      lens.style.opacity = "0";
      delete footer.dataset.meniscusState;
      clearRipples();
    };
  }, [footerRef, reduced, intensity, rippleStrength, diameter, showCursor]);

  return (
    <>
      <svg
        ref={svg}
        className="g-footer-rim g-footer-liquid"
        viewBox="0 0 1064 664"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            <path ref={clip} />
          </clipPath>
        </defs>
        <g ref={rippleLayer} clipPath={`url(#${clipId})`}>
          {[0, 1, 2].map((index) => (
            <g key={index} className="g-footer-ripple" opacity="0">
              <circle
                className="g-footer-ripple-shadow"
                cy="1.5"
                r="0"
                vectorEffect="non-scaling-stroke"
              />
              <circle
                className="g-footer-ripple-highlight"
                r="0"
                vectorEffect="non-scaling-stroke"
              />
            </g>
          ))}
        </g>
        <path
          ref={rim}
          className="g-footer-wave"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div
        ref={cursor}
        className="g-footer-pointer-lens g-material"
        style={{ width: diameter, height: diameter }}
        aria-hidden="true"
      />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  3D Glass Wordmark                                                         */
/* -------------------------------------------------------------------------- */

function FooterGlassWordmark({
  text,
  reduced,
  depth = 0.3,
  intensity = 1,
  opacity = 0.18,
  edge = 0.65,
  dark = false,
  refractionImage,
  refractionTargetRef,
  refractionOverlay,
  tint = "#eee7da",
  blur = 10,
}: {
  text: string;
  reduced: boolean;
  depth?: number;
  intensity?: number;
  opacity?: number;
  edge?: number;
  dark?: boolean;
  refractionImage?: string;
  refractionTargetRef?: RefObject<HTMLElement | null>;
  refractionOverlay?: string;
  tint?: string;
  blur?: number;
}) {
  const host = useRef<HTMLDivElement>(null);
  const refresh = useRef<() => void>(() => {});
  const optics = useRef({ opacity, edge, tint, blur, refractionOverlay });
  optics.current = { opacity, edge, tint, blur, refractionOverlay };
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      setAvailable(false);
      return;
    }
    setAvailable(true);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0, 0);
    renderer.toneMapping = THREE.NoToneMapping;
    element.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(dark ? "#66726b" : "#e7dfcf");

    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);

    const material = new THREE.MeshPhysicalMaterial({
      color: "white",
      metalness: 0,
      roughness: 0.015,
      transmission: 1,
      thickness: 0.95,
      ior: 1.5,
      clearcoat: 0,
      envMapIntensity: 0.52,
      attenuationColor: "white",
      attenuationDistance: Infinity,
    });

    const group = new THREE.Group();
    const letters: THREE.Mesh<TextGeometry, THREE.MeshPhysicalMaterial>[] = [];
    let advance = 0;
    for (const character of (text.trim() || "TWI").slice(0, 24)) {
      const geometry = new TextGeometry(character, {
        font,
        size: 1,
        depth: Math.max(0.08, Math.min(depth, 0.6)),
        curveSegments: 18,
        bevelEnabled: true,
        bevelSegments: 8,
        bevelSize: 0.035,
        bevelThickness: 0.065,
      });
      geometry.computeBoundingBox();
      const size = geometry.boundingBox!.getSize(new THREE.Vector3());
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(advance, -0.5, 0);
      advance += size.x + 0.045;
      letters.push(mesh);
      group.add(mesh);
    }
    group.position.x = -advance / 2;

    const pivot = new THREE.Group();
    pivot.rotation.x = -0.055;
    pivot.add(group);
    scene.add(pivot);

    const colorTarget = new THREE.WebGLRenderTarget(1, 1, {
      type: THREE.HalfFloatType,
      samples: 2,
    });
    const maskTarget = new THREE.WebGLRenderTarget(1, 1, { samples: 2 });
    const maskMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      toneMapped: false,
    });

    const composite = new THREE.Scene();
    const quadMaterial = new THREE.ShaderMaterial({
      uniforms: {
        color: { value: colorTarget.texture },
        mask: { value: maskTarget.texture },
      },
      vertexShader:
        "varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: `uniform sampler2D color; uniform sampler2D mask; varying vec2 vUv;
        void main(){gl_FragColor=vec4(texture2D(color,vUv).rgb,texture2D(mask,vUv).r);
          #include <colorspace_fragment>
        }`,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), quadMaterial);
    composite.add(quad);
    const quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const black = new THREE.Color(0);
    let frame = 0, disposed = false;
    let photo: THREE.CanvasTexture | null = null,
      original: THREE.Texture | null = null;
    let environment: THREE.WebGLRenderTarget | null = null;
    const pmrem = new THREE.PMREMGenerator(renderer);
    let photograph: HTMLImageElement | null = null;
    const backdrop = document.createElement("canvas"),
      ctx = backdrop.getContext("2d")!;

    function render() {
      if (disposed || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (disposed) return;
        renderer.setRenderTarget(colorTarget);
        renderer.render(scene, camera);
        const background = scene.background;
        scene.background = black;
        scene.overrideMaterial = maskMaterial;
        renderer.setRenderTarget(maskTarget);
        renderer.render(scene, camera);
        scene.background = background;
        scene.overrideMaterial = null;
        renderer.setRenderTarget(null);
        renderer.render(composite, quadCamera);
      });
    }

    function sampleBackdrop() {
      if (!photograph || !photo) return;
      const box = element!.getBoundingClientRect(),
        target = refractionTargetRef?.current;
      const ground = (target ?? element!).getBoundingClientRect();
      const cover = Math.max(
        ground.width / photograph.naturalWidth,
        ground.height / photograph.naturalHeight
      );
      const position = target
        ? getComputedStyle(target).backgroundPosition.split(" ")
        : ["50%", "50%"];
      const fraction = (value: string | undefined) =>
        value?.endsWith("%") ? parseFloat(value) / 100 : 0.5;
      backdrop.width = Math.max(1, Math.round(box.width * 1.5));
      backdrop.height = Math.max(1, Math.round(box.height * 1.5));
      ctx.setTransform(1.5, 0, 0, 1.5, 0, 0);
      ctx.drawImage(
        photograph,
        (ground.width - photograph.naturalWidth * cover) * fraction(position[0]) -
          box.x + ground.x,
        (ground.height - photograph.naturalHeight * cover) * fraction(position[1]) -
          box.y + ground.y,
        photograph.naturalWidth * cover,
        photograph.naturalHeight * cover
      );
      if (optics.current.refractionOverlay) {
        ctx.fillStyle = optics.current.refractionOverlay;
        ctx.fillRect(0, 0, box.width, box.height);
      }
      photo.needsUpdate = true;
    }

    refresh.current = () => {
      material.envMapIntensity = 0.3 + optics.current.edge * 0.5;
      material.color
        .set("white")
        .lerp(new THREE.Color(optics.current.tint), optics.current.opacity * 0.025);
      sampleBackdrop();
      render();
    };

    if (refractionImage)
      new THREE.TextureLoader().load(
        refractionImage,
        (texture) => {
          if (disposed) { texture.dispose(); return; }
          original = texture;
          photograph = texture.image;
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.mapping = THREE.EquirectangularReflectionMapping;
          environment = pmrem.fromEquirectangular(texture);
          scene.environment = environment.texture;
          photo = new THREE.CanvasTexture(backdrop);
          photo.colorSpace = THREE.SRGBColorSpace;
          scene.background = photo;
          sampleBackdrop();
          render();
        },
        undefined,
        render
      );

    const resize = () => {
      const { width, height } = element.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height);
      const dpr = renderer.getPixelRatio();
      colorTarget.setSize(Math.round(width * dpr), Math.round(height * dpr));
      maskTarget.setSize(Math.round(width * dpr), Math.round(height * dpr));
      camera.aspect = width / height;
      camera.position.set(
        0,
        0.035,
        Math.max(
          2.9,
          advance /
            (2 * Math.tan(THREE.MathUtils.degToRad(14)) * camera.aspect)
        ) *
          1.04 +
          depth +
          0.15
      );
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      sampleBackdrop();
      render();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();

    const context = gsap.context(() => {});
    const visibility = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        visibility.disconnect();
        if (reduced || intensity <= 0) return;
        context.add(() => {
          gsap.fromTo(
            letters.map((letter) => letter.rotation),
            { y: -0.27 * intensity, x: 0.12 * intensity },
            {
              y: 0, x: 0, duration: 1.4, stagger: 0.065,
              ease: "expo.out", onUpdate: render,
            }
          );
          gsap.fromTo(
            letters.map((letter) => letter.position),
            { z: -0.5 * intensity },
            {
              z: 0, duration: 1.4, stagger: 0.065,
              ease: "expo.out", onUpdate: render,
            }
          );
        });
      },
      { threshold: 0.12 }
    );
    visibility.observe(element);

    const toX = gsap.quickTo(pivot.rotation, "y", {
      duration: 0.8, ease: "power3.out", onUpdate: render,
    });
    const toY = gsap.quickTo(pivot.rotation, "x", {
      duration: 0.8, ease: "power3.out", onUpdate: render,
    });

    const move = (event: PointerEvent) => {
      if (reduced || event.pointerType !== "mouse") return;
      const box = element.getBoundingClientRect();
      toX(((event.clientX - box.x) / box.width - 0.5) * 0.18 * intensity);
      toY(((event.clientY - box.y) / box.height - 0.5) * 0.16 * intensity);
    };
    const leave = () => { toX(0); toY(-0.055); };

    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", leave);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      context.revert();
      toX.tween?.kill();
      toY.tween?.kill();
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", leave);
      letters.forEach((letter) => letter.geometry.dispose());
      material.dispose();
      photo?.dispose();
      original?.dispose();
      environment?.dispose();
      pmrem.dispose();
      colorTarget.dispose();
      maskTarget.dispose();
      maskMaterial.dispose();
      quad.geometry.dispose();
      quadMaterial.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      refresh.current = () => {};
    };
  }, [text, reduced, depth, intensity, dark, refractionImage, refractionTargetRef]);

  useEffect(() => refresh.current(), [opacity, edge, tint, blur, refractionOverlay]);

  return (
    <div
      ref={host}
      className="g-wordmark-canvas"
      data-renderer={available ? "webgl" : "fallback"}
      aria-hidden="true"
    >
      {!available && (
        <span className="g-wordmark-fallback">{text}</span>
      )}
    </div>
  );
}

const Wordmark = FooterGlassWordmark;

/* -------------------------------------------------------------------------- */
/*  Public types                                                              */
/* -------------------------------------------------------------------------- */

export type GlassFooterLinkGroup = {
  title: string;
  links: { label: string; href: string }[];
};

export type LiquidGlassWordmarkFooterProps = GlassProps & {
  wordmark?: string;
  brand?: string;
  brandIcon?: ReactNode;
  brandHref?: string;
  refractionImage?: string;
  refractionTargetRef?: RefObject<HTMLElement | null>;
  refractionOverlay?: string;
  title?: string;
  description?: string;
  groups: GlassFooterLinkGroup[];
  copyright?: string;
  onSubscribe?: (email: string) => Promise<void>;
  subscriptionNote?: string;
  depth?: number;
  motionIntensity?: number;
  /** Click/tap ripple strength, 0 to 1.5. */
  rippleStrength?: number;
  /** Pointer lens diameter in pixels, clamped to 18..56. */
  cursorSize?: number;
  /** Hides the decorative lens while keeping elastic edges and ripples active. */
  showCursor?: boolean;
};

/* -------------------------------------------------------------------------- */
/*  Main exported component                                                   */
/* -------------------------------------------------------------------------- */

export function LiquidGlassWordmarkFooter({
  wordmark = "Ten World",
  brand = "Ten World Initiative",
  brandIcon,
  brandHref = "/",
  refractionImage,
  refractionTargetRef,
  refractionOverlay,
  title = "Technology Within Everyone's Reach.",
  description = "A Zimbabwean social enterprise working toward meaningful technology access for one million people across Africa by 2035.",
  groups,
  copyright,
  onSubscribe,
  subscriptionNote,
  depth = 0.3,
  motionIntensity = 1,
  rippleStrength = 1,
  cursorSize = 32,
  showCursor = true,
  motion = true,
  ...props
}: LiquidGlassWordmarkFooterProps) {
  const root = useRef<HTMLElement>(null);
  const formId = useId();
  const clipId =
    "footer-glass-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [status, setStatus] = useState<
    "idle" | "pending" | "success" | "error"
  >("idle");
  const reduced = useReducedMotion() || !motion;

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(".g-footer-content", {
        y: 14,
        duration: 0.8,
        ease: "expo.out",
        scrollTrigger: {
          trigger: root.current,
          start: "top 92%",
          once: true,
        },
      });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true }
  );

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!onSubscribe || status === "pending") return;
    const form = event.currentTarget;
    setStatus("pending");
    try {
      await onSubscribe(String(new FormData(form).get("email") ?? ""));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <GlassScope {...props} motion={motion}>
      <div className="g-footer-frame">
        <footer ref={root} className="g-footer" aria-label={brand}>
          <div
            className="g-footer-surface g-material"
            data-glass-optics="elastic"
            aria-hidden="true"
            style={{ clipPath: `url(#${clipId})` }}
          />
          <div className="g-footer-content">
            <div className="g-footer-intro">
              <a
                className="g-footer-brand"
                href={brandHref}
                aria-label={brand + " home"}
              >
                {brandIcon && (
                  <span aria-hidden="true" className="g-footer-brand-icon">
                    {brandIcon}
                  </span>
                )}
                {brand}
              </a>
              <h2>{title}</h2>
              <p>{description}</p>
              {onSubscribe && (
                <form className="g-footer-form" onSubmit={submit}>
                  <label className="g-visually-hidden" htmlFor={formId}>
                    Email address
                  </label>
                  <div className="g-footer-input">
                    <input
                      id={formId}
                      name="email"
                      type="email"
                      placeholder="Your email address"
                      autoComplete="email"
                      required
                      disabled={status === "pending"}
                    />
                    <button
                      type="submit"
                      aria-label="Join the mailing list"
                      disabled={status === "pending"}
                    >
                      {status === "success" ? (
                        <Check />
                      ) : (
                        <ArrowRight />
                      )}
                    </button>
                  </div>
                  {subscriptionNote && <small>{subscriptionNote}</small>}
                  <p className="g-footer-status" role="status">
                    {status === "pending"
                      ? "One moment..."
                      : status === "success"
                      ? "Thanks. Your request was received."
                      : status === "error"
                      ? "That did not go through. Please try again."
                      : ""}
                  </p>
                </form>
              )}
            </div>
            <div className="g-footer-links g-material" data-glass-light="static">
              {groups.map((group) => (
                <nav key={group.title} aria-label={group.title}>
                  <h3>{group.title}</h3>
                  {group.links.map((link) => (
                    <a key={link.href} href={link.href}>
                      {link.label}
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  ))}
                </nav>
              ))}
            </div>
          </div>
          <div className="g-footer-bottom">
            <span>{copyright ?? brand}</span>
            <span>
              <span className="g-footer-dot" aria-hidden="true" />
              Bridging Africa's Digital Divide.
            </span>
          </div>
          <Suspense
            fallback={
              <div className="g-wordmark-canvas">
                <span className="g-wordmark-fallback">{wordmark}</span>
              </div>
            }
          >
            <Wordmark
              text={wordmark}
              reduced={reduced}
              depth={depth}
              intensity={motionIntensity}
              opacity={props.glass?.opacity}
              edge={props.glass?.edge}
              dark={props.theme === "dark"}
              refractionImage={refractionImage}
              refractionTargetRef={refractionTargetRef}
              refractionOverlay={refractionOverlay}
              tint={props.glass?.tint}
              blur={props.glass?.blur}
            />
          </Suspense>
        </footer>
        <GlassFooterMotion
          footerRef={root}
          clipId={clipId}
          reduced={reduced}
          intensity={motionIntensity}
          rippleStrength={rippleStrength}
          cursorSize={cursorSize}
          showCursor={showCursor}
        />
      </div>
    </GlassScope>
  );
}

export default LiquidGlassWordmarkFooter;
