import { room } from "../../../config/scene";
import { Fixture, FixtureLabel } from "../scene/fixture";
import { BoardInk } from "./board-ink";

const diagramNodes = [
  { x: 31, y: 63, label: "BROWSER", detail: "Split into chunks" },
  { x: 204, y: 63, label: "SPRING BOOT", detail: "JWT + upload API" },
  { x: 376, y: 63, label: "JAVA NIO", detail: "Merge on disk" },
  { x: 204, y: 136, label: "MYSQL", detail: "Record file metadata" },
];

export function ArchitectureBoard() {
  const [, , width, height] = room.fixtures.board;

  return (
    <Fixture name="board">
      <FixtureLabel x={width / 2} y={-20}>SKYLOCK SERVER · ARCHITECTURE</FixtureLabel>
      <rect x="5" y="7" width={width} height={height} rx="7" fill="#544b3d" opacity=".15" />
      <rect width={width} height={height} rx="6" fill="#797565" />
      <rect x="9" y="9" width={width - 18} height={height - 18} rx="2" fill="#f4f1e7" stroke="#b7b0a0" />
      <text x="31" y="36" className="diagram-label">THE UPLOAD PATH</text>
      <path d="M173 84h31m142 0h30m71 21v52H347M196 78l6 6-6 6m172-12 6 6-6 6m-14 61-7 6 7 6" fill="none" stroke="#7596a2" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {diagramNodes.map(({ x, y, label, detail }) => (
        <g key={label}>
          <rect x={x} y={y} width="142" height="42" rx="5" fill={label === "MYSQL" ? "#edf0df" : "#e9eeeb"} stroke="#7596a2" strokeWidth="2" />
          <text x={x + 71} y={y + 17} textAnchor="middle" className="diagram-label">{label}</text>
          <text x={x + 71} y={y + 32} textAnchor="middle" className="board-diagram-caption">{detail}</text>
        </g>
      ))}
      <text x="433" y="178" textAnchor="middle" className="board-diagram-caption">after file verification</text>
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
      <a className="board-project-link" href="/projects/skylock" aria-label="Open SkyLock architecture case study">
        <rect x="379" y="18" width="139" height="26" rx="5" />
        <text x="449" y="35" textAnchor="middle" className="diagram-label">CASE STUDY</text>
      </a>
    </Fixture>
  );
}
