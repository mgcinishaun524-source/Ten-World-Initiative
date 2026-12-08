import * as React from "react";

export interface Spring {
  position: number;
  velocity: number;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(() => prefersReducedMotion());

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return reduced;
}

export function useLazyRef<T>(init: () => T): React.RefObject<T> {
  const ref = React.useRef<T | null>(null);
  if (ref.current === null) {
    ref.current = init();
  }
  return ref as React.RefObject<T>;
}

export function useInView(
  ref: React.RefObject<Element | null>,
  rootMargin = "0px",
): boolean {
  const [inView, setInView] = React.useState(true);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
}

export function useInterval(
  callback: () => void,
  delayMs: number,
  active = true,
): void {
  const cbRef = React.useRef(callback);
  cbRef.current = callback;

  React.useEffect(() => {
    if (!active || delayMs <= 0) return;
    const id = window.setInterval(() => cbRef.current(), delayMs);
    return () => window.clearInterval(id);
  }, [delayMs, active]);
}

export function springStep(
  spring: Spring,
  target: number,
  dt: number,
  stiffness: number,
  dampingRatio: number,
): void {
  const h = Math.min(0.04, Math.max(0.001, dt));
  const damping = 2 * dampingRatio * Math.sqrt(stiffness);
  const displacement = spring.position - target;
  const accel = -stiffness * displacement - damping * spring.velocity;
  spring.velocity += accel * h;
  spring.position += spring.velocity * h;
}

export function useAnimationLoop(
  ref: React.RefObject<Element | null>,
  step: (time: number, delta: number) => boolean,
): { kick: () => void } {
  const stepRef = React.useRef(step);
  stepRef.current = step;
  const kickRef = React.useRef<() => void>(() => {});

  React.useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let visible = true;
    let active = true;

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      const keepGoing = stepRef.current(now, dt);
      active = keepGoing;
      if (keepGoing && visible) {
        raf = requestAnimationFrame(frame);
      }
    };

    const kick = () => {
      active = true;
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    kickRef.current = kick;

    const el = ref.current;
    let io: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          if (visible && active && !raf) {
            last = performance.now();
            raf = requestAnimationFrame(frame);
          }
        },
        { rootMargin: "120px" },
      );
      io.observe(el);
    }

    kick();

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      kickRef.current = () => {};
    };
  }, [ref]);

  const kick = React.useCallback(() => {
    kickRef.current();
  }, []);

  return React.useMemo(() => ({ kick }), [kick]);
}
