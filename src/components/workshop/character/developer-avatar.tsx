"use client";

import { useEffect, useEffectEvent, useState, type CSSProperties } from "react";
import { avatarAppearance, type AvatarAppearance } from "../../../config/avatar";
import { profile } from "../../../config/profile";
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
  const { chair, sipping, coffeeJoke, stopCoffee, gesture, playGesture, clearGesture, boardFocus } = useWorkshop();
  const [lightIndex, setLightIndex] = useState(0);
  const [showIntro, setShowIntro] = useState(false);
  const { pose, motion } = chair;
  const back = pose === "back";
  const lounge = pose === "lounge";
  const facingVisitor = pose === "front" || lounge;
  const atRest = motion === "idle" || motion === "typing";
  const demonstrating = boardFocus !== null && chair.station === "board" && pose === "front" && atRest;
  const currentGesture = gesture ?? (demonstrating ? "point" : null);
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
    "--board-aim": demonstrating ? `${boardFocus}deg` : undefined,
  } as CSSProperties;

  const think = useEffectEvent(() => {
    if (!document.hidden && !gesture && !sipping && !showIntro) playGesture("thinking");
  });

  useEffect(() => {
    if (!lounge || !atRest || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => think(), 18000);
    return () => window.clearInterval(timer);
  }, [lounge, atRest]);

  useEffect(() => {
    if (!lounge || !atRest) setShowIntro(false);
  }, [lounge, atRest]);

  function toggleIntro() {
    if (showIntro) {
      setShowIntro(false);
      clearGesture();
    } else if (chair.faceVisitor()) {
      stopCoffee();
      setShowIntro(true);
      playGesture("wave");
    }
  }

  return (
    <Fixture name="avatar">
      <g ref={chair.chairRef} data-chair-root data-pose={pose} data-motion={motion} style={colors}>
        <ChairBase />
        <g key={pose} className={motion === "typing" ? undefined : "avatar-turn"} data-gesture={currentGesture ?? undefined}>
          <g transform={pose === "left" ? "scale(-1 1)" : undefined}>
            {!back && <ChairBackrest pose={pose} />}
            <ChairSeat />
            <g className="avatar-legs-motion">{facingVisitor ? <LoungingLegs relaxed={lounge} /> : <AvatarLegs pose={pose} />}</g>
            <g className="avatar-upper-body">
              {facingVisitor ? <LoungingHoodie gesture={currentGesture} /> : <AvatarHoodie pose={pose} sipping={sipping} />}
              <g transform="translate(0 -55) scale(.82) translate(0 55)">
                <AvatarHead pose={pose} light={light.color} />
              </g>
            </g>
            <ChairArmrests back={back} />
            {back && <ChairBackrest pose={pose} />}
            {sipping && <CoffeeArm />}
          </g>
        </g>
        <SceneButton label={`Headset lighting: ${light.name}`} onPress={() => {
          if (!chair.faceVisitor()) return;
          stopCoffee();
          setShowIntro(false);
          setLightIndex((index) => (index + 1) % headsetLights.length);
          playGesture("headset");
        }}>
          <rect className="scene-hit" x="-54" y="-175" width="108" height="88" rx="29" />
        </SceneButton>
        <ChairGrip onTurn={() => {
          stopCoffee();
          clearGesture();
          setShowIntro(false);
          chair.swivel();
        }} />
        {atRest && !sipping && <foreignObject x="-111" y="-112" width="46" height="34">
          <button className="avatar-hi" type="button" aria-label="Hi, meet Swaraj" aria-expanded={showIntro && lounge} onClick={toggleIntro}>Hi!</button>
        </foreignObject>}
        {atRest && showIntro && lounge && !sipping && (
          <foreignObject x="-160" y="-323" width="320" height="145" pointerEvents="none">
            <div className="avatar-intro" role="status">
              <strong>Hi, I’m {profile.name}.</strong>
              <p>I’m a final-year AI & Data Science engineering student and a passionate backend developer 
                Beyond code, I'm a curious explorer, a hiking enthusiast</p>
            </div>
          </foreignObject>
        )}
        {coffeeJoke && <foreignObject x="-136" y="-285" width="272" height="57" pointerEvents="none"><p className="coffee-joke" role="status">{coffeeJoke}</p></foreignObject>}
      </g>
    </Fixture>
  );
}
