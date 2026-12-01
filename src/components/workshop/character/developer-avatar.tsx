"use client";

import { useState, type CSSProperties } from "react";
import { avatarAppearance, type AvatarAppearance } from "../../../config/avatar";
import { Fixture } from "../scene/fixture";
import { SceneButton } from "../scene/scene-control";
import { useWorkshop } from "../scene/workshop-context";
import { AvatarHoodie, AvatarLegs } from "./avatar-body";
import { AvatarHead } from "./avatar-head";
import { ChairArmrests, ChairBackrest, ChairBase, ChairSeat } from "./office-chair";

const headsetLights = [
  { color: "#a2ba8b", name: "sage" },
  { color: "#93b8c7", name: "blue" },
  { color: "#d8b67d", name: "amber" },
  { color: "#526058", name: "off" },
] as const;

export function DeveloperAvatar({ appearance = avatarAppearance }: { appearance?: AvatarAppearance }) {
  const { chair } = useWorkshop();
  const [lightIndex, setLightIndex] = useState(0);
  const [hasTurned, setHasTurned] = useState(false);
  const { pose, motion } = chair;
  const back = pose === "back";
  const light = headsetLights[lightIndex];
  const colors = {
    "--avatar-skin": appearance.skin,
    "--avatar-skin-shadow": appearance.skinShadow,
    "--avatar-hair": appearance.hair,
    "--avatar-hair-detail": appearance.hairDetail,
    "--avatar-hoodie": appearance.hoodie,
    "--avatar-hoodie-shadow": appearance.hoodieShadow,
    "--avatar-hoodie-light": appearance.hoodieLight,
    "--avatar-trousers": appearance.trousers,
  } as CSSProperties;

  return (
    <Fixture name="avatar">
      <g ref={chair.chairRef} data-chair-root data-pose={pose} data-motion={motion} style={colors}>
        <ChairBase />
        <g key={pose} className={hasTurned || motion === "turning" || motion === "arriving" ? "avatar-turn" : undefined}>
          <g transform={pose === "left" ? "scale(-1 1)" : undefined}>
            {!back && <ChairBackrest pose={pose} />}
            <ChairSeat />
            <g className="avatar-legs-motion"><AvatarLegs pose={pose} /></g>
            <g className="avatar-upper-body">
              <AvatarHoodie pose={pose} />
              <AvatarHead pose={pose} light={light.color} />
            </g>
            <ChairArmrests back={back} />
            {back && <ChairBackrest pose={pose} />}
          </g>
        </g>
        <SceneButton label={`Headset lighting: ${light.name}`} onPress={() => setLightIndex((index) => (index + 1) % headsetLights.length)}>
          <rect className="scene-hit" x="-66" y="-189" width="132" height="106" rx="30" />
        </SceneButton>
        <SceneButton label="Swivel the chair" onPress={() => {
          setHasTurned(true);
          chair.swivel();
        }}>
          <rect className="scene-hit" x="-83" y="26" width="166" height="113" rx="16" />
        </SceneButton>
      </g>
    </Fixture>
  );
}
