"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { stickyNotes } from "../../../config/notes";
import type { StationId } from "../../../config/stations";
import { useChairMotion } from "./chair-motion";

const noteDefaults = stickyNotes.map((note) => note.lines.join("\n"));
const storageKey = "workshop.notes.v1";

type Overlay = { kind: "computer" } | { kind: "notes"; selection: number | null };
type NoteState = { notebook: string; sticky: string[] };

function useWorkshopState() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const chair = useChairMotion(viewportRef);
  const [overlay, setOverlay] = useState<Overlay | null>(null);
  const [notes, setNotes] = useState<NoteState>({ notebook: "", sticky: noteDefaults });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<NoteState>;
        setNotes({
          notebook: typeof parsed.notebook === "string" ? parsed.notebook.slice(0, 2400) : "",
          sticky: noteDefaults.map((fallback, index) => typeof parsed.sticky?.[index] === "string"
            ? parsed.sticky[index].slice(0, 120)
            : fallback),
        });
      }
    } catch {
      // The board remains editable when local storage is unavailable.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { window.localStorage.setItem(storageKey, JSON.stringify(notes)); } catch { /* keep notes in memory */ }
  }, [notes, ready]);

  function requestStation(station: StationId, computer = false) {
    chair.travel(station, computer ? () => setOverlay({ kind: "computer" }) : undefined);
  }

  function saveNote(selection: number | null, value: string) {
    setNotes((previous) => selection === null
      ? { ...previous, notebook: value.slice(0, 2400) }
      : { ...previous, sticky: previous.sticky.map((note, index) => index === selection ? value.slice(0, 120) : note) });
  }

  return { chair, viewportRef, overlay, setOverlay, notes, saveNote, requestStation };
}

const WorkshopContext = createContext<ReturnType<typeof useWorkshopState> | null>(null);

export function WorkshopProvider({ children }: { children: ReactNode }) {
  return <WorkshopContext.Provider value={useWorkshopState()}>{children}</WorkshopContext.Provider>;
}

export function useWorkshop() {
  const context = useContext(WorkshopContext);
  if (!context) throw new Error("Workshop controls require WorkshopProvider");
  return context;
}
