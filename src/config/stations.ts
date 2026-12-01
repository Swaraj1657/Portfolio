import type { AvatarPose } from "./avatar";
import { room } from "./scene";

type Station = {
  label: string;
  x: number;
  y: number;
  pose: AvatarPose;
  href?: `#${string}`;
};

export const stations = {
  desk: { label: "Desk", x: room.fixtures.avatar[0], y: room.fixtures.avatar[1], pose: "back" },
  rack: { label: "SkyLock rack", x: 345, y: 614, pose: "left", href: "#projects" },
  architecture: { label: "Whiteboard", x: 845, y: 612, pose: "back" },
  experience: { label: "Internship notebook", x: 535, y: 613, pose: "left", href: "#experience" },
  research: { label: "Research Lab", x: 1040, y: 614, pose: "right", href: "#research" },
  skills: { label: "Toolbox", x: 1137, y: 614, pose: "right", href: "#skills" },
  achievements: { label: "Trophy shelf", x: 1195, y: 614, pose: "right", href: "#achievements" },
  contact: { label: "Telephone", x: 1280, y: 614, pose: "right", href: "#contact" },
  coffee: { label: "Coffee mug", x: 873, y: 612, pose: "right" },
} as const satisfies Record<string, Station>;

export type StationId = keyof typeof stations;
export const stationEntries = (Object.entries<Station>(stations) as [StationId, Station][]).filter(([id]) => id !== "coffee");
export const frontTravelY = 625;
