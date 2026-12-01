"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { priorStickyDefaults, previousStickyDefaults, stickyNotes } from "../../../config/notes";
import type { AvatarGesture } from "../../../config/avatar";
import type { StationId } from "../../../config/stations";
import { useChairMotion } from "./chair-motion";

const noteDefaults = stickyNotes.map((note) => note.lines.join("\n"));
const storageKey = "workshop.notes.v2";
const coffeeJokes = [
  "I sip my coffee in chunks. SkyLock insists.",
  "Java runs on coffee. The JVM takes credit.",
  "I tried decaf. The logs called it a latency regression.",
  "This mug is the only dependency I refuse to mock.",
] as const;

type Overlay = { kind: "computer" } | { kind: "notes"; selection: number | null } | { kind: "contact" };
type StationAction = "computer" | "contact" | { section: string };
type NoteState = { notebook: string; sticky: string[] };

function useWorkshopState() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const chair = useChairMotion(viewportRef);
  const [overlay, setOverlay] = useState<Overlay | null>(null);
  const [notes, setNotes] = useState<NoteState>({ notebook: "", sticky: noteDefaults });
  const [ready, setReady] = useState(false);
  const [sipping, setSipping] = useState(false);
  const [coffeeJoke, setCoffeeJoke] = useState("");
  const [gesture, setGesture] = useState<AvatarGesture | null>(null);
  const [boardFocus, setBoardFocus] = useState<number | null>(null);
  const coffeeCount = useRef(0);
  const coffeeStop = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const jokeStop = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const gestureStop = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => {
    clearTimeout(coffeeStop.current);
    clearTimeout(jokeStop.current);
    clearTimeout(gestureStop.current);
  }, []);

  useEffect(() => {
    try {
      const current = window.localStorage.getItem(storageKey);
      const raw = current ?? window.localStorage.getItem("workshop.notes.v1");
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<NoteState>;
        setNotes({
          notebook: typeof parsed.notebook === "string" ? parsed.notebook.slice(0, 2400) : "",
          sticky: noteDefaults.map((fallback, index) => {
            const saved = parsed.sticky?.[index];
            const isPreviousDefault = saved === priorStickyDefaults[index] || saved === previousStickyDefaults[index];
            return typeof saved === "string" && !isPreviousDefault ? saved.slice(0, 120) : fallback;
          }),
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

  function stopCoffee() {
    clearTimeout(coffeeStop.current);
    clearTimeout(jokeStop.current);
    setSipping(false);
    setCoffeeJoke("");
  }

  function requestStation(station: StationId, action?: StationAction) {
    stopCoffee();
    clearGesture();
    chair.travel(station, action ? () => {
      if (typeof action === "string") {
        setOverlay({ kind: action });
        return;
      }
      const section = document.getElementById(action.section.slice(1));
      if (!section) return;
      if (location.hash !== action.section) history.pushState(null, "", action.section);
      section.setAttribute("tabindex", "-1");
      section.focus({ preventScroll: true });
      section.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    } : undefined);
  }

  function sipCoffee() {
    if (sipping || chair.destination === "coffee") return;
    stopCoffee();
    clearGesture();
    chair.travel("coffee", () => {
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const index = coffeeCount.current++ % coffeeJokes.length;
      setSipping(true);
      setCoffeeJoke(coffeeJokes[index]);
      coffeeStop.current = setTimeout(() => setSipping(false), reduced ? 850 : 2450);
      jokeStop.current = setTimeout(() => setCoffeeJoke(""), 4500);
    });
  }

  function clearGesture() {
    clearTimeout(gestureStop.current);
    setGesture(null);
  }

  function playGesture(next: AvatarGesture) {
    clearTimeout(gestureStop.current);
    setGesture(next);
    gestureStop.current = setTimeout(() => setGesture(null), 1800);
  }

  function showBoard(pointOnArrival = true) {
    stopCoffee();
    clearGesture();
    chair.travel("board", pointOnArrival ? () => playGesture("point") : undefined);
  }

  function saveNote(selection: number | null, value: string) {
    setNotes((previous) => selection === null
      ? { ...previous, notebook: value.slice(0, 2400) }
      : { ...previous, sticky: previous.sticky.map((note, index) => index === selection ? value.slice(0, 120) : note) });
  }

  return { chair, viewportRef, overlay, setOverlay, notes, saveNote, requestStation, sipCoffee, sipping, coffeeJoke, stopCoffee, gesture, playGesture, clearGesture, showBoard, boardFocus, setBoardFocus };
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
