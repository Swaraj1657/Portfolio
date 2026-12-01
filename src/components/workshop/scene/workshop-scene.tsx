import { useId } from "react";
import { room } from "../../../config/scene";
import { profile } from "../../../config/profile";
import { SeatedSilhouette } from "../character/seated-silhouette";
import { ArchitectureBoard, StickyNotes } from "../objects/architecture-board";
import {
  SatelliteDisplay, SideShelf, SmallBookshelf, Telephone, Toolbox, TrekkingBackpack, TrophyShelf,
} from "../objects/right-wall";
import { Plant, ServerRack, WallClock, Window } from "../objects/window-wall";
import { Workstation } from "../objects/workstation";
import { RoomBackground, WoodenFloor } from "./room-background";

export function WorkshopScene() {
  const id = useId();

  return (
    <svg
      className="scene-art"
      viewBox={`0 0 ${room.width} ${room.height}`}
      width={room.width}
      height={room.height}
      role="img"
      aria-labelledby={`${id}-title ${id}-description`}
    >
      <title id={`${id}-title`}>{`${profile.name}'s workshop`}</title>
      <desc id={`${id}-description`}>
        A seated developer wearing headphones faces a green monitor. A mountain window and six-unit
        server rack stand to the left. A whiteboard hangs above the desk. Trophies, a satellite
        display, books and a rust-colored toolbox occupy the right wall.
      </desc>
      <RoomBackground id={id} />
      <WoodenFloor id={id} />
      <Window id={id} />
      <WallClock />
      <ArchitectureBoard />
      <StickyNotes />
      <TrophyShelf />
      <SatelliteDisplay />
      <SideShelf />
      <Telephone />
      <ServerRack />
      <Plant />
      <Toolbox />
      <SmallBookshelf />
      <Workstation id={id} />
      <TrekkingBackpack />
      <SeatedSilhouette />
    </svg>
  );
}
