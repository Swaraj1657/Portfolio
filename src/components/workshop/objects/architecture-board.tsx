import { room } from "../../../config/scene";
import { Fixture, FixtureLabel } from "../scene/fixture";
import { BoardInk } from "./board-ink";

const diagramNodes = [
  { x: 203, y: 41, label: "CLIENT" },
  { x: 47, y: 125, label: "API" },
  { x: 203, y: 125, label: "SERVICE" },
  { x: 359, y: 125, label: "STORAGE" },
];

export function ArchitectureBoard() {
  const [, , width, height] = room.fixtures.board;

  return (
    <Fixture name="board">
      <FixtureLabel x={width / 2} y={-20}>ARCHITECTURE</FixtureLabel>
      <rect x="5" y="7" width={width} height={height} rx="7" fill="#544b3d" opacity=".15" />
      <rect width={width} height={height} rx="6" fill="#797565" />
      <rect x="9" y="9" width={width - 18} height={height - 18} rx="2" fill="#f4f1e7" stroke="#b7b0a0" />
      <path d="M274 78v47m-156 0v-24h312v24" fill="none" stroke="#7596a2" strokeWidth="2.5" />
      <circle cx="274" cy="101" r="3.5" fill="#7596a2" />
      {diagramNodes.map(({ x, y, label }) => (
        <g key={label}>
          <rect x={x} y={y} width="142" height="40" rx="5" fill="#e9eeeb" stroke="#7596a2" strokeWidth="2.1" />
          <text x={x + 71} y={y + 25} textAnchor="middle" className="diagram-label">{label}</text>
        </g>
      ))}
      <path d="M48 184h58m-58 8h39m360-8h53m-30 8h30" stroke="#7596a2" strokeOpacity=".46" strokeLinecap="round" />
      <path d="M32 224h486v10H32z" fill="#aba595" />
      <path d="M32 232h486v4H32z" fill="#686354" />
      <g strokeWidth="5" strokeLinecap="round">
        <path d="M57 222h29" stroke="#49636a" />
        <path d="M94 222h22" stroke="#9a664f" />
      </g>
      <rect x="438" y="225" width="40" height="7" rx="3" fill="#736f5c" />
      <circle cx="17" cy="18" r="2.2" fill="#a7a391" />
      <circle cx="534" cy="18" r="2.2" fill="#a7a391" />
      <BoardInk />
    </Fixture>
  );
}

const notes = [
  { x: 926, y: 368, angle: 6, color: "#e7d39a", lines: ["TODO: Remove", "this TODO."] },
  { x: 968, y: 433, angle: -7, color: "#cad0af", lines: ["It works on", "my machine."] },
  { x: 430, y: 365, angle: -5, color: "#dcc5a4", lines: ["Never deploy", "on Friday."] },
  { x: 378, y: 441, angle: -4, color: "#ded7a9", lines: ["First make it work,", "then make it better."] },
];

export function StickyNotes() {
  return (
    <g data-layer="sticky-notes">
      {notes.map(({ x, y, angle, color, lines }) => (
        <g key={lines[0]} transform={`translate(${x} ${y}) rotate(${angle})`}>
          <path d="M2 4h99v49l-11 9H2z" fill="#5e5345" opacity=".15" />
          <path d="M0 0h99v49l-11 9H0z" fill={color} />
          <path d="M88 58v-9h11" fill="#7a654c" opacity=".16" />
          <path d="M2 8h95" stroke="#fff9df" strokeOpacity=".39" strokeWidth="5" />
          <text x="7" y="25" className="note-text">
            <tspan x="7">{lines[0]}</tspan><tspan x="7" dy="13">{lines[1]}</tspan>
          </text>
        </g>
      ))}
    </g>
  );
}
