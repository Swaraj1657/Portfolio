import type { AvatarPose } from "../../../config/avatar";

function CurlyHair({ back, side }: { back: boolean; side: boolean }) {
  return (
    <g data-layer="hair">
      <path d={back
        ? "M-47-99q-9-8-7-21-7-9-2-21-6-12 5-21 1-12 15-16 7-12 21-11 10-8 22-3 14-4 23 5 13 0 18 10 14 4 13 17 10 8 3 21 6 10-1 19 2 14-9 21-4-8-11-8-4 13-15 9-11 11-24 6-11 5-20-3-11 3-17-7-11 5-18-8-4 1-7 9z"
        : "M-44-112q-10-6-10-20-6-10-1-19-4-13 8-20 4-12 17-13 5-9 19-7 13-7 24-1 14-3 23 8 12 1 16 13 12 8 7 21 5 12-2 20 3 11-8 18l-6-20q-12 2-16-7-8 9-20 1-8 8-18-1-11 7-19 1-8 4-11 21z"}
      fill="var(--avatar-hair)" stroke="var(--avatar-hair)" strokeWidth={side ? 3 : 1} />
      <path d="M-43-149q-4-10 6-15m9 5q-1-11 10-10m4 20q-8-8 3-14m13-12q0-9 12-6m0 26q2-11 12-10m5 19q4-9 12-6" fill="none" stroke="var(--avatar-hair-detail)" strokeWidth="2" strokeLinecap="round" />
      {back && <path d="M-28-127q-8-6-14 0m25 8q4-10 12-8m15-7q8-7 15-2m5 14q7 2 11-4" fill="none" stroke="var(--avatar-hair-detail)" strokeWidth="2" strokeLinecap="round" />}
    </g>
  );
}

export function GamingHeadphones({ back, side, light }: { back: boolean; side: boolean; light: string }) {
  return (
    <g data-layer="headphones">
      <path d={side ? "M-47-112v-24q0-40 44-44 43-1 55 34" : "M-56-113v-20c0-27 24-49 56-49s56 22 56 49v20"} fill="none" stroke="#35423d" strokeWidth="8" />
      <path d={side ? "M-49-135q0-39 46-45 43-1 55 34" : "M-55-133c0-26 24-47 55-47s55 21 55 47"} fill="none" stroke="#6b7c70" strokeWidth="2" strokeLinecap="round" />
      <rect x={side ? -57 : -62} y="-130" width={side ? 24 : 19} height="43" rx="8" fill="#34423d" stroke="#293531" strokeWidth="2" />
      {!side && <rect x="43" y="-130" width="19" height="43" rx="8" fill="#34423d" stroke="#293531" strokeWidth="2" />}
      <path d={side ? "M-52-115v15" : "M-58-116v17m116-17v17"} stroke={light} strokeWidth="3" strokeLinecap="round" />
      <g data-layer="microphone">
        <path d={back ? "M52-94q0 16-23 21" : side ? "M-41-96q9 19 50 15" : "M50-95q0 12-28 14"} fill="none" stroke="#303936" strokeWidth="3.6" strokeLinecap="round" />
        <rect x={side ? 7 : back ? 24 : 18} y={back ? -76 : -84} width="11" height="6" rx="3" fill="#303936" />
      </g>
    </g>
  );
}

export function AvatarHead({ pose, light }: { pose: AvatarPose; light: string }) {
  const back = pose === "back";
  const side = pose === "left" || pose === "right";

  return (
    <g className="avatar-head" transform={side ? "translate(12 0)" : undefined}>
      <path d={side ? "M-20-80H17l-4 30q-15 9-32-1z" : "M-18-78h36v32q-18 11-36 0z"} fill="var(--avatar-skin-shadow)" />
      <g data-layer="head">
        <path d={side
          ? "M-42-121q-1-40 38-43 39-3 48 25l6 20 10 12q2 5-7 7l-5 1-3 12q-6 21-32 23-21 0-34-15-16-21-21-42z"
          : "M-45-119q0-43 45-43t45 43v22Q43-61 0-60q-43-1-45-37z"}
        fill="var(--avatar-skin)" />
        <path d={side ? "M-27-94q12 27 42 28-27 7-46-22z" : "M-38-82q14 13 38 13 23 0 38-13Q25-59 0-59q-25 0-38-23Z"} fill="var(--avatar-skin-shadow)" opacity=".62" />
      </g>
      {!back && (
        <g data-layer="facial-features" fill="none" strokeLinecap="round">
          <path d={side ? "M18-126q6-4 13-2m8 0 6 2" : "M-30-125q7-4 15 0m30 0q8-4 15 0"} stroke="var(--avatar-hair)" strokeWidth="2.6" />
          <path d={side ? "M21-116h1m18 1h1" : "M-23-115h1m44 0h1"} stroke="#303936" strokeWidth="4" />
          {!side && <path d="m1-116-4 12q2 3 8 2" stroke="var(--avatar-skin-shadow)" strokeWidth="2" />}
          <path d={side ? "M29-91q8 3 13-2" : "M-12-91q12 9 24 0"} stroke="#795149" strokeWidth="2" />
        </g>
      )}
      <CurlyHair back={back} side={side} />
      <GamingHeadphones back={back} side={side} light={light} />
    </g>
  );
}
