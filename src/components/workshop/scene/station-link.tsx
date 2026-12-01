import type { ReactNode } from "react";
import { room, type FixtureName } from "../../../config/scene";

export function StationLink({ fixture, href, label, children }: { fixture: FixtureName; href: string; label: string; children: ReactNode }) {
  const [x, y, width, height] = room.fixtures[fixture];
  return (
    <a className="scene-link" href={href} aria-label={label}>
      <title>{label}</title>
      {children}
      <rect className="scene-hit" x={x} y={y} width={width} height={height} rx="7" />
    </a>
  );
}
