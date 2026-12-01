function Sneaker({ transform }: { transform: string }) {
  return (
    <g data-layer="shoe" transform={transform}>
      <path d="M-15-22q6-9 20-7l12 16 18 9q8 4 9 12v7H-21l-3-13z" fill="#4a443e" stroke="#2f302a" strokeWidth="2.5" />
      <path d="m-16-16 12-8 12 3 12 16-16 5-12-13-9 16-5-1zm40 14 13 5 5 6H13z" fill="#ece4cd" />
      <path d="m-15-16 9 2m5-3 10-2m-5 8 11-2m-5 8 11-2" stroke="#f0e6d1" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M-21 4q15 6 30 5l34-1 1 7q-32 6-67-3z" fill="#ded6bc" stroke="#8a7d66" strokeWidth="1.4" />
      <path d="M-19 4q11 3 17 3l-1 4-16-2z" fill="#a6ac6e" />
      <path d="M-21 14q38 6 65 1l-1 5q-24 6-63-1z" fill="#34322d" />
    </g>
  );
}

export function LoungingLegs({ relaxed }: { relaxed: boolean }) {
  return (
    <g data-layer="legs" data-stance={relaxed ? "lounge" : "front"}>
      <path data-layer="right-leg" d="M1 76q17-12 40-9 16 2 26 18l8 16q5 14-1 31l-10 53-24 1-3-54-15-23-16-13z" fill="var(--avatar-trousers)" stroke="#292627" strokeWidth="3" />
      <path d="M28 74q26 1 36 31 4 14-4 29l-5 31-11 5 4-44-15-21z" fill="#554e4b" />
      <path d="m42 171 24 2-1 14-25 1z" fill="#45403c" stroke="#2a2929" strokeWidth="2" />
      <path d="m44 185 18-1 3 8-19 4z" fill="var(--avatar-skin)" />
      <Sneaker transform="translate(52 190) scale(.76) rotate(2)" />
      <path data-layer="left-leg" d="M-51 69q28-7 45 9 9 12 2 29l-13 21-8 53-26 1-3-49-9-23q-6-24 12-41z" fill="#403a39" stroke="#292627" strokeWidth="3" />
      <path d="M-50 79q20-8 35 6 6 10-1 22l-14 18-8 33-7 4 2-36-13-22z" fill="#60544d" opacity=".85" />
      <path d="m-50 124 12 7-3 24-12-4z" fill="#48403b" stroke="#312c29" strokeWidth="1.7" />
      <path d="m-51 166 27 2-2 15-25 2z" fill="#46403b" stroke="#2b2926" strokeWidth="2" />
      <path d="m-48 182 19-1-1 11-19 3z" fill="var(--avatar-skin)" />
      <Sneaker transform="translate(-41 190) scale(-.76 .76) rotate(2)" />
    </g>
  );
}

export function LoungingHoodie({ gesture }: { gesture: AvatarGesture | null }) {
  return (
    <g data-layer="hoodie">
      <g data-layer="right-upper-arm">
        <path d="M38-37q23-7 44 13l16 33q6 17-6 32-12 13-28 5L38 23z" fill="var(--avatar-hoodie)" stroke="#302c2a" strokeWidth="3" />
        <path d="m69-13 18 16 2 14-13-6-13-22zm8 42q11-3 18-14-1 15-10 24z" fill="var(--avatar-hoodie-light)" />
      </g>
      <g data-layer="torso">
        <path d="M-30-55q25 9 56-4l33 14 10 29-6 48 15 31q-12 23-38 26l-63-9-29-20-12-31 3-58z" fill="var(--avatar-hoodie)" stroke="#302c2a" strokeWidth="3" />
        <path d="M-38-50q-12 4-11 18l16 7 27 24-8-24 37 11-19 9 15 3 28-22 6-21q-21-7-28-21l-16 11-24 3z" fill="#6e625b" stroke="#37312e" strokeWidth="2.6" />
        <path d="M-31-46q14 18 41 23-19-10-24-19 28 9 45-8-10 23-24 33-14-5-38-29z" fill="#3d3734" />
        <path d="m-52-12 22 12-16 2 29 21-37-10zm70 10q15-4 32-20-4 17-34 32l36-3-3 8L21 24 9 14zm-49 43 37 5 31-15-4 15-37 10-24-4z" fill="#655a54" />
        <path d="M55-5 42 16l8 29L18 61l40-5-6 9 20-3-12-30zM-41 24q11 13 30 15l-18 1 14 7-20-1z" fill="#3b3532" />
        <path d="m-17 47 44-7 16 12-3 19-56 6-14-18z" fill="#504541" stroke="#302b29" strokeWidth="2" />
        <path d="M-19 52 24 45l11 9m-50 17 49-6M-22-25-11 13m29-37-1 31" fill="none" stroke="#85776a" strokeWidth="2.2" strokeLinecap="round" />
        <path d="m-12 11 2 6m27-12v7m21-27-3 3 3 3m5-7-3 9m7-8 3 3-3 3" fill="none" stroke="#b1b878" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <g data-layer="left-upper-arm">
        <path d="M-45-36q-25-5-42 33l-13 30q-6 15 3 29 12 12 28 6l24-21 4-24-13-8 10-25z" fill="var(--avatar-hoodie)" stroke="#302b29" strokeWidth="3" />
        <path d="M-47-31q-29 0-40 46 9-18 25-21l-14 13 22 2-23 8-13 19 2 10q9-12 30-14-14 13-13 25l-17 2-8-9 4-26 19-39z" fill="var(--avatar-hoodie-light)" opacity=".8" />
        <path d="m-88 42 18-8-13 15-7 8zm20-14q14-8 17-21l2 17-15 13z" fill="#342e2c" />
        <path d="m-81 48 15-5 9 10-11 12-15-1z" fill="#48403c" stroke="#292623" strokeWidth="2" />
      </g>
      <g data-layer="left-forearm">
        <path d="M-67 49q11-4 31 2l17 13 5 15-7 15-6-4-4-12-8 2-14-12-14-3z" fill="var(--avatar-skin)" stroke="#714a35" strokeWidth="2" />
        <path d="M-64 51q18-2 31 6l12 10 1 11-6-9-13-8-24-3z" fill="#e8ad77" />
        <path d="m-30 75 1 13m6-13 1 12" stroke="#986044" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      {gesture ? <GestureArm gesture={gesture} /> : (
        <g data-layer="resting-forearm">
          <path d="M94 23q6 13-2 25-14 8-34 4l-15-4 3-17 27 3z" fill="var(--avatar-hoodie)" stroke="#302c2a" strokeWidth="2.7" />
          <path d="M92 27q-10 12-38 10l-1 7q18 4 39-4z" fill="var(--avatar-hoodie-light)" />
          <path d="m53 35-12-7-12 9q-6 5-3 9l18 3 9-7z" fill="var(--avatar-skin)" stroke="#704a36" strokeWidth="2" />
        <path d="m56 33-10-2-4 17 11 3z" fill="#423b38" stroke="#302b28" strokeWidth="1.8" />
        <rect data-layer="watch" x="43" y="30" width="11" height="10" rx="2.4" fill="#242524" stroke="#777365" strokeWidth="1.3" transform="rotate(13 48 35)" />
        </g>
      )}
    </g>
  );
}
import type { AvatarGesture } from "../../../config/avatar";


function GestureArm({ gesture }: { gesture: AvatarGesture }) {
  const forearm = {
    wave: "M84 31q-3-13 2-25l16-49 14 5-11 52q-2 13-11 21z",
    point: "M83 32q-2-14 1-32l28-67 14 5-21 74q-3 14-11 23z",
    headset: "M83 29q-7-11-14-32L43-67l13-8 33 61q10 13 10 32z",
    thinking: "M86 29q-9-9-17-23L34-44l13-10 40 46q13 11 13 26z",
  }[gesture];
  const hand = {
    wave: "M103-42l-7-14q-4-6-1-8 3-1 8 5l2-22q1-4 4-2l2 15 4-18q2-3 5-1l-1 21 7-15q3-3 5 0l-5 20 7-10q4-2 4 2l-10 21-12 11z",
    point: "M112-67l-1-11 6-10 17-23q3-4 6-1 2 2 0 6l-12 22 6 1q2 2-1 9l-7 12z",
    headset: "M43-65l-1-11-9-13q-3-4 1-6l9 8-3-11q0-5 4-5l8 13 6 13-3 8z",
    thinking: "M34-42l-10-10-10-6q-4-4-1-6l11 4-12-11q-3-4 2-5l23 11 9 12z",
  }[gesture];

  return (
    <g className="avatar-gesture-arm" data-layer="right-forearm">
      <path d={forearm} fill="var(--avatar-hoodie)" stroke="#302c2a" strokeWidth="2.7" />
      <path d={hand} className={gesture === "wave" ? "avatar-wave-hand" : undefined} fill="var(--avatar-skin)" stroke="#704a36" strokeWidth="2" strokeLinejoin="round" />
    </g>
  );
}
