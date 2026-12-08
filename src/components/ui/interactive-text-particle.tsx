"use client";

import React, { useEffect, useRef, useState } from "react";

interface Pointer {
  x?: number;
  y?: number;
}

interface Particle {
  ox: number;
  oy: number;
  cx: number;
  cy: number;
  or: number;
  cr: number;
  pv: number;
  ov: number;
  f: number;
  rgb: number[];
  draw: () => void;
  move: (interactionRadius: number, hasPointer: boolean) => boolean;
}

interface TextBox {
  str: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ParticleTextEffectProps {
  text?: string;
  colors?: string[];
  className?: string;
  animationForce?: number;
  particleDensity?: number;
  align?: "left" | "center";
  fontFamily?: string;
  fontWeight?: number | string;
  maxFontSize?: number;
  minFontSize?: number;
  dotSize?: [number, number];
}

const ParticleTextEffect: React.FC<ParticleTextEffectProps> = ({
  text = "HOVER!",
  colors = [
    "183b63",
    "1f4b7a",
    "102b49",
    "2c639c",
    "c9a34a",
  ],
  className = "",
  animationForce = 80,
  particleDensity = 3,
  align = "center",
  fontFamily = '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
  fontWeight = 600,
  maxFontSize = 76,
  minFontSize = 20,
  dotSize,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const animationIdRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const pointerRef = useRef<Pointer>({});
  const hasPointerRef = useRef<boolean>(false);
  const interactionRadiusRef = useRef<number>(85);
  const reducedRef = useRef<boolean>(false);

  const [canvasSize, setCanvasSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  const textBoxRef = useRef<TextBox>({ str: text, x: 0, y: 0, w: 0, h: 0 });

  const rand = (max = 1, min = 0, dec = 2): number => {
    return +(min + Math.random() * (max - min)).toFixed(dec);
  };

  const stopAnimation = () => {
    if (animationIdRef.current !== null) {
      cancelAnimationFrame(animationIdRef.current);
      animationIdRef.current = null;
    }
  };

  const startAnimation = () => {
    if (animationIdRef.current !== null || reducedRef.current) return;

    const animate = () => {
      const ctx = ctxRef.current;
      const canvas = canvasRef.current;
      if (!ctx || !canvas) {
        animationIdRef.current = null;
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let anyMoved = false;
      const list = particlesRef.current;
      for (let i = 0; i < list.length; i++) {
        if (list[i].move(interactionRadiusRef.current, hasPointerRef.current)) {
          anyMoved = true;
        }
      }

      if (anyMoved || hasPointerRef.current) {
        animationIdRef.current = requestAnimationFrame(animate);
      } else {
        animationIdRef.current = null;
      }
    };

    animationIdRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      reducedRef.current = mq.matches;
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const measure = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(0, Math.round(rect.width));
      const h = Math.max(0, Math.round(rect.height));
      setCanvasSize((prev) => (prev.width === w && prev.height === h ? prev : { width: w, height: h }));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctxRef.current = ctx;

    return () => {
      stopAnimation();
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    if (!canvas || !ctx || canvasSize.width < 2 || canvasSize.height < 2) return;

    let cancelled = false;

    const build = () => {
      if (cancelled) return;
      canvas.width = canvasSize.width;
      canvas.height = canvasSize.height;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const str = text.trim();
      if (!str) {
        particlesRef.current = [];
        return;
      }

      const padX = align === "left" ? 2 : 12;
      const availW = Math.max(40, canvas.width - padX * 2);
      const availH = Math.max(24, canvas.height - 16);

      let fontSize = Math.min(maxFontSize, Math.floor(availH * 0.72));
      ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
      while (ctx.measureText(str).width > availW && fontSize > minFontSize) {
        fontSize -= 1;
        ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
      }

      const measuredW = Math.ceil(ctx.measureText(str).width);
      const textH = Math.ceil(fontSize * 1.25);
      const drawX = align === "left" ? padX : canvas.width * 0.5;
      const drawY = canvas.height * 0.5;

      const boxX = Math.max(0, Math.floor(align === "left" ? drawX - 2 : drawX - measuredW * 0.5 - 2));
      const boxY = Math.max(0, Math.floor(drawY - textH * 0.5));
      const boxW = Math.min(canvas.width - boxX, measuredW + 6);
      const boxH = Math.min(canvas.height - boxY, textH + 4);

      if (boxW <= 0 || boxH <= 0) return;

      textBoxRef.current = { str, x: boxX, y: boxY, w: boxW, h: boxH };
      interactionRadiusRef.current = Math.max(48, Math.min(110, fontSize * 1.35));

      ctx.textAlign = align === "left" ? "left" : "center";
      ctx.textBaseline = "middle";

      const safeColors = colors.length > 0 ? colors : ["183b63"];
      const gradient = ctx.createLinearGradient(boxX, boxY, boxX + boxW, boxY + boxH);
      const denom = Math.max(1, safeColors.length - 1);
      safeColors.forEach((c, i) => {
        const clean = c.startsWith("#") ? c : `#${c}`;
        gradient.addColorStop(safeColors.length === 1 ? 0 : i / denom, clean);
      });
      ctx.fillStyle = gradient;
      ctx.fillText(str, drawX, drawY);

      const imageData = ctx.getImageData(boxX, boxY, boxW, boxH).data;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const step = Math.max(1, Math.round(particleDensity));
      const minR = dotSize?.[0] ?? Math.max(0.85, Math.min(1.25, fontSize / 46));
      const maxR = dotSize?.[1] ?? Math.max(1.4, Math.min(2.35, fontSize / 28));

      const nextParticles: Particle[] = [];

      const createParticle = (x: number, y: number, rgb: number[]): Particle => {
        const ox = x;
        const oy = y;
        let cx = reducedRef.current ? x : x + rand(6, -6, 1);
        let cy = reducedRef.current ? y : y + rand(12, 2, 1);
        const or = rand(maxR, minR, 2);
        const cr = or;
        const f = rand(animationForce + 15, Math.max(10, animationForce - 15), 1);
        const tintedRgb = rgb.map((v) => Math.max(0, Math.min(255, Math.round(v + rand(8, -8, 0)))));

        const draw = () => {
          const context = ctxRef.current;
          if (!context) return;
          context.fillStyle = `rgb(${tintedRgb[0]},${tintedRgb[1]},${tintedRgb[2]})`;
          context.beginPath();
          context.arc(cx, cy, cr, 0, Math.PI * 2);
          context.fill();
        };

        const move = (interactionRadius: number, hasPointer: boolean) => {
          let moved = false;

          if (hasPointer && pointerRef.current.x !== undefined && pointerRef.current.y !== undefined) {
            const dx = cx - pointerRef.current.x;
            const dy = cy - pointerRef.current.y;
            const dist = Math.hypot(dx, dy);
            if (dist < interactionRadius && dist > 0.01) {
              const force = Math.min(f, ((interactionRadius - dist) / dist) * 2.2);
              cx += (dx / dist) * force;
              cy += (dy / dist) * force;
              moved = true;
            }
          }

          const odx = ox - cx;
          const ody = oy - cy;
          const od = Math.hypot(odx, ody);

          if (od > 0.35) {
            const restore = Math.min(od * 0.14, 4);
            cx += (odx / od) * restore;
            cy += (ody / od) * restore;
            moved = true;
          } else if (od > 0) {
            cx = ox;
            cy = oy;
          }

          draw();
          return moved;
        };

        return {
          ox,
          oy,
          cx,
          cy,
          or,
          cr,
          pv: 0,
          ov: 0,
          f,
          rgb: tintedRgb,
          draw,
          move,
        };
      };

      for (let py = 0; py < boxH; py += step) {
        for (let px = 0; px < boxW; px += step) {
          const idx = (py * boxW + px) * 4;
          const alpha = imageData[idx + 3];
          if (alpha > 85) {
            const p = createParticle(boxX + px, boxY + py, [
              imageData[idx],
              imageData[idx + 1],
              imageData[idx + 2],
            ]);
            nextParticles.push(p);
            p.draw();
          }
        }
      }

      particlesRef.current = nextParticles;
      stopAnimation();
      if (!reducedRef.current && nextParticles.length > 0) {
        startAnimation();
      }
    };

    build();
    if (document.fonts?.ready) {
      document.fonts.ready.then(build);
    }

    return () => {
      cancelled = true;
    };
  }, [
    text,
    colors,
    animationForce,
    particleDensity,
    canvasSize,
    align,
    fontFamily,
    fontWeight,
    maxFontSize,
    minFontSize,
    dotSize,
  ]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    pointerRef.current.x = (e.clientX - rect.left) * scaleX;
    pointerRef.current.y = (e.clientY - rect.top) * scaleY;
    hasPointerRef.current = true;
    startAnimation();
  };

  const handlePointerLeave = () => {
    hasPointerRef.current = false;
    pointerRef.current.x = undefined;
    pointerRef.current.y = undefined;
    startAnimation();
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLCanvasElement>) => {
    handlePointerMove(e);
  };

  return (
    <canvas
      ref={canvasRef}
      aria-label={text}
      className={`block w-full h-full touch-none ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerEnter={handlePointerEnter}
    />
  );
};

export { ParticleTextEffect };
export default ParticleTextEffect;
