"use client";

import { stationEntries, stations, type StationId } from "../../../config/stations";
import { useWorkshop } from "./workshop-context";

export function WorkshopTools() {
  const { chair, requestStation, setOverlay } = useWorkshop();
  const visibleStation = chair.destination ?? chair.station;
  const arrived = stations[chair.station];
  const stationHref = chair.destination === null && "href" in arrived ? arrived.href : null;

  return (
    <figcaption className="workshop-toolbar">
      <div className="workshop-station" aria-live="polite">
        <span>{chair.destination ? "Rolling to " : "At "}{stations[visibleStation].label}</span>
        {stationHref && <a className="portfolio-text-link" href={stationHref}>View section</a>}
      </div>
      <div className="workshop-actions">
        <label className="chair-select">
          <span>Move chair</span>
          <select value={visibleStation} onChange={(event) => requestStation(event.target.value as StationId)}>
            {stationEntries.map(([id, station]) => <option key={id} value={id}>{station.label}</option>)}
          </select>
        </label>
        {chair.destination && <button type="button" className="room-action" onClick={chair.skip}>Skip movement</button>}
        <button type="button" className="room-action" onClick={() => requestStation("desk", true)}>Computer</button>
        <button type="button" className="room-action" onClick={() => setOverlay({ kind: "notes", selection: null })}>Notes</button>
      </div>
    </figcaption>
  );
}
