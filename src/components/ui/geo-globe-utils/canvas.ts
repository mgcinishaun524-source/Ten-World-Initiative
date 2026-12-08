import * as React from "react";

export interface CanvasSurface {
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
  width: number;
  height: number;
  dpr: number;
}

export function useCanvas(
  ref: React.RefObject<HTMLCanvasElement | null>,
  onResize?: () => void,
  options?: { maxDpr?: number },
): React.RefObject<CanvasSurface | null> {
  const surfaceRef = React.useRef<CanvasSurface | null>(null);
  const onResizeRef = React.useRef(onResize);
  onResizeRef.current = onResize;
  const maxDpr = options?.maxDpr ?? 2;

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const sync = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(0, Math.round(rect.width));
      const height = Math.max(0, Math.round(rect.height));
      const dpr = Math.min(maxDpr, Math.max(1, window.devicePixelRatio || 1));
      const pxW = Math.max(1, Math.round(width * dpr));
      const pxH = Math.max(1, Math.round(height * dpr));

      if (canvas.width !== pxW || canvas.height !== pxH) {
        canvas.width = pxW;
        canvas.height = pxH;
      }
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      surfaceRef.current = { canvas, context, width, height, dpr };
      onResizeRef.current?.();
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(canvas);

    return () => {
      observer.disconnect();
    };
  }, [ref, maxDpr]);

  return surfaceRef;
}
