"use client";

import { useId, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { room } from "../../../config/scene";
import { SceneButton } from "../scene/scene-control";

const [, , width, height] = room.fixtures.board;
const drawingArea = { x: 15, y: 15, width: width - 30, height: height - 68 };

function pointOnBoard(board: SVGGElement | null, event: PointerEvent<HTMLDivElement>) {
  const matrix = board?.getScreenCTM();
  if (!matrix) return null;

  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
  return {
    x: Math.round(Math.max(drawingArea.x, Math.min(drawingArea.x + drawingArea.width, point.x))),
    y: Math.round(Math.max(drawingArea.y, Math.min(drawingArea.y + drawingArea.height, point.y))),
  };
}

export function BoardInk() {
  const clipId = useId();
  const [drawing, setDrawing] = useState(false);
  const [strokes, setStrokes] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const board = useRef<SVGGElement>(null);
  const draft = useRef<SVGPathElement>(null);
  const active = useRef<{ pointer: number; path: string; x: number; y: number } | null>(null);
  const lastToolTouch = useRef<{ target: HTMLButtonElement; at: number } | null>(null);

  function startStroke(event: PointerEvent<HTMLDivElement>) {
    if (active.current || event.button !== 0) return;
    const point = pointOnBoard(board.current, event);
    if (!point) return;

    const path = `M${point.x} ${point.y}h.1`;
    active.current = { pointer: event.pointerId, path, ...point };
    draft.current?.setAttribute("d", path);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function extendStroke(event: PointerEvent<HTMLDivElement>) {
    const stroke = active.current;
    if (!stroke || stroke.pointer !== event.pointerId) return;
    const point = pointOnBoard(board.current, event);
    if (!point || (point.x === stroke.x && point.y === stroke.y)) return;

    stroke.path += `L${point.x} ${point.y}`;
    stroke.x = point.x;
    stroke.y = point.y;
    draft.current?.setAttribute("d", stroke.path);
  }

  function finishStroke(event: PointerEvent<HTMLDivElement>) {
    const stroke = active.current;
    if (!stroke || stroke.pointer !== event.pointerId) return;
    active.current = null;
    draft.current?.removeAttribute("d");
    setStrokes((previous) => [...previous.slice(-79), stroke.path]);
  }

  function cancelStroke(event: PointerEvent<HTMLDivElement>) {
    if (active.current?.pointer !== event.pointerId) return;
    active.current = null;
    draft.current?.removeAttribute("d");
  }

  function toolActivation(action: () => void) {
    return {
      onPointerUp(event: PointerEvent<HTMLButtonElement>) {
        if (event.pointerType !== "touch" || !event.currentTarget.contains(document.elementFromPoint(event.clientX, event.clientY))) return;

        lastToolTouch.current = { target: event.currentTarget, at: event.timeStamp };
        action();
      },
      onClick(event: MouseEvent<HTMLButtonElement>) {
        const touch = lastToolTouch.current;
        const fromTouch = "pointerType" in event.nativeEvent
          ? event.nativeEvent.pointerType === "touch"
          : touch?.target === event.currentTarget && event.timeStamp - touch.at < 750;
        if (event.detail === 0 || !fromTouch) action();
      },
    };
  }

  return (
    <g ref={board} data-board-drawing={drawing}>
      <defs><clipPath id={clipId}><rect {...drawingArea} /></clipPath></defs>
      <g clipPath={`url(#${clipId})`} fill="none" stroke="#934f42" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" pointerEvents="none">
        {strokes.map((stroke, index) => <path key={index} data-board-stroke="" d={stroke} />)}
        <path ref={draft} />
      </g>
      {drawing ? (
        <foreignObject {...drawingArea}>
          <div className="board-drawing-surface" onPointerDown={startStroke} onPointerMove={extendStroke} onPointerUp={finishStroke} onLostPointerCapture={cancelStroke} />
        </foreignObject>
      ) : (
        <SceneButton label="Scribble on the whiteboard" onPress={() => setDrawing(true)}>
          <rect {...drawingArea} className="scene-hit" rx="4" />
        </SceneButton>
      )}
      {drawing ? (
        <foreignObject x="19" y="192" width="304" height="31">
          <input className="board-note-input" aria-label="Whiteboard note" value={note} placeholder="Write a note…" maxLength={44} onChange={(event) => setNote(event.target.value)} />
        </foreignObject>
      ) : (
        <svg x="19" y="192" width="304" height="31" overflow="hidden">
          <text x="5" y="21" className="board-note-text">{note}</text>
        </svg>
      )}
      <foreignObject x="333" y="191" width="196" height="33">
        <div className="board-tools">
          <button type="button" aria-label={drawing ? "Finish drawing" : "Enable the whiteboard pen"} aria-pressed={drawing} {...toolActivation(() => setDrawing((previous) => !previous))}>
            {drawing ? "Done" : "Draw"}
          </button>
          <button type="button" aria-label="Clear whiteboard marks" {...toolActivation(() => { setStrokes([]); setNote(""); })}>Clear</button>
        </div>
      </foreignObject>
    </g>
  );
}
