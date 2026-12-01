"use client";

import { Fixture } from "../scene/fixture";
import { SceneButton } from "../scene/scene-control";
import { useWorkshop } from "../scene/workshop-context";

export function CoffeeMug() {
  const { sipCoffee, sipping } = useWorkshop();

  return (
    <Fixture name="mug">
      <g className={sipping ? "coffee-lift" : undefined} data-coffee-cup={sipping ? "lifted" : "on-desk"} pointerEvents="none">
        <path d="M34 13h8c15 0 12 23-5 25h-3" fill="none" stroke="#728171" strokeWidth="6" />
        <g data-layer="coffee-steam" stroke="#847d69" strokeWidth="1.8" strokeLinecap="round" fill="none">
          <path className="coffee-steam" d="M10 2q-4-5 0-10t0-10" />
          <path className="coffee-steam" d="M19-1q5-7 0-12t0-12" />
          <path className="coffee-steam" d="M29 4q5-7 0-12t1-12" />
        </g>
        <path d="M0 10h38v31q0 6-7 6H7q-7 0-7-6z" fill="#768473" />
        <path d="M2 15h5v27q-1 3 4 5H7q-5 0-5-6z" fill="#9aa48f" opacity=".58" />
        <ellipse cx="19" cy="10" rx="19" ry="5.5" fill="#a2a992" />
        <ellipse cx="19" cy="11" rx="15" ry="2.9" fill="#634c39" />
        <path d="m12 26 5 4-5 4m8 0h6" stroke="#d2d8bd" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      <SceneButton label="Take a coffee break" onPress={sipCoffee}>
        <rect className="scene-hit" x="-5" y="0" width="59" height="49" rx="7" />
      </SceneButton>
    </Fixture>
  );
}
