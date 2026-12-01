"use client";

import { useEffectEvent, useLayoutEffect, type ReactNode } from "react";
import { room } from "../../../config/scene";
import { useWorkshop } from "./workshop-context";

export function SceneViewport({ children }: { children: ReactNode }) {
  const { viewportRef, chair } = useWorkshop();
  const updateChairLayout = useEffectEvent((spread: number) => chair.setRoomSpread(spread));

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const art = viewport?.querySelector<SVGSVGElement>(".scene-art");
    if (!viewport || !art) return;

    let wasScrollable = false;
    const sizeRoom = () => {
      const overflow = viewport.scrollWidth - viewport.clientWidth;
      if (overflow > 0 && !wasScrollable) viewport.scrollLeft = overflow / 2;
      wasScrollable = overflow > 0;

      const { width, height } = art.getBoundingClientRect();
      if (!height) return;

      // The height-fitted SVG centers its viewBox and leaves equal wall space on either side.
      const sideSpace = overflow > 0 ? 0 : Math.max(0, (width / height * room.height - room.width) / 2);
      const spread = Math.round(sideSpace * .45);
      viewport.style.setProperty("--station-spread", `${spread}px`);
      updateChairLayout(spread);
    };

    sizeRoom();
    const observer = new ResizeObserver(sizeRoom);
    observer.observe(viewport);
    observer.observe(art);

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
