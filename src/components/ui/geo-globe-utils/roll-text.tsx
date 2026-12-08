import * as React from "react";
import { cn } from "../../../lib/utils";

export function RollText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const prevRef = React.useRef(text);

  React.useEffect(() => {
    if (prevRef.current === text) return;
    prevRef.current = text;
    const el = ref.current;
    if (
      !el ||
      typeof el.animate !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const anim = el.animate(
      [
        { opacity: 0.35, transform: "translateY(3px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 180, easing: "cubic-bezier(.2,.8,.2,1)" },
    );
    return () => anim.cancel();
  }, [text]);

  return (
    <span ref={ref} className={cn("inline-block tabular-nums", className)}>
      {text}
    </span>
  );
}
