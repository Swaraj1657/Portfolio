"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { stickyNotes } from "../../../config/notes";
import { useWorkshop } from "../scene/workshop-context";
import { PortfolioChat } from "./portfolio-chat";

function NoteEditor({ selection, onDone }: { selection: number | null; onDone: () => void }) {
  const { notes, saveNote, setOverlay } = useWorkshop();
  const [value, setValue] = useState(selection === null ? notes.notebook : notes.sticky[selection]);
  const freePin = stickyNotes.findIndex((note, index) => !note.lines.length && !notes.sticky[index]?.trim());

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveNote(selection, value);
    onDone();
  }

  return (
    <form onSubmit={submit} className="note-editor">
      <p>Saved in this browser.</p>
      <label htmlFor="workshop-note">{selection === null ? "Notebook entry" : "Sticky note text"}</label>
      <textarea id="workshop-note" value={value} rows={selection === null ? 7 : 3} maxLength={selection === null ? 2400 : 120} onChange={(event) => setValue(event.target.value)} />
      <div className="note-editor-actions">
        <button className="portfolio-primary" type="submit">Save note</button>
        {selection === null && freePin >= 0 && (
          <button className="room-action" type="button" onClick={() => {
            saveNote(null, value);
            setOverlay({ kind: "notes", selection: freePin });
          }}>Pin a sticky note</button>
        )}
      </div>
    </form>
  );
}

export function WorkshopDialog() {
  const { overlay, setOverlay } = useWorkshop();
  const dialog = useRef<HTMLDialogElement>(null);
  const isOpen = overlay !== null;

  useEffect(() => {
    const element = dialog.current;
    if (!element || !isOpen) return;
    element.showModal();
    return () => { if (element.open) element.close(); };
  }, [isOpen]);

  function close() { dialog.current?.close(); }

  return (
    <dialog ref={dialog} className="workshop-dialog" aria-labelledby="workshop-dialog-title" onClose={() => setOverlay(null)}>
      {overlay && (
        <>
          <header className="workshop-dialog-header">
            <div>
              <p className="portfolio-kicker">{overlay.kind === "computer" ? "Workshop computer" : "Workshop notes"}</p>
              <h2 id="workshop-dialog-title">{overlay.kind === "computer" ? "Ask about Swaraj" : overlay.selection === null ? "Notebook" : "Edit sticky note"}</h2>
            </div>
            <button className="room-action" type="button" onClick={close} aria-label="Close">Close</button>
          </header>
          {overlay.kind === "computer" ? <PortfolioChat close={close} /> : <NoteEditor key={overlay.selection ?? "notebook"} selection={overlay.selection} onDone={close} />}
        </>
      )}
    </dialog>
  );
}
