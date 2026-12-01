"use client";

import { stations } from "../../../config/stations";
import { useTapActivation } from "./tap-activation";
import { useWorkshop } from "./workshop-context";

export function WorkshopTools() {
  const { chair, requestStation, setOverlay } = useWorkshop();
  const activate = useTapActivation();
  const arrived = chair.station ? stations[chair.station] : null;
  const stationHref = chair.destination === null && arrived && "href" in arrived ? arrived.href : null;
  const status = chair.destination ? `Rolling to ${stations[chair.destination].label}` : arrived ? `At ${arrived.label}` : "On the workshop floor";

  return (
    <figcaption className="workshop-toolbar">
      <div className="workshop-station" aria-live="polite">
        <span>{status}</span>
        {stationHref && <a className="portfolio-text-link" href={stationHref}>View section</a>}
      </div>
      <div className="workshop-actions">
        <span className="chair-instruction">Drag the chair or select a station</span>
        {chair.destination && <button type="button" className="room-action" {...activate(chair.skip)}>Skip movement</button>}
        <button type="button" className="room-action" {...activate(() => requestStation("desk"))}>Desk</button>
        <button type="button" className="room-action" {...activate(() => requestStation("desk", "computer"))}>Computer</button>
        <button type="button" className="room-action" {...activate(() => setOverlay({ kind: "notes", selection: null }))}>Notes</button>
      </div>
    </figcaption>
  );
}
