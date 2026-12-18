"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type MetricCounterProps = {
  value: number;
  suffix?: string;
  decimals?: number;
  className?: string;
};

export function MetricCounter({ value, suffix = "", decimals = 0, className }: MetricCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(reduceMotion ? value : 0);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    const controls = animate(0, value, {
      duration: 1.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setCurrent(latest),
    });

    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  const rounded = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toLocaleString("en-US");

  return (
    <span ref={ref} className={className}>
      {rounded}
      {suffix}
    </span>
  );
}
