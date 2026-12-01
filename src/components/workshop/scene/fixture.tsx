import type { ReactNode } from "react";
import { room, type FixtureName } from "../../../config/scene";

export function Fixture({ name, children }: { name: FixtureName; children: ReactNode }) {
  const [x, y] = room.fixtures[name];
  return <g data-fixture={name} transform={`translate(${x} ${y})`}>{children}</g>;
}

export function FixtureLabel({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return <text className="fixture-label" x={x} y={y} textAnchor="middle">{children}</text>;
}
