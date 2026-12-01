"use client";

import { stickyNotes } from "../../../config/notes";
import { SceneButton } from "../scene/scene-control";
import { useWorkshop } from "../scene/workshop-context";

export function StickyNotes() {
  const { notes, setOverlay } = useWorkshop();

  return (
    <g data-layer="sticky-notes">
      {stickyNotes.map(({ x, y, angle, color }, index) => (
        <g key={color} transform={`translate(${x} ${y}) rotate(${angle})`}>
          <SceneButton label={notes.sticky[index]?.trim() ? `Edit sticky note ${index + 1}` : `Write on blank sticky note ${index + 1}`} onPress={() => setOverlay({ kind: "notes", selection: index })}>
            <path d="M2 4h99v49l-11 9H2z" fill="#5e5345" opacity=".15" />
            <path d="M0 0h99v49l-11 9H0z" fill={color} />
            <path d="M88 58v-9h11" fill="#7a654c" opacity=".16" />
            <path d="M2 8h95" stroke="#fff9df" strokeOpacity=".39" strokeWidth="5" />
            <foreignObject x="6" y="16" width="91" height="39" pointerEvents="none">
              <div className="note-text">{notes.sticky[index] || <span className="blank-note">Write here…</span>}</div>
            </foreignObject>
            <rect className="scene-hit" width="99" height="57" rx="3" />
          </SceneButton>
        </g>
      ))}
    </g>
  );
}
