import type { AvatarPose } from "./avatar";
import { room } from "./scene";

type Station = {
  label: string;
  x: number;
  y: number;
  pose: AvatarPose;
  side?: -1 | 1;
  href?: `#${string}`;
};

export const stations = {
  desk: { label: "Desk", x: room.fixtures.avatar[0], y: room.fixtures.avatar[1], pose: "back" },
  rack: { label: "Project rack", x: 345, y: 614, side: -1, pose: "left", href: "#projects" },
  board: { label: "Chalkboard", x: 665, y: 612, pose: "front" },
  experience: { label: "Internship notebook", x: 535, y: 613, pose: "left", href: "#experience" },
  research: { label: "Research Lab", x: 1040, y: 614, side: 1, pose: "right", href: "#research" },
  skills: { label: "Toolbox", x: 1137, y: 614, side: 1, pose: "right", href: "#skills" },
  achievements: { label: "Trophy shelf", x: 1195, y: 614, side: 1, pose: "right", href: "#achievements" },
  contact: { label: "Telephone", x: 1280, y: 614, side: 1, pose: "right", href: "#contact" },
  coffee: { label: "Coffee mug", x: 873, y: 612, pose: "right" },
} as const satisfies Record<string, Station>;

export type StationId = keyof typeof stations;
export const dragStations = (Object.keys(stations) as StationId[]).filter((id) => id !== "coffee");
export const frontTravelY = 625;

export function stationX(id: StationId, spread: number) {
  const station: Station = stations[id];
  return station.x + (station.side ?? 0) * spread;
}
