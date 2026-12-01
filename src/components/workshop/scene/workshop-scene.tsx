import { useId } from "react";
import { room } from "../../../config/scene";
import { profile } from "../../../config/profile";
import { DeveloperAvatar } from "../character/developer-avatar";
import { ArchitectureBoard } from "../objects/architecture-board";
import { CoffeeMug } from "../objects/coffee-mug";
import { StickyNotes } from "../objects/sticky-notes";
import {
  SatelliteDisplay, SideShelf, SmallBookshelf, Telephone, Toolbox, TrekkingBackpack, TrophyShelf,
} from "../objects/right-wall";
import { Plant, ServerRack, Window } from "../objects/window-wall";
import { WallClock } from "../objects/wall-clock";
import { Workstation } from "../objects/workstation";
import { RoomBackground, WoodenFloor } from "./room-background";
import { StationLink } from "./station-link";

export function WorkshopScene() {
  const id = useId();

  return (
    <svg
      className="scene-art"
      viewBox={`0 0 ${room.width} ${room.height}`}
      width={room.width}
      height={room.height}
      role="group"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
    >
      <title id={`${id}-title`}>{`${profile.name}'s workshop`}</title>
      <desc id={`${id}-description`}>
        A seated developer wearing headphones faces a green monitor. A mountain window and six-unit
        server rack stand to the left. A whiteboard hangs above the desk. Trophies, a satellite
        display, books and a rust-colored toolbox occupy the right wall.
      </desc>
      <RoomBackground id={id} />
      <WoodenFloor id={id} />
      <rect className="room-ambience" width={room.width} height={room.height} pointerEvents="none" />
      <Window id={id} />
      <WallClock />
      <ArchitectureBoard />
      <StickyNotes />
      <StationLink fixture="trophies" station="achievements" href="#achievements" label="Visit the trophy shelf"><TrophyShelf /></StationLink>
      <StationLink fixture="satellite" station="research" href="#research" label="Visit the research lab"><SatelliteDisplay /></StationLink>
      <SideShelf />
      <StationLink fixture="telephone" station="contact" href="#contact" label="Visit the telephone"><Telephone /></StationLink>
      <StationLink fixture="rack" station="rack" href="#projects" label="Visit the SkyLock rack"><ServerRack /></StationLink>
      <Plant />
      <StationLink fixture="toolbox" station="skills" href="#skills" label="Visit the toolbox"><Toolbox /></StationLink>
      <SmallBookshelf />
      <Workstation id={id} />
      <TrekkingBackpack />
      <DeveloperAvatar />
      <CoffeeMug />
    </svg>
  );
}
