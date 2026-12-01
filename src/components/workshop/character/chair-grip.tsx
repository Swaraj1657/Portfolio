"use client";

import { useRef, type PointerEvent } from "react";
import { useWorkshop } from "../scene/workshop-context";

export function ChairGrip({ onTurn }: { onTurn: () => void }) {
  const { chair, stopCoffee, clearGesture } = useWorkshop();
  const gesture = useRef<{ pointer: number; screenX: number; sceneX: number; anchor: number | null } | null>(null);
  const suppressClick = useRef(false);

  function sceneX(event: PointerEvent<HTMLButtonElement>) {
    const svg = event.currentTarget.closest<SVGSVGElement>("svg.scene-art");
    const matrix = svg?.getScreenCTM();
    return matrix ? new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse()).x : null;
  }

  function pointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    const x = sceneX(event);
    if (x === null) return;
    suppressClick.current = false;
    gesture.current = { pointer: event.pointerId, screenX: event.clientX, sceneX: x, anchor: null };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function pointerMove(event: PointerEvent<HTMLButtonElement>) {
    const drag = gesture.current;
    if (!drag || drag.pointer !== event.pointerId) return;
    if (drag.anchor === null && Math.abs(event.clientX - drag.screenX) < 6) return;

    const x = sceneX(event);
    if (x === null) return;
    if (drag.anchor === null) {
      stopCoffee();
      clearGesture();
      drag.anchor = chair.beginDrag();
    }
    suppressClick.current = true;
    chair.dragTo(drag.anchor + x - drag.sceneX);
  }

  function pointerEnd(event: PointerEvent<HTMLButtonElement>) {
    const drag = gesture.current;
    if (!drag || drag.pointer !== event.pointerId) return;
    gesture.current = null;
    if (drag.anchor !== null) chair.settleDrag();
  }

  return (
    <foreignObject x="-90" y="25" width="180" height="121">
      <button
        className="chair-grip"
        type="button"
        title="Drag the chair or click to swivel"
        aria-label="Drag or swivel the chair"
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerEnd}
        onLostPointerCapture={pointerEnd}
        onClick={(event) => { if (event.detail === 0 || !suppressClick.current) onTurn(); }}
      />
    </foreignObject>
  );
}
