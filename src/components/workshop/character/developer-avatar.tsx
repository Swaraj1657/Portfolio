"use client";

import { useState, type CSSProperties } from "react";
import { avatarAppearance, type AvatarAppearance } from "../../../config/avatar";
import { Fixture } from "../scene/fixture";
import { SceneButton } from "../scene/scene-control";
import { useWorkshop } from "../scene/workshop-context";
import { AvatarHoodie, AvatarLegs, CoffeeArm } from "./avatar-body";
import { AvatarHead } from "./avatar-head";
import { ChairGrip } from "./chair-grip";
import { LoungingHoodie, LoungingLegs } from "./lounge-pose";
import { ChairArmrests, ChairBackrest, ChairBase, ChairSeat } from "./office-chair";

const headsetLights = [
  { color: "#a2ba8b", name: "sage" },
  { color: "#93b8c7", name: "blue" },
  { color: "#d8b67d", name: "amber" },
  { color: "#526058", name: "off" },
] as const;

export function DeveloperAvatar({ appearance = avatarAppearance }: { appearance?: AvatarAppearance }) {
  const { chair, sipping, coffeeJoke, stopCoffee } = useWorkshop();
  const [lightIndex, setLightIndex] = useState(0);
  const [hasTurned, setHasTurned] = useState(false);
  const { pose, motion } = chair;
  const back = pose === "back";
  const lounge = pose === "front";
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
            <g className="avatar-legs-motion">{lounge ? <LoungingLegs /> : <AvatarLegs pose={pose} />}</g>
            <g className="avatar-upper-body">
              {lounge ? <LoungingHoodie /> : <AvatarHoodie pose={pose} sipping={sipping} />}
              <g transform={lounge ? "translate(2 -2) rotate(-3 0 -115)" : undefined}>
                <AvatarHead pose={pose} light={light.color} />
              </g>
            </g>
            <ChairArmrests back={back} />
            {back && <ChairBackrest pose={pose} />}
            {sipping && <CoffeeArm />}
          </g>
        </g>
        <SceneButton label={`Headset lighting: ${light.name}`} onPress={() => setLightIndex((index) => (index + 1) % headsetLights.length)}>
          <rect className="scene-hit" x="-66" y="-189" width="132" height="106" rx="30" />
        </SceneButton>
        <ChairGrip onTurn={() => {
          stopCoffee();
          setHasTurned(true);
          chair.swivel();
        }} />
        {coffeeJoke && <foreignObject x="-136" y="-285" width="272" height="57" pointerEvents="none"><p className="coffee-joke" role="status">{coffeeJoke}</p></foreignObject>}
      </g>
    </Fixture>
  );
}
