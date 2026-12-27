import { useEffect, useRef, useState } from "react";

/**
 * Tracks an element's content width so SVG charts can be drawn in real pixels.
 * Scaling a fixed viewBox instead would also scale strokes and text, which is
 * what makes responsive charts look bloated on desktop and spindly on phones.
 */
export function useElementWidth<T extends HTMLElement>(fallback = 640) {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(fallback);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    setWidth(node.clientWidth);
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.round(entry.contentRect.width));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, width] as const;
}
