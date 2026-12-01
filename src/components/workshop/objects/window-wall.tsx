"use client";

import { useState } from "react";
import { featuredProject } from "../../../config/projects";
import { room } from "../../../config/scene";
import { Fixture, FixtureLabel } from "../scene/fixture";
import { SceneButton } from "../scene/scene-control";

const skies = [
  { key: "day", name: "Daylight", top: "#acc5ca", horizon: "#dae4d6", sun: [224, 80], tint: "#88adb8", shade: 0 },
  { key: "sunset", name: "Sunset", top: "#8d879e", horizon: "#efb17e", sun: [191, 181], tint: "#9a665a", shade: .18 },
  { key: "night", name: "Moonlight", top: "#233645", horizon: "#596d81", sun: [174, 270], tint: "#263c50", shade: .63 },
  { key: "dawn", name: "Sunrise", top: "#9ba8ae", horizon: "#efc4a0", sun: [82, 168], tint: "#a06159", shade: .12 },
  { key: "rain", name: "Rain", top: "#657f89", horizon: "#a2b3ae", sun: [138, 95], tint: "#375a64", shade: .29 },
] as const;

const flowers = [[26, 17, "#d68e80"], [54, 6, "#e3bf77"], [73, 23, "#d39b90"]] as const;

export function Window({ id }: { id: string }) {
  const [, , width, height] = room.fixtures.window;
  const [skyIndex, setSkyIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const sky = skies[skyIndex];

  return (
    <g data-sky={sky.key}>
    <Fixture name="window">
      <defs>
        <clipPath id={`${id}-glass`}><rect x="14" y="14" width="267" height="320" /></clipPath>
        <linearGradient id={`${id}-sky`} x2="0" y2="1">
          <stop className="window-sky-tone" stopColor={sky.top} />
          <stop className="window-sky-tone" offset="1" stopColor={sky.horizon} />
        </linearGradient>
      </defs>
      <rect x="5" y="7" width={width} height={height} rx="3" fill="#645c48" opacity=".16" />
      <rect width={width} height={height} rx="3" fill="#575f52" />
      <g clipPath={`url(#${id}-glass)`}>
        <rect x="14" y="14" width="267" height="320" fill={`url(#${id}-sky)`} />
        <g className="window-celestial" style={{ transform: `translate(${sky.sun[0]}px, ${sky.sun[1]}px)` }} opacity={sky.key === "night" || sky.key === "rain" ? 0 : 1}>
          <circle r="34" fill="#f3dfa8" opacity=".29" />
          <circle r="27" fill="#f6e8b8" />
        </g>
        <g className="window-celestial" transform="translate(226 75)" opacity={sky.key === "night" ? 1 : 0}>
          <circle r="32" fill="#a4a99e" opacity=".13" />
          <path d="M10-24a25 25 0 1 0 14 32A25 25 0 0 1 10-24Z" fill="#f2e6c3" />
        </g>
        <g className="window-celestial" opacity={sky.key === "night" ? .85 : 0} fill="#e9dcc3">
          <circle cx="35" cy="51" r="2" /><circle cx="92" cy="96" r="1.5" /><circle cx="118" cy="46" r="2.5" />
          <circle cx="172" cy="77" r="1.5" /><circle cx="254" cy="112" r="1.8" /><circle cx="192" cy="38" r="1.3" />
        </g>
        <g fill="none" stroke="#f4f0d8" strokeLinecap="round" opacity={sky.key === "day" || sky.key === "dawn" ? .72 : .22}>
          <path d="M31 94h58m-18 6h37m60 31h53m-35 7h61M34 55h31" />
          <path d="m130 75 6-3 6 3m-5 9 5-2 5 2" stroke="#476d72" opacity=".75" />
        </g>
        <path d="M10 245 104 128l44 56 21-17 79 98 40-75v145H10z" fill="#8ba39b" />
        <path d="m55 189 49-61 34 43-20-8-12 9-12-14z" fill="#d7dfce" />
        <path d="M10 281 75 210l46 41 75-80 89 91v73H10z" fill="#738d85" />
        <path d="m155 215 41-44 35 36-20-9-14 9-11-11z" fill="#c8d7c8" />
        <path d="M12 320c57-46 102-44 151-25 54 19 91 9 126-14v65H12z" fill="#59766c" />
        <path d="M17 330c60-30 97-31 145-16 48 14 77 14 123-1v24H17z" fill="#486758" />
        <g fill="#405e51">
          <path d="m47 302 10-29 10 29h-7v13h-6v-13zm23 3 7-23 9 23h-6v9h-5v-9zm166 8 9-31 12 31h-10v12h-5v-12zm22-1 7-21 8 21h-6v11h-5v-11z" />
        </g>
        <rect className="window-celestial" x="14" y="120" width="267" height="214" fill={sky.tint} opacity={sky.shade} />
        {sky.key === "rain" && <path className="window-rain" d="m31 30-31 91m71-66-34 95m63-123-40 121m61-53-46 127m80-175-39 126m86-142-42 129m76-116-32 97m53-34-40 122m-124-31-29 87m105-112-32 91m117-127-35 111" fill="none" stroke="#dce4d5" strokeOpacity=".52" strokeWidth="2" strokeDasharray="19 20" />}
      </g>
      <path d="M142 11h11v325h-11zM149 168h134v10H149z" fill="#e6e1cc" />
      <g className="window-sash" data-open={open}>
        <path d="M-3 14h134v320H-3z" fill="#b8cdd0" fillOpacity=".15" stroke="#e6e1cc" strokeWidth="9" />
        <path d="M-2 173h133" stroke="#e6e1cc" strokeWidth="10" />
        <path d="M1 17h125M1 168h125" stroke="#fff7df" strokeOpacity=".63" strokeWidth="2" />
      </g>
      <path d="M146 14v320M151 168h129" stroke="#fff7df" strokeOpacity=".63" strokeWidth="2" />
      <rect x="9" y="9" width="277" height="329" fill="none" stroke="#363f37" strokeOpacity=".64" strokeWidth="2" />
      <path d="M-7 338h309v9H-7z" fill="#777a65" />
      <path d="M-7 347h309v7H-7z" fill="#4a5549" />
      <SceneButton label={`Change the sky: ${sky.name}`} onPress={() => setSkyIndex((index) => (index + 1) % skies.length)}>
        <rect className="scene-hit" x="13" y="13" width="269" height="320" rx="2" />
      </SceneButton>
      <SceneButton label={open ? "Close the window" : "Open the window"} pressed={open} onPress={() => setOpen((previous) => !previous)}>
        <rect className="scene-hit" x="114" y="202" width="77" height="85" rx="6" />
        <rect x="137" y="228" width="23" height="37" rx="4" fill="#e5d3a9" stroke="#6c6c51" strokeWidth="2" />
        <path d={open ? "M148 247h15" : "M148 240v15"} stroke="#675c49" strokeWidth="5" strokeLinecap="round" />
      </SceneButton>
    </Fixture>
    </g>
  );
}

const rackUnits = Array.from({ length: 6 }, (_, index) => 35 + index * 31);

export function ServerRack() {
  return (
    <Fixture name="rack">
      <FixtureLabel x={95} y={-17}>{featuredProject.name.toUpperCase()} PROJECT</FixtureLabel>
      <ellipse cx="98" cy="255" rx="110" ry="13" fill="#423f31" opacity=".17" />
      <rect x="13" y="241" width="18" height="16" rx="3" fill="#303936" />
      <rect x="163" y="241" width="18" height="16" rx="3" fill="#303936" />
      <rect width="191" height="247" rx="10" fill="#303936" />
      <rect x="4" y="4" width="183" height="239" rx="8" fill="#414b45" stroke="#59675a" />
      <rect x="14" y="14" width="163" height="217" rx="5" fill="#333e38" stroke="#59665d" />
      <path d="M24 24h35m83 0h24" stroke="#78887d" strokeLinecap="round" strokeDasharray="2 4" />
      {rackUnits.map((y, index) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <rect x="23" width="145" height="23" rx="3" fill="#2d3733" stroke="#66766b" />
          <circle cx="36" cy="11.5" r="4.7" fill="#406447" />
          <circle cx="36" cy="11.5" r="3.3" fill={index === 4 ? "#c4a977" : "#a5bd89"} />
          <path d="M53 10h72m-72 4h46" fill="none" stroke="#748c82" strokeOpacity=".7" strokeLinecap="round" />
          <path d="M147 8v7m5-7v7m5-7v7" stroke="#63796b" strokeWidth="1.4" />
        </g>
      ))}
      <path d="M170 237h8" stroke="#8c9b88" strokeLinecap="round" />
    </Fixture>
  );
}

export function Plant() {
  const [blooms, setBlooms] = useState(false);
  return (
    <Fixture name="plant">
      <ellipse cx="47" cy="108" rx="42" ry="8" fill="#514638" opacity=".2" />
      <path d="M45 72Q45 31 26 15m22 53q6-34 21-47M44 69Q25 47 12 47m35 20q20-17 36-17M47 60l4-37" fill="none" stroke="#4a604d" strokeWidth="2.3" />
      <path d="M29 28Q9 30 8 9q24 0 21 19ZM51 29Q37 12 54 1q11 18-3 28ZM65 33q0-21 22-22-2 21-22 22ZM26 52Q10 62 0 43q17-5 26 9Zm35 4q11-17 29-7-9 17-29 7Z" fill="#6e8260" />
      <path d="M29 28 12 12m40 13 2-19m13 23 16-14M22 51 6 46m60 8 18-4" stroke="#a0a783" strokeOpacity=".8" strokeLinecap="round" />
      <path d="M19 72h56l-8 32q-20 10-39 0z" fill="#9d6550" />
      <path d="M27 81h45l-2 7H29z" fill="#815642" opacity=".55" />
      <ellipse cx="47" cy="71" rx="29" ry="7" fill="#ba8468" />
      <ellipse cx="47" cy="71" rx="23" ry="4" fill="#544a3e" />
      <path d="m47 67 1 6" stroke="#4a604d" strokeWidth="2.3" />
      {blooms && (
        <g data-plant-bloom="true">
          {flowers.map(([x, y, color]) => (
            <g key={color} transform={`translate(${x} ${y})`}>
              <g className="plant-flower" fill={color}>
                <circle cy="-7" r="5" /><circle cx="7" cy="-2" r="5" />
                <circle cx="4" cy="6" r="5" /><circle cx="-4" cy="6" r="5" /><circle cx="-7" cy="-2" r="5" />
                <circle r="4" fill="#f1d8a2" />
              </g>
            </g>
          ))}
        </g>
      )}
      <SceneButton label="Bloom the plant" onPress={() => setBlooms((previous) => !previous)} pressed={blooms}>
        <rect className="scene-hit" x="-3" y="-10" width="97" height="122" rx="10" />
      </SceneButton>
    </Fixture>
  );
}
