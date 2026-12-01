"use client";

import { useLayoutEffect, type ReactNode } from "react";
import { useWorkshop } from "./workshop-context";

export function SceneViewport({ children }: { children: ReactNode }) {
  const { viewportRef } = useWorkshop();

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    let wasScrollable = false;
    const centerOnOverflow = () => {
      const overflow = viewport.scrollWidth - viewport.clientWidth;
      if (overflow > 0 && !wasScrollable) viewport.scrollLeft = overflow / 2;
      wasScrollable = overflow > 0;
    };

    centerOnOverflow();
    const observer = new ResizeObserver(centerOnOverflow);
    observer.observe(viewport);

    function syncVisibility() {
      viewport?.toggleAttribute("data-paused", document.hidden);
    }

    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, [viewportRef]);

  return (
    <div className="scene-viewport" role="region" aria-label="Workshop illustration" tabIndex={0} ref={viewportRef}>
      {children}
    </div>
  );
}
