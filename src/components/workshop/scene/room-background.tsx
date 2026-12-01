import { room, roomBackdrop } from "../../../config/scene";

const joints = [
  [102, 392, 662, 967, 1238],
  [234, 502, 794, 1091, 1350],
  [40, 332, 613, 903, 1184],
  [164, 436, 718, 1026, 1320],
  [76, 301, 556, 839, 1117, 1404],
  [135, 424, 685, 989, 1266],
  [256, 536, 810, 1095, 1381],
];
const floorLines = [625, 646, 672, 701, 733, 769, 809, room.height];
const floorOffsets = [-2, -1, 0, 1, 2].map((position) => position * room.width);

export function RoomBackground({ id }: { id: string }) {
  return (
    <g data-layer="wall">
      <defs>
        <linearGradient id={`${id}-wall`} x2="0" y2="1">
          <stop stopColor="#e8e4d8" />
          <stop offset="1" stopColor="#d9d2c2" />
        </linearGradient>
        <radialGradient id={`${id}-light`} gradientUnits="userSpaceOnUse" cx="403" cy="34" r="1224">
          <stop stopColor="#fff7df" stopOpacity=".62" />
          <stop offset="1" stopColor="#fff7df" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-plaster`} width="29" height="23" patternUnits="userSpaceOnUse">
          <path d="M1 8h2m11 10h1m10-15h2M7 22h1m11-9h1" stroke="#746958" strokeOpacity=".19" />
        </pattern>
      </defs>
      <rect {...roomBackdrop} height={room.floorStart} fill={`url(#${id}-wall)`} />
      <rect {...roomBackdrop} height={room.floorStart} fill={`url(#${id}-light)`} />
      <rect {...roomBackdrop} height={room.floorStart} fill={`url(#${id}-plaster)`} opacity=".42" />
      <rect {...roomBackdrop} y="605" height="20" fill="#a99b82" />
      <path d={`M${roomBackdrop.x} 606h${roomBackdrop.width}m-${roomBackdrop.width} 16h${roomBackdrop.width}`} fill="none" stroke="#c5b99f" strokeWidth="3" />
    </g>
  );
}

export function WoodenFloor({ id }: { id: string }) {
  return (
    <g data-layer="floor">
      <defs>
        <linearGradient id={`${id}-floor`} x2="0" y2="1">
          <stop stopColor="#b5a68c" />
          <stop offset="1" stopColor="#a89274" />
        </linearGradient>
      </defs>
      <rect {...roomBackdrop} y={floorLines[0]} height={room.height - floorLines[0]} fill={`url(#${id}-floor)`} />
      {joints.map((row, index) => (
        <g key={floorLines[index]} transform={`translate(0 ${floorLines[index]})`}>
          <path d={`M${roomBackdrop.x} 0h${roomBackdrop.width}`} stroke="#78674f" strokeOpacity=".43" />
          <path d={`M${roomBackdrop.x} 2h${roomBackdrop.width}`} stroke="#e1d2af" strokeOpacity=".33" />
          {floorOffsets.map((offset) => (
            <g key={offset} transform={`translate(${offset} 0)`}>
              <path d={row.map((x) => `M${x} 1v${floorLines[index + 1] - floorLines[index] - 1}`).join(" ")} stroke="#78674f" strokeOpacity=".37" />
              <path d="M64 11h68m205 3h36m109-3h119m295 3h39m265-3h25m104 2h40" stroke="#e0cda6" strokeOpacity=".26" strokeLinecap="round" />
            </g>
          ))}
        </g>
      ))}
      <path d="M566 694h356l43 100H520z" fill="#6b7562" opacity=".8" />
      <path d="M575 702h338l34 83H538z" fill="none" stroke="#b9b79d" strokeOpacity=".7" strokeWidth="2" />
      <path d="M568 716h353m-365 22h374m-384 24h395" stroke="#c4bea0" strokeOpacity=".21" strokeDasharray="2 5" />
    </g>
  );
}
