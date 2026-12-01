import type { AvatarPose } from "../../../config/avatar";

const curls = [
  [-51, -158, 1], [-42, -176, .93], [-32, -187, .81], [-19, -196, 1], [-4, -197, .87],
  [11, -198, 1.14], [29, -193, 1.05], [45, -184, .92], [54, -172, .9], [53, -154, 1.12],
  [-38, -160, 1.12], [-23, -174, .97], [-9, -181, .93], [8, -181, 1.1], [26, -175, .95], [41, -164, .98],
  [-31, -147, .91], [-17, -155, .92], [-1, -163, 1.12], [17, -158, .93], [30, -149, .84], [45, -143, .72],
] as const;

const curlShapes = [
  ["M-10 3Q-15-7-5-12 6-17 12-9q6 7 0 13-5 4-10 3-10 4-12-4z", "M-8 1q-4-6 2-10 8-5 14 1 4 4 0 7-4 4-8-1-1-2 2-3"],
  ["M-13-2q-2-11 12-12 15-3 16 10 1 7-9 10-8 5-14-1-6 0-5-7z", "M-10-3q3-9 13-9 7 0 8 6-1 8-8 7-5-1-4-6"],
  ["M-16 4q-3-7 5-12 7-7 18-4 9 2 9 8 0 8-12 10-9-1-12 4-7 3-8-6z", "M-12 3q0-9 12-11 7-2 10 2 3 5-7 8l-5-2"],
  ["M-8 11q-9 1-10-9 1-10 12-14 8-2 14 3 8 9 1 14-8-1-12 5z", "M-13 4q2-11 12-13 8 1 8 7 0 3-5 3-3 4-7 2"],
] as const;

function CurlyHair({ back, side }: { back: boolean; side: boolean }) {
  return (
    <g data-layer="hair">
      <path d={back
        ? "M-47-99q-9-8-7-21-7-9-2-21-6-12 5-21 1-12 15-16 7-12 21-11 10-8 22-3 14-4 23 5 13 0 18 10 14 4 13 17 10 8 3 21 6 10-1 19 2 14-9 21-4-8-11-8-4 13-15 9-11 11-24 6-11 5-20-3-11 3-17-7-11 5-18-8-4 1-7 9z"
        : "M-45-112q-8-9-9-24-6-12-1-22 0-12 11-19 4-13 16-14 8-9 22-6 8-6 19-1 13-4 24 6 11 2 15 12 13 9 10 24 2 10-4 19 0 15-11 26l-5-28q-9-3-17-14-12 9-27 10-17 0-33 8z"}
      fill="var(--avatar-hair)" stroke="var(--avatar-hair)" strokeWidth={side ? 3 : 1} />
      {curls.map(([x, y, scale], index) => {
        const [outline, highlight] = curlShapes[index % curlShapes.length];
        const angle = (index % 5 - 2) * 23;
        return (
          <g key={x + ":" + y} transform={`translate(${x} ${y + (back ? 3 : 0)}) rotate(${angle}) scale(${side ? scale * .91 : scale} ${scale})`}>
            <path d={outline} fill={index % 3 === 0 ? "#332925" : "var(--avatar-hair)"} stroke="#241e1f" strokeWidth="1.5" />
            <path d={highlight} fill="none" stroke="var(--avatar-hair-detail)" strokeOpacity={index % 3 === 0 ? .9 : .62} strokeWidth="1.3" strokeLinecap="round" />
          </g>
        );
      })}
      {!back && <path d="M-35-144q-8 5-6 13m29-19q6 0 4 7-1 5-5 4m42-9q6 3 4 8" fill="none" stroke="#4b342d" strokeWidth="2" strokeLinecap="round" />}
      {back && <path d="M-28-127q-8-6-14 0m25 8q4-10 12-8m15-7q8-7 15-2m5 14q7 2 11-4" fill="none" stroke="var(--avatar-hair-detail)" strokeWidth="2" strokeLinecap="round" />}
    </g>
  );
}

export function GamingHeadphones({ back, side, light }: { back: boolean; side: boolean; light: string }) {
  return (
    <g data-layer="headphones">
      <path d={side ? "M-47-112v-24q0-40 44-44 43-1 55 34" : "M-56-113v-20c0-27 24-49 56-49s56 22 56 49v20"} fill="none" stroke="#35423d" strokeWidth="8" />
      <path d={side ? "M-49-135q0-39 46-45 43-1 55 34" : "M-55-133c0-26 24-47 55-47s55 21 55 47"} fill="none" stroke="#6b7c70" strokeWidth="2" strokeLinecap="round" />
      {(side ? [-51] : [-54, 54]).map((x) => (
        <g key={x} transform={`translate(${x} -111)`}>
          <ellipse rx={back ? 11 : 14} ry="24" fill="#242525" stroke="#191c1b" strokeWidth="2.8" />
          <ellipse rx={back ? 8 : 10.5} ry="19.5" fill="#393a35" stroke="#626154" strokeWidth="1.5" />
          <ellipse rx={back ? 6 : 8.5} ry="16.5" fill="#30332d" stroke={light} strokeOpacity={back ? .78 : .98} strokeWidth="1.4" />
          {!back && <path d="m-2-5-4 5 4 5m5-10-2 11m4-10 4 4-4 4" fill="none" stroke={light} strokeWidth="1.15" strokeLinecap="round" />}
        </g>
      ))}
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
  const lounge = pose === "lounge";

  return (
    <g className="avatar-head" transform={side ? "translate(12 0)" : lounge ? "translate(5 0) rotate(-3 0 -55)" : undefined}>
      <g data-layer="neck">
        <path d={side ? "M-20-80H17l-4 30q-15 9-32-1z" : "M-18-78h36v32q-18 11-36 0z"} fill="var(--avatar-skin-shadow)" />
        {!back && <path d="M-15-63q14 6 28 3l2 12q-13 7-29-1z" fill="var(--avatar-skin)" opacity=".48" />}
      </g>
      <g data-layer="head">
        <path d={side
          ? "M-42-123q0-40 37-41 35-1 47 24l5 22 8 12q2 4-5 6l-6 2-3 11q-6 18-29 21-20 1-32-13-17-20-22-44z"
          : back ? "M-45-119q0-43 45-43t45 43v22Q43-61 0-60q-43-1-45-37z" : lounge ? "M-44-124q1-40 44-42 35 2 44 32l2 33q-3 16-19 30L13-60-4-60q-27-7-35-34z" : "M-44-125q1-39 44-41 43 2 44 41l-3 27q-3 21-19 33-10 7-22 7t-22-7q-16-12-19-33z"}
        fill="var(--avatar-skin)" />
        <path d={side ? "M-27-94q12 27 42 28-27 7-46-22z" : "M-38-82q14 13 38 13 23 0 38-13Q25-59 0-59q-25 0-38-23Z"} fill="var(--avatar-skin-shadow)" opacity=".62" />
        {!back && !side && <>
          <path d="M-40-115q7 22 19 25l-4 11q-12-4-16-25zm76-8q2 28-12 42l-8 5 7-27z" fill="#ad7557" />
          <path d="M-34-108q12-9 24-4l-8 9-13 3zm43 4 10-8 12 3-4 8-11 2z" fill="#e4aa78" opacity=".8" />
          <path data-layer="beard" d="M-37-93q9 22 22 27l13 4 15-4q17-8 24-30-8 18-23 20-14 4-26 0-13-4-25-17z" fill="#4e352d" opacity=".66" />
        </>}
      </g>
      {!back && (
        <g data-layer="facial-features" fill="none" strokeLinecap="round" transform={lounge ? "translate(9 0) scale(.87 1)" : undefined}>
          <path data-layer="eyebrows" d={side ? "M17-127q9-5 17-1" : "M-31-126q8-5 17-1m28 0q9-4 17 1"} stroke="var(--avatar-hair)" strokeWidth="3.4" />
          <path data-layer="eyelids" d={side ? "M16-117q7-4 15 0" : "M-29-116q8-5 16 0m26 0q8-5 16 0"} stroke="#715244" strokeWidth="1.8" />
          <g data-layer="eyes">
            <path d={side ? "M25-115h1" : "M-22-115h1m42 0h1"} stroke="#302929" strokeWidth="4.1" />
            <path d={side ? "M25-116h.5" : "M-22-116h.4m43 0h.4"} stroke="#f1d9b5" strokeWidth="1.15" />
          </g>
          {!side && <path d="m1-116-4 12q2 3 8 2" stroke="var(--avatar-skin-shadow)" strokeWidth="2" />}
          <path d={side ? "M27-96q6-3 14-2" : "M-12-94q7-3 12-2 5-1 12 2"} stroke="#594136" strokeOpacity=".58" strokeWidth="2.5" />
          <path data-layer="mouth" d={side ? "M30-91q7 1 11-1" : "M-12-91q10 5 24-1"} stroke="#765044" strokeWidth="1.9" />
          <path d={side ? "M21-75q7 1 13-4" : "M-13-74q13 5 26 0"} stroke="#65473d" strokeOpacity=".35" strokeWidth="2" />
        </g>
      )}
      <CurlyHair back={back} side={side} />
      <GamingHeadphones back={back} side={side} light={light} />
    </g>
  );
}
