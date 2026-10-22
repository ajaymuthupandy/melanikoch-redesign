"use client";

import { useEffect, useRef } from "react";

// Publishes the footer's height as --footer-h so the last section can share one screen with it.
export default function FooterHeight() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const footer = ref.current?.closest("footer");
    if (!footer) return;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => root.style.setProperty("--footer-h", `${footer.offsetHeight}px`));
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return <span ref={ref} hidden />;
}
