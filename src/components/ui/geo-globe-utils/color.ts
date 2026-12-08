import * as React from "react";
import { clamp, type RGB } from "./math";

let sampleCtx: CanvasRenderingContext2D | null = null;

function resolveCssColor(value: string, fallback: RGB): RGB {
  const trimmed = value.trim();
  if (!trimmed) return fallback;

  if (trimmed.startsWith("#")) {
    const hex = trimmed.slice(1);
    if (hex.length === 3 || hex.length === 4) {
      return [
        parseInt(hex[0] + hex[0], 16),
        parseInt(hex[1] + hex[1], 16),
        parseInt(hex[2] + hex[2], 16),
      ];
    }
    if (hex.length === 6 || hex.length === 8) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
      ];
    }
  }

  if (typeof document === "undefined") return fallback;

  try {
    if (!sampleCtx) {
      const canvas = document.createElement("canvas");
      canvas.width = 1;
      canvas.height = 1;
      sampleCtx = canvas.getContext("2d", { willReadFrequently: true });
    }
    if (!sampleCtx) return fallback;
    sampleCtx.clearRect(0, 0, 1, 1);
    sampleCtx.fillStyle = "rgb(0,0,0)";
    sampleCtx.fillStyle = trimmed;
    sampleCtx.fillRect(0, 0, 1, 1);
    const data = sampleCtx.getImageData(0, 0, 1, 1).data;
    return [clamp(data[0], 0, 255), clamp(data[1], 0, 255), clamp(data[2], 0, 255)];
  } catch {
    return fallback;
  }
}

export function usePalette(
  ref: React.RefObject<HTMLElement | null>,
  tokens: readonly string[],
  onChange?: () => void,
): React.RefObject<Record<string, RGB> | null> {
  const paletteRef = React.useRef<Record<string, RGB> | null>(null);
  const onChangeRef = React.useRef(onChange);
  onChangeRef.current = onChange;

  const tokensKey = tokens.join(",");

  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const read = () => {
      const style = window.getComputedStyle(el);
      const next: Record<string, RGB> = {};
      for (const token of tokens) {
        const raw = style.getPropertyValue(token);
        next[token] = resolveCssColor(raw, [24, 59, 99]);
      }
      paletteRef.current = next;
      onChangeRef.current?.();
    };

    read();

    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style", "data-theme"],
    });

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", read);

    return () => {
      mo.disconnect();
      mq.removeEventListener("change", read);
    };
  }, [ref, tokensKey]);

  return paletteRef;
}
