"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { stickyNotes } from "../../../config/notes";
import { ContactLinks } from "../../portfolio/contact-links";
import { useWorkshop } from "../scene/workshop-context";
import { useTapActivation } from "../scene/tap-activation";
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
  const { overlay, setOverlay, notes } = useWorkshop();
  const activate = useTapActivation();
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
    <dialog ref={dialog} className="workshop-dialog" data-kind={overlay?.kind} aria-labelledby="workshop-dialog-title" onClose={() => setOverlay(null)}>
      {overlay && (
        <>
          <header className="workshop-dialog-header">
            <div>
              <p className="portfolio-kicker">{overlay.kind === "computer" ? "Workshop computer" : overlay.kind === "contact" ? "Workshop phone" : "Workshop notes"}</p>
              <h2 id="workshop-dialog-title">{overlay.kind === "computer" ? "Ask about Swaraj" : overlay.kind === "contact" ? "Contact Swaraj" : overlay.selection === null ? "Notebook" : notes.sticky[overlay.selection]?.trim() ? "Edit sticky note" : "Write a sticky note"}</h2>
            </div>
            <button className="room-action" type="button" aria-label="Close" {...activate(close)}>Close</button>
          </header>
          {overlay.kind === "computer" && <PortfolioChat close={close} />}
          {overlay.kind === "notes" && <NoteEditor key={overlay.selection ?? "notebook"} selection={overlay.selection} onDone={close} />}
          {overlay.kind === "contact" && <div className="workshop-contact"><ContactLinks /></div>}
        </>
      )}
    </dialog>
  );
}
