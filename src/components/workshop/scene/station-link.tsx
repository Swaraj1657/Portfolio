"use client";

import type { ReactNode } from "react";
import { room, type FixtureName } from "../../../config/scene";
import type { StationId } from "../../../config/stations";
import { useWorkshop } from "./workshop-context";

export function StationLink({ fixture, station, href, label, children }: { fixture: FixtureName; station: StationId; href: string; label: string; children: ReactNode }) {
  const [x, y, width, height] = room.fixtures[fixture];
  const { chair, requestStation } = useWorkshop();
  return (
    <a className="scene-link" href={href} aria-label={label} data-station-selected={chair.destination === station || (chair.destination === null && chair.station === station && station !== "desk")} onClick={(event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      requestStation(station, fixture === "monitor" ? "computer" : fixture === "telephone" ? "contact" : { section: href });
    }}>
      <title>{label}</title>
      {children}
      <rect className="scene-hit" x={x} y={y} width={width} height={height} rx="7" />
    </a>
  );
}
