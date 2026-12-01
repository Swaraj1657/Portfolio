"use client";

import { useState } from "react";
import { Fixture } from "../scene/fixture";
import { SceneButton } from "../scene/scene-control";

export function DeskLamp() {
  const [lit, setLit] = useState(true);
  return (
    <Fixture name="lamp">
      <path className="lamp-beam" data-lit={lit} d="m44 51 48-4 93 115H15z" fill="#f2d798" pointerEvents="none" />
      <path d="M31 153 17 103l28-62" fill="none" stroke="#465047" strokeWidth="8" strokeLinejoin="round" />
      <path d="M35 153 23 103l27-60" fill="none" stroke="#75816d" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="20" cy="103" r="7" fill="#536357" stroke="#39433b" strokeWidth="2" />
      <path d="M6 161v-6q0-5 8-6h33q8 1 8 6v6z" fill="#49564d" />
      <path d="M35 47q-4-11 6-26l5-8q7-12 19-10l13 2q11 2 14 12l7 20z" fill="#516858" stroke="#3f5549" strokeWidth="2" />
      <path d="M40 36 93 24l5 10-59 14z" fill="#738674" />
      <ellipse cx="69" cy="43" rx="31" ry="7" transform="rotate(-11 69 43)" fill="#415549" />
      <ellipse cx="69" cy="44" rx="26" ry="4" transform="rotate(-11 69 44)" fill={lit ? "#edda9d" : "#777f6a"} />
      <SceneButton label="Desk lamp" pressed={lit} onPress={() => setLit((previous) => !previous)}>
        <rect className="scene-hit" x="1" y="0" width="101" height="163" rx="12" />
      </SceneButton>
    </Fixture>
  );
}
