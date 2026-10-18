"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

// Animates the leading number in strings like "2000+", "4.9/5", "20+".
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const m = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = m ? parseFloat(m[1]) : 0;
  const decimals = m?.[1].includes(".") ? 1 : 0;
  // Server HTML carries the real value; the count-up only plays once visible.
  const [n, setN] = useState(target);

  useEffect(() => {
    if (!m || !inView) return;
    if (reduce) return;
    const c = animate(0, target, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: setN });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `m` derives from `value`
  }, [inView, reduce, value]);

  if (!m) return <span>{value}</span>;
  return (
    <span ref={ref}>
      {n.toFixed(decimals)}
      {m[2]}
    </span>
  );
}
