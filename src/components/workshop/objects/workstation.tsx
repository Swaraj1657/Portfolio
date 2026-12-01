import { room } from "../../../config/scene";
import { Fixture } from "../scene/fixture";

export function WoodenDesk() {
  const [, , width] = room.fixtures.desk;

  return (
    <Fixture name="desk">
      <g fill="#4e4535" opacity=".18">
        <ellipse cx="44" cy="204" rx="38" ry="9" />
        <ellipse cx="576" cy="204" rx="37" ry="9" />
      </g>
      <path d="M33 21h29v180H33zm526 0h29v180h-29z" fill="#725a43" />
      <path d="M33 26h7v175h-7zm526 0h7v175h-7z" fill="#9b7a56" />
      <path d="M40 21h541v23H40z" fill="#6c503a" />
      <path d="M45 41h529" stroke="#a07c54" strokeOpacity=".58" />
      <rect width={width} height="27" rx="5" fill="#806046" />
      <path d="M6 1h608q5 0 5 5v2H1V6q0-5 5-5Z" fill="#ad8660" />
      <path d="M14 14h201m-187 5h56m200-4h93m70 0h155m-94 5h20" stroke="#b48f68" strokeOpacity=".46" strokeLinecap="round" />
      <path d="M32 24h555" stroke="#5f4936" strokeOpacity=".55" />
      <circle cx="48" cy="34" r="2.1" fill="#b09571" />
      <circle cx="575" cy="34" r="2.1" fill="#b09571" />
    </Fixture>
  );
}

export function Monitor({ id }: { id: string }) {
  const [, , width, height] = room.fixtures.monitor;

  return (
    <Fixture name="monitor">
      <defs>
        <linearGradient id={`${id}-screen`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#d8e2c4" />
          <stop offset="1" stopColor="#b9cda8" />
        </linearGradient>
        <pattern id={`${id}-scanlines`} width="3" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 .5h3" stroke="#52694d" strokeOpacity=".1" />
        </pattern>
      </defs>
      <path d="M151 174h43v26h-43z" fill="#414b40" />
      <path d="M143 197h62l18 12H126z" fill="#303936" />
      <rect x="-8" y="-7" width="361" height="194" rx="16" fill="#cbd8b7" opacity=".58" />
      <rect x="4" y="6" width={width} height={height} rx="13" fill="#4c5342" opacity=".23" />
      <rect width={width} height={height} rx="12" fill="#303936" stroke="#546257" strokeWidth="2" />
      <path d="M12 2h319a12 12 0 0 1 12 12v2H2v-2A12 12 0 0 1 12 2Z" fill="#48534a" />
      <rect x="13" y="13" width="319" height="147" rx="4" fill={`url(#${id}-screen)`} />
      <path d="M17 13h311a4 4 0 0 1 4 4v24H13V17a4 4 0 0 1 4-4Z" fill="#abc19f" />
      <path d="M13 41h319M46 41v119" stroke="#83997c" strokeOpacity=".64" />
      <rect x="13" y="13" width="319" height="147" rx="4" fill={`url(#${id}-scanlines)`} />
      <g fill="#567156">
        <circle cx="26" cy="27" r="2.7" /><circle cx="35" cy="27" r="2.7" /><circle cx="44" cy="27" r="2.7" />
      </g>
      <text x="60" y="31" className="monitor-title">workshop / main.go</text>
      <g strokeLinecap="round" strokeWidth="3.2">
        <path d="M26 53h7m-7 14h7m-7 14h7m-7 14h7m-7 14h7m-7 14h7m-7 14h7" stroke="#879d7e" strokeWidth="1.7" />
        <path d="M60 54h37m-37 14h22m-22 27h49m-38 14h25m-25 14h72m-83 14h13" stroke="#4e745e" />
        <path d="M103 54h64M87 68h51m-24 27h31m-42 14h86m-34 14h53" stroke="#648869" />
        <path d="M147 68h38m-33 27h28m34 28h39" stroke="#8a7950" />
        <path d="M265 55h46m-41 7h41m-31 7h31m-39 7h39m-38 7h38m-29 7h29" stroke="#819877" strokeWidth="1.2" />
      </g>
      <path d="M18 17v139" stroke="#e2eacf" strokeOpacity=".7" />
      <path d="M138 171h67" stroke="#586357" strokeLinecap="round" />
      <circle cx="320" cy="171" r="2.6" fill="#a4bb86" />
    </Fixture>
  );
}

export function Keyboard() {
  return (
    <Fixture name="keyboard">
      <path d="M9 0h144l8 12v4H0v-4z" fill="#39443d" />
      <path d="M10 0h143l6 11H2z" fill="#bdbdb0" />
      <path d="M13 3h134M9 7h143" stroke="#5b685d" strokeWidth="2.5" strokeDasharray="6 3" />
      <path d="M53 10h57" stroke="#e4e1d0" strokeWidth="1.7" strokeLinecap="round" />
    </Fixture>
  );
}

export function Mouse() {
  return (
    <Fixture name="mouse">
      <path d="M16 4q6-9 25-15" fill="none" stroke="#655846" strokeWidth="1.4" />
      <path d="M1 12C1 5 10 0 18 0s16 5 16 12v5H1z" fill="#475349" />
      <path d="M1 12C1 5 10 0 18 0s16 5 16 12z" fill="#7e8979" />
      <path d="M18 0v7M7 8h22" stroke="#4d594b" strokeWidth="1.2" />
    </Fixture>
  );
}

export function DeskLamp() {
  return (
    <Fixture name="lamp">
      <path d="m44 51 48-4 93 115H15z" fill="#f0d38e" opacity=".17" />
      <path d="M31 153 17 103l28-62" fill="none" stroke="#465047" strokeWidth="8" strokeLinejoin="round" />
      <path d="M35 153 23 103l27-60" fill="none" stroke="#75816d" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="20" cy="103" r="7" fill="#536357" stroke="#39433b" strokeWidth="2" />
      <path d="M6 161v-6q0-5 8-6h33q8 1 8 6v6z" fill="#49564d" />
      <path d="M35 47q-4-11 6-26l5-8q7-12 19-10l13 2q11 2 14 12l7 20z" fill="#516858" stroke="#3f5549" strokeWidth="2" />
      <path d="M40 36 93 24l5 10-59 14z" fill="#738674" />
      <ellipse cx="69" cy="43" rx="31" ry="7" transform="rotate(-11 69 43)" fill="#415549" />
      <ellipse cx="69" cy="44" rx="26" ry="4" transform="rotate(-11 69 44)" fill="#edda9d" />
    </Fixture>
  );
}

export function ResumeFolder() {
  return (
    <Fixture name="folder">
      <g transform="rotate(8)">
        <path d="M0 8h21l5-6h34l9 17H10z" fill="#9c805c" />
        <path d="M5 7h51l6 10H11z" fill="#e9e2ce" />
        <path d="M8 13h60l-4 10H11z" fill="#c2a671" stroke="#9a8058" />
      </g>
    </Fixture>
  );
}

export function Notebook() {
  return (
    <Fixture name="notebook">
      <g transform="rotate(-9 36 14)">
        <path d="M0 0h57l15 23H13z" fill="#815c48" />
        <path d="M5 0h52l13 20H15z" fill="#d9c797" stroke="#9e8b60" />
        <path d="M16 6h25m-22 5h30m-26 5h16" stroke="#8d7a59" strokeOpacity=".77" strokeLinecap="round" />
        <path d="M3 2l12 18" stroke="#634d3b" strokeWidth="4" strokeDasharray="1 4" />
      </g>
    </Fixture>
  );
}

export function RubberDuck() {
  return (
    <Fixture name="duck">
      <path d="M0 22q2-3 9-2c-3-10 0-15 8-16 7-1 12 5 10 12l3 6q-2 8-16 8Q3 30 0 22Z" fill="#cfa95a" />
      <path d="m23 13 8 3-8 4z" fill="#a66947" />
      <path d="M7 23q5 3 12-1" fill="none" stroke="#a58649" strokeLinecap="round" />
      <circle cx="20" cy="11" r="1.4" fill="#413e30" />
    </Fixture>
  );
}

export function CoffeeMug() {
  return (
    <Fixture name="mug">
      <path d="M34 13h8c15 0 12 23-5 25h-3" fill="none" stroke="#728171" strokeWidth="6" />
      <path d="M16-6q-8-8-1-17m9 14q7-9 1-18" stroke="#847d69" strokeOpacity=".6" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M0 10h38v31q0 6-7 6H7q-7 0-7-6z" fill="#768473" />
      <path d="M2 15h5v27q-1 3 4 5H7q-5 0-5-6z" fill="#9aa48f" opacity=".58" />
      <ellipse cx="19" cy="10" rx="19" ry="5.5" fill="#a2a992" />
      <ellipse cx="19" cy="11" rx="15" ry="2.9" fill="#634c39" />
      <path d="m12 26 5 4-5 4m8 0h6" stroke="#d2d8bd" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Fixture>
  );
}

export function Workstation({ id }: { id: string }) {
  return (
    <g data-layer="workstation">
      <WoodenDesk />
      <DeskLamp />
      <Monitor id={id} />
      <Keyboard />
      <Mouse />
      <ResumeFolder />
      <Notebook />
      <RubberDuck />
      <CoffeeMug />
    </g>
  );
}
