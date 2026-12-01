"use client";

import { useRef, type MouseEvent, type PointerEvent } from "react";

export function useTapActivation() {
  const lastTouch = useRef<{ target: HTMLButtonElement; at: number } | null>(null);

  return function activation(action: () => void) {
    return {
      onPointerUp(event: PointerEvent<HTMLButtonElement>) {
        if (event.pointerType !== "touch" || !event.currentTarget.contains(document.elementFromPoint(event.clientX, event.clientY))) return;
        lastTouch.current = { target: event.currentTarget, at: event.timeStamp };
        action();
      },
      onClick(event: MouseEvent<HTMLButtonElement>) {
        const touch = lastTouch.current;
        const pointerIsMouse = "pointerType" in event.nativeEvent && event.nativeEvent.pointerType === "mouse";
        const alreadyHandled = !pointerIsMouse && touch?.target === event.currentTarget && event.timeStamp - touch.at < 750;
        if (event.detail === 0 || !alreadyHandled) action();
      },
    };
  };
}
