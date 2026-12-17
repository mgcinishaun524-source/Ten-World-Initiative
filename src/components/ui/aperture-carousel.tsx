"use client";

/**
 * Aperture Carousel
 * A full-bleed image carousel where the next picture opens through a circular
 * iris that grows from wherever you click, with a hairline ring riding its edge.
 * Titles rise out of a mask, a hairline fills toward the next slide, and the
 * cursor becomes a small "Next / Prev" lens.
 *
 * Click the right half for next, the left half for previous, swipe, or use the
 * arrow keys. Slides without an `image` get a painted landscape, so it works
 * with no assets at all.
 */

import * as React from "react";

export type LandPalette = "dawn" | "alpine" | "dusk" | "mist";

export type Slide = {
  image?: string;
  title?: string;
  caption?: string;
  alt?: string;
  /** Palette and seed of the painted landscape used when `image` is empty. */
  palette?: LandPalette;
  seed?: number;
};

export type ApertureCarouselProps = {
  slides?: Slide[];
  /** Any CSS length. Default 100svh. */
  height?: number | string;
  /** ms per slide; 0 turns autoplay off. */
  autoplay?: number;
  /** ms for the iris to open. */
  duration?: number;
  /** Colour of the ring, counter, cursor lens and text. */
  ink?: string;
  /** Accent colour for active hairline indicator & subtle detail. */
  accent?: string;
  /** Hide the custom "Next / Prev" cursor lens. */
  plainCursor?: boolean;
  /** Optional eyebrow displayed above the slide title. */
  eyebrow?: string;
  onChange?: (index: number) => void;
  className?: string;
  style?: React.CSSProperties;
  ariaLabel?: string;
  /** Optional action node rendered centered at the bottom of the hero chrome. */
  action?: React.ReactNode;
  /** Horizontal alignment of the foreground chrome copy. Defaults to "left". */
  align?: "left" | "center";
};

// #region logic
/** Radius that covers a w×h box from (x, y): the distance to the farthest corner. */
export function coverRadius(x: number, y: number, w: number, h: number): number {
  return Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
}

export function wrap(i: number, n: number): number {
  return n ? ((i % n) + n) % n : 0;
}

/** +1 for the right half, -1 for the left. */
export function sideOf(x: number, w: number): 1 | -1 {
  return x >= w / 2 ? 1 : -1;
}

export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}
// #endregion

const PALETTES: Record<
  LandPalette,
  { skyTop: string; skyBot: string; ridge1: string; ridge2: string; ridge3: string; sun: string }
> = {
  dawn: {
    skyTop: "#183B63",
    skyBot: "#A9D4F5",
    ridge1: "#2A5480",
    ridge2: "#1D426B",
    ridge3: "#102B49",
    sun: "#C9A34A",
  },
  alpine: {
    skyTop: "#102B49",
    skyBot: "#EAF4FC",
    ridge1: "#4C79A3",
    ridge2: "#264B73",
    ridge3: "#143050",
    sun: "#FFFFFF",
  },
  dusk: {
    skyTop: "#102B49",
    skyBot: "#6F97C0",
    ridge1: "#31547A",
    ridge2: "#1D3B5E",
    ridge3: "#0E223B",
    sun: "#D9B96B",
  },
  mist: {
    skyTop: "#2A4D73",
    skyBot: "#F5F8FC",
    ridge1: "#7EA5C9",
    ridge2: "#4A7299",
    ridge3: "#183B63",
    sun: "#EAF4FC",
  },
};

function paintedDataUrl(palette: LandPalette = "dawn", seed = 1): string {
  const p = PALETTES[palette] ?? PALETTES.dawn;
  const pseudo = (n: number) => {
    const x = Math.sin(seed * 91.7 + n * 17.3) * 43758.5453;
    return x - Math.floor(x);
  };
  const sunX = 280 + Math.round(pseudo(1) * 640);
  const sunY = 180 + Math.round(pseudo(2) * 140);
  const r1y = 430 + Math.round(pseudo(3) * 60);
  const r2y = 510 + Math.round(pseudo(4) * 55);
  const r3y = 600 + Math.round(pseudo(5) * 45);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${p.skyTop}" />
        <stop offset="100%" stop-color="${p.skyBot}" />
      </linearGradient>
    </defs>
    <rect width="1200" height="800" fill="url(#sky)" />
    <circle cx="${sunX}" cy="${sunY}" r="54" fill="${p.sun}" fill-opacity="0.32" />
    <path d="M0 800 L0 ${r1y} Q300 ${r1y - 80} 620 ${r1y - 10} T1200 ${r1y - 35} L1200 800 Z" fill="${p.ridge1}" />
    <path d="M0 800 L0 ${r2y} Q360 ${r2y - 70} 720 ${r2y + 15} T1200 ${r2y - 20} L1200 800 Z" fill="${p.ridge2}" />
    <path d="M0 800 L0 ${r3y} Q420 ${r3y - 50} 840 ${r3y + 20} T1200 ${r3y - 10} L1200 800 Z" fill="${p.ridge3}" />
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const DEFAULT_SLIDES: Slide[] = [
  {
    title: "Connected Classrooms",
    caption: "Expanding meaningful access to digital learning tools.",
    palette: "dawn",
    seed: 3,
  },
  {
    title: "Built to Endure",
    caption: "Hardware, teacher support, and continuing technical stewardship.",
    palette: "alpine",
    seed: 7,
  },
  {
    title: "Continental Horizon",
    caption: "A long-term commitment toward one million people across Africa by 2035.",
    palette: "mist",
    seed: 11,
  },
];

const AP_CSS = [
  ".ap-root { position: relative; width: 100%; overflow: hidden; user-select: none; -webkit-user-select: none; background: #102B49; isolation: isolate; outline: none; }",
  "@media (hover: hover) and (pointer: fine) { .ap-root--lens { cursor: none; } .ap-root--lens button, .ap-root--lens a { cursor: pointer; } }",
  ".ap-layer { position: absolute; inset: 0; overflow: hidden; }",
  ".ap-img { width: 100%; height: 100%; object-fit: cover; object-position: center 35%; display: block; pointer-events: none; will-change: transform; }",
  ".ap-shade { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(to top, rgba(16, 43, 73, 0.86) 0%, rgba(16, 43, 73, 0.44) 45%, rgba(16, 43, 73, 0.18) 100%); }",
  ".ap-ring { position: absolute; border-radius: 9999px; pointer-events: none; transform: translate(-50%, -50%); will-change: width, height, opacity; box-sizing: border-box; }",
  ".ap-chrome { position: relative; z-index: 10; height: 100%; max-width: 1340px; margin: 0 auto; padding: 108px 20px 36px; display: flex; flex-direction: column; justify-content: flex-end; pointer-events: none; }",
  "@media (min-width: 640px) { .ap-chrome { padding: 120px 32px 48px; } }",
  ".ap-meta-row { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 24px; }",
  ".ap-action { display: flex; justify-content: center; margin-top: 26px; }",
  ".ap-chrome--center .ap-meta-row { flex-direction: column; align-items: center; justify-content: flex-end; gap: 18px; }",
  ".ap-chrome--center .ap-copy { max-width: 780px; margin: 0 auto; text-align: center; }",
  ".ap-chrome--center .ap-caption { margin-left: auto; margin-right: auto; }",
  ".ap-chrome--center .ap-controls { align-items: center; }",
  ".ap-copy { max-width: 760px; }",
  ".ap-eyebrow { font-family: var(--font-sans, sans-serif); font-size: 11px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 12px; opacity: 0.92; }",
  ".ap-title-mask { overflow: hidden; }",
  ".ap-title { font-family: var(--font-display, sans-serif); font-size: clamp(2rem, 4.8vw, 4rem); font-weight: 600; line-height: 1.06; letter-spacing: -0.03em; margin: 0; will-change: transform, opacity; }",
  ".ap-caption-mask { overflow: hidden; margin-top: 14px; }",
  ".ap-caption { font-family: var(--font-sans, sans-serif); font-size: clamp(0.98rem, 1.35vw, 1.15rem); line-height: 1.65; margin: 0; max-width: 58ch; will-change: transform, opacity; opacity: 0.88; }",
  ".ap-controls { pointer-events: auto; display: flex; flex-direction: column; align-items: flex-start; gap: 12px; min-width: 210px; }",
  "@media (min-width: 768px) { .ap-controls { align-items: flex-end; } }",
  ".ap-counter-row { display: flex; align-items: center; gap: 14px; font-family: var(--font-mono, monospace); font-size: 12px; font-weight: 500; letter-spacing: 0.14em; font-variant-numeric: tabular-nums; }",
  ".ap-nav-btn { display: inline-flex; align-items: center; justify-content: center; width: 34px; height: 34px; border-radius: 9999px; border: 1px solid rgba(255,255,255,0.28); background: rgba(255,255,255,0.10); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); color: inherit; transition: background-color 200ms ease, border-color 200ms ease, transform 200ms ease; }",
  ".ap-nav-btn:hover { background: rgba(255,255,255,0.22); border-color: rgba(255,255,255,0.55); transform: scale(1.04); }",
  ".ap-dots { display: flex; align-items: center; gap: 6px; }",
  ".ap-dot { height: 2px; border: 0; padding: 6px 0; background: transparent; cursor: pointer; display: flex; align-items: center; }",
  ".ap-dot-bar { display: block; height: 2px; border-radius: 2px; transition: width 320ms cubic-bezier(0.22,1,0.36,1), opacity 240ms ease, background-color 240ms ease; }",
  ".ap-progress-track { width: 100%; max-width: 240px; height: 1px; background: rgba(255,255,255,0.22); overflow: hidden; }",
  ".ap-progress-fill { height: 100%; width: 100%; transform-origin: left center; will-change: transform; }",
  ".ap-lens { position: absolute; top: 0; left: 0; width: 68px; height: 68px; border-radius: 9999px; pointer-events: none; z-index: 20; display: flex; align-items: center; justify-content: center; font-family: var(--font-mono, monospace); font-size: 10px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); background: rgba(16, 43, 73, 0.34); transition: opacity 180ms ease; will-change: transform, opacity; }",
  "@keyframes apRise { from { transform: translateY(104%); opacity: 0; } to { transform: translateY(0%); opacity: 1; } }",
  ".ap-rise { animation: apRise 640ms cubic-bezier(0.22, 1, 0.36, 1) both; }",
  ".ap-rise-delay { animation: apRise 680ms cubic-bezier(0.22, 1, 0.36, 1) 70ms both; }",
  "@media (prefers-reduced-motion: reduce) { .ap-rise, .ap-rise-delay { animation: none; } .ap-lens { display: none; } }",
].join("\n");

export function ApertureCarousel({
  slides = DEFAULT_SLIDES,
  height = "100svh",
  autoplay = 6200,
  duration = 900,
  ink = "#FFFFFF",
  accent = "#C9A34A",
  plainCursor = false,
  eyebrow,
  onChange,
  className = "",
  style,
  ariaLabel = "Image carousel",
  action,
  align = "left",
}: ApertureCarouselProps) {
  const safeSlides = slides.length > 0 ? slides : DEFAULT_SLIDES;
  const total = safeSlides.length;

  const rootRef = React.useRef<HTMLDivElement>(null);
  const swipeStartRef = React.useRef<{ x: number; y: number } | null>(null);
  const rafRef = React.useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = React.useState(0);
  const [prevIndex, setPrevIndex] = React.useState<number | null>(null);
  const [irisOrigin, setIrisOrigin] = React.useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [irisRadius, setIrisRadius] = React.useState<number>(0);
  const [maxRadius, setMaxRadius] = React.useState<number>(0);
  const [isOpening, setIsOpening] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [reducedMotion, setReducedMotion] = React.useState(false);

  const [cursor, setCursor] = React.useState<{
    visible: boolean;
    x: number;
    y: number;
    side: 1 | -1;
    overButton: boolean;
  }>({ visible: false, x: 0, y: 0, side: 1, overButton: false });

  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = () => setReducedMotion(mq.matches);
    mq.addEventListener?.("change", handler);
    return () => mq.removeEventListener?.("change", handler);
  }, []);

  const resolvedImages = React.useMemo(
    () =>
      safeSlides.map((s, idx) =>
        s.image ? s.image : paintedDataUrl(s.palette ?? "dawn", s.seed ?? idx + 1)
      ),
    [safeSlides]
  );

  const goTo = React.useCallback(
    (nextRaw: number, origin?: { x: number; y: number }) => {
      if (total <= 1) return;
      const target = wrap(nextRaw, total);
      if (target === activeIndex) return;

      const box = rootRef.current?.getBoundingClientRect();
      const w = box?.width || 1280;
      const h = box?.height || 720;
      const ox = origin ? origin.x : w * 0.5;
      const oy = origin ? origin.y : h * 0.5;
      const maxR = coverRadius(ox, oy, w, h);

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }

      onChange?.(target);

      if (reducedMotion || duration <= 0) {
        setPrevIndex(null);
        setActiveIndex(target);
        setIsOpening(false);
        setProgress(0);
        return;
      }

      setPrevIndex(activeIndex);
      setActiveIndex(target);
      setIrisOrigin({ x: ox, y: oy });
      setMaxRadius(maxR);
      setIrisRadius(0);
      setIsOpening(true);
      setProgress(0);

      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = now - start;
        const t = Math.min(1, elapsed / duration);
        // Smooth optical ease-out cubic/quartic
        const eased = 1 - Math.pow(1 - t, 3.2);
        setIrisRadius(eased * maxR);

        if (t < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          setIsOpening(false);
          setPrevIndex(null);
          rafRef.current = null;
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    },
    [total, activeIndex, duration, reducedMotion, onChange]
  );

  React.useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Autoplay hairline timer
  React.useEffect(() => {
    if (!autoplay || autoplay <= 0 || total <= 1 || isOpening) {
      setProgress(0);
      return;
    }

    let animId = 0;
    const start = performance.now();

    const step = (now: number) => {
      if (document.hidden) {
        animId = requestAnimationFrame(step);
        return;
      }
      const ratio = Math.min(1, (now - start) / autoplay);
      setProgress(ratio);
      if (ratio >= 1) {
        goTo(activeIndex + 1);
      } else {
        animId = requestAnimationFrame(step);
      }
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [autoplay, total, activeIndex, isOpening, goTo]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (plainCursor || e.pointerType !== "mouse") return;
    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const targetEl = e.target as HTMLElement | null;
    const overButton = Boolean(targetEl?.closest("button, a"));
    setCursor({
      visible: true,
      x,
      y,
      side: sideOf(x, rect.width),
      overButton,
    });
  };

  const handlePointerLeave = () => {
    setCursor((prev) => ({ ...prev, visible: false }));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    const targetEl = e.target as HTMLElement | null;
    if (targetEl?.closest("button, a")) return;

    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect) return;

    const dx = start ? e.clientX - start.x : 0;
    const dy = start ? e.clientY - start.y : 0;

    // Horizontal swipe takes precedence over click
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      const dir = dx < 0 ? 1 : -1;
      goTo(activeIndex + dir, {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
      return;
    }

    // Ignore vertical scroll gestures
    if (Math.abs(dy) > 24) return;

    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    const dir = sideOf(localX, rect.width);
    goTo(activeIndex + dir, { x: localX, y: localY });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(activeIndex - 1);
    }
  };

  const currentSlide = safeSlides[activeIndex];
  const previousSlide = prevIndex !== null ? safeSlides[prevIndex] : null;
  const irisScale =
    isOpening && maxRadius > 0 ? 1 + (1 - Math.min(1, irisRadius / maxRadius)) * 0.045 : 1;
  const ringOpacity =
    isOpening && maxRadius > 0
      ? Math.max(0, 1 - Math.pow(irisRadius / maxRadius, 2.2)) * 0.9
      : 0;

  return (
    <>
      <style>{AP_CSS}</style>
      <div
        ref={rootRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className={`ap-root ${!plainCursor ? "ap-root--lens" : ""} ${className}`}
        style={{
          height: typeof height === "number" ? `${height}px` : height,
          color: ink,
          ...style,
        }}
      >
        {/* Base / Outgoing slide while iris opens */}
        {previousSlide !== null && prevIndex !== null && (
          <div className="ap-layer" aria-hidden="true">
            <img
              src={resolvedImages[prevIndex]}
              alt=""
              className="ap-img"
              referrerPolicy="no-referrer"
              draggable={false}
            />
            <div className="ap-shade" />
          </div>
        )}

        {/* Active / Incoming slide clipped by circular iris during transition */}
        <div
          className="ap-layer"
          style={
            isOpening
              ? {
                  clipPath: `circle(${irisRadius}px at ${irisOrigin.x}px ${irisOrigin.y}px)`,
                  WebkitClipPath: `circle(${irisRadius}px at ${irisOrigin.x}px ${irisOrigin.y}px)`,
                }
              : undefined
          }
        >
          <img
            src={resolvedImages[activeIndex]}
            alt={currentSlide.alt || currentSlide.title || "Ten World Initiative visual"}
            className="ap-img"
            style={{
              transform: `scale(${irisScale})`,
            }}
            referrerPolicy="no-referrer"
            draggable={false}
          />
          <div className="ap-shade" />
        </div>

        {/* Hairline ring riding the expanding edge of the iris */}
        {isOpening && (
          <div
            aria-hidden="true"
            className="ap-ring"
            style={{
              left: `${irisOrigin.x}px`,
              top: `${irisOrigin.y}px`,
              width: `${irisRadius * 2}px`,
              height: `${irisRadius * 2}px`,
              border: `1px solid ${accent}`,
              opacity: ringOpacity,
            }}
          />
        )}

        {/* Foreground Chrome: Mask-Rising Editorial Copy & Hairline Timer Controls */}
        <div className={`ap-chrome${align === "center" ? " ap-chrome--center" : ""}`}>
          <div className="ap-meta-row">
            <div className="ap-copy">
              {eyebrow && (
                <div className="ap-eyebrow" style={{ color: accent }}>
                  {eyebrow}
                </div>
              )}

              {currentSlide.title && (
                <div className="ap-title-mask">
                  <h2 key={`title-${activeIndex}`} className="ap-title ap-rise">
                    {currentSlide.title}
                  </h2>
                </div>
              )}

              {currentSlide.caption && (
                <div className="ap-caption-mask">
                  <p key={`cap-${activeIndex}`} className="ap-caption ap-rise-delay">
                    {currentSlide.caption}
                  </p>
                </div>
              )}
            </div>

            <div className="ap-controls">
              <div className="ap-counter-row">
                <span aria-live="polite">
                  {pad2(activeIndex + 1)} / {pad2(total)}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous slide"
                    onClick={(e) => {
                      e.stopPropagation();
                      goTo(activeIndex - 1);
                    }}
                    className="ap-nav-btn"
                  >
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M10 3.5L5.5 8L10 12.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    aria-label="Next slide"
                    onClick={(e) => {
                      e.stopPropagation();
                      goTo(activeIndex + 1);
                    }}
                    className="ap-nav-btn"
                  >
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M6 3.5L10.5 8L6 12.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Slide indicator bars */}
              <div className="ap-dots" role="tablist" aria-label="Select slide">
                {safeSlides.map((s, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={s.title ?? idx}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Slide ${idx + 1}${s.title ? `: ${s.title}` : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        goTo(idx);
                      }}
                      className="ap-dot"
                    >
                      <span
                        className="ap-dot-bar"
                        style={{
                          width: isActive ? "26px" : "10px",
                          backgroundColor: isActive ? accent : ink,
                          opacity: isActive ? 1 : 0.35,
                        }}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Hairline progress toward next slide */}
              {autoplay > 0 && (
                <div className="ap-progress-track" aria-hidden="true">
                  <div
                    className="ap-progress-fill"
                    style={{
                      backgroundColor: accent,
                      transform: `scaleX(${progress})`,
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {action && (
            <div className="ap-action" style={{ pointerEvents: "auto" }}>
              {action}
            </div>
          )}
        </div>

        {/* Custom Next / Prev Cursor Lens */}
        {!plainCursor && !reducedMotion && (
          <div
            aria-hidden="true"
            className="ap-lens"
            style={{
              border: `1px solid ${cursor.side === 1 ? accent : ink}`,
              color: ink,
              opacity: cursor.visible && !cursor.overButton ? 1 : 0,
              transform: `translate3d(${cursor.x - 34}px, ${cursor.y - 34}px, 0) scale(${
                cursor.visible && !cursor.overButton ? 1 : 0.72
              })`,
            }}
          >
            {cursor.side === 1 ? "Next" : "Prev"}
          </div>
        )}
      </div>
    </>
  );
}
