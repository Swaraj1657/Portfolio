import { Fixture, FixtureLabel } from "../scene/fixture";

function Trophy({ x, y, cup }: { x: number; y: number; cup: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M15 21H1q-1 26 24 30m33-30h14q1 26-24 30" fill="none" stroke="#a18a53" strokeWidth="6" strokeLinejoin="round" />
      <path d={cup} fill="#b7a36d" stroke="#a48e57" strokeWidth="1.5" />
      <path d="M26 19q0 18 6 22" fill="none" stroke="#e0cb97" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M32 52h9v18h-9zM22 69h29v7H22z" fill="#a58b56" />
      <rect x="16" y="74" width="41" height="8" rx="1.5" fill="#766248" />
      <path d="M29 78h15" stroke="#d0b977" strokeLinecap="round" />
    </g>
  );
}

export function TrophyShelf() {
  return (
    <Fixture name="trophies">
      <FixtureLabel x={139} y={-20}>ACHIEVEMENTS</FixtureLabel>
      <path d="M8 16h266v9H8zm4 170h260v10H12z" fill="#67503d" opacity=".16" />
      <path d="M0 0h279v15H0zm0 169h279v17H0z" fill="#806046" />
      <path d="M1 1h277m-277 169h277" stroke="#ad8862" strokeWidth="3" />
      <path d="M17 15h18v14H17zm227 0h18v14h-18zM17 186h18v13H17zm227 0h18v13h-18z" fill="#77624a" />
      <Trophy x={22} y={87} cup="M12 12h49v19c0 16-11 26-25 27C21 57 12 47 12 31Z" />
      <Trophy x={103} y={87} cup="M10 12h54l-5 22q-4 22-23 24-19-2-23-24z" />
      <Trophy x={184} y={87} cup="M14 12h46v23c0 14-10 22-23 23-14-1-23-9-23-23Z" />
    </Fixture>
  );
}

export function SatelliteDisplay() {
  return (
    <Fixture name="satellite">
      <FixtureLabel x={121.5} y={-19}>RESEARCH LAB</FixtureLabel>
      <rect x="5" y="7" width="243" height="145" rx="6" fill="#544b3d" opacity=".17" />
      <rect width="243" height="145" rx="6" fill="#43534d" />
      <rect x="6" y="6" width="231" height="133" rx="3" fill="#4c5d56" stroke="#68796f" />
      <g stroke="#a8b8a6" opacity=".23" fill="none">
        <circle cx="122" cy="72" r="53" />
        <circle cx="122" cy="72" r="59" strokeDasharray="2 5" />
        <path d="M16 72h212M122 15v114" strokeDasharray="3 5" />
        <path d="M25 21h18m-18 5h9m169 94h14m-8 5h8" strokeLinecap="round" />
      </g>
      <path d="M76 72h91M51 26v92m141-92v92" stroke="#a0afa4" strokeWidth="2" />
      {[16, 157].map((x) => (
        <g key={x} transform={`translate(${x} 50)`}>
          <rect width="70" height="44" rx="1.5" fill="#7999a8" stroke="#9bb2b5" />
          <path d="M5 7h60v30H5zM5 17h60M5 27h60M20 7v30M35 7v30M50 7v30" fill="none" stroke="#516f7e" strokeOpacity=".71" />
        </g>
      ))}
      <path d="M93 56h58v32H93z" fill="#dad5bc" stroke="#a8ac99" />
      <path d="M98 61h12v22H98z" fill="#afb29f" />
      <path d="M112 58v28m13-28v28" stroke="#c0c1ac" />
      <path d="m118 56 7-21m-6 51-5 15" stroke="#cccbb0" strokeWidth="2.3" />
      <path d="M117 39q13 5 19-4l-17-8q-5 4-2 12z" fill="#b5baa5" />
      <circle cx="138" cy="71" r="3" fill="#718979" />
      <g fill="#b6bfaa">
        <circle cx="12" cy="12" r="1.8" /><circle cx="231" cy="12" r="1.8" />
        <circle cx="12" cy="133" r="1.8" /><circle cx="231" cy="133" r="1.8" />
      </g>
    </Fixture>
  );
}

export function Telephone() {
  return (
    <Fixture name="telephone">
      <path d="M3 39 8 12h67l9 27z" fill="#414f45" />
      <path d="M12 18h60l6 16H7z" fill="#667667" />
      <path d="M16 27h3m4 0h3m4 0h3m-16 4h3m4 0h3m4 0h3" stroke="#d1cbb2" strokeWidth="2" strokeLinecap="round" />
      <rect x="50" y="25" width="19" height="7" rx="1" fill="#b7b8a0" />
      <path d="M4 20Q4 1 21 1h48q16 0 15 19l-2 6H70l-4-10H22l-5 10H6z" fill="#46564b" stroke="#3e4c43" />
      <path d="M15 8q4-3 10-3h40q8 0 10 4" fill="none" stroke="#788879" strokeWidth="2" strokeLinecap="round" />
      <path d="M83 23q15-3 6 6t4 8" fill="none" stroke="#4c554a" strokeWidth="2" />
    </Fixture>
  );
}

export function SideShelf() {
  return (
    <Fixture name="sideShelf">
      <path d="M20 13h20v15H20zm217 0h20v15h-20z" fill="#77624a" />
      <path d="M0 0h277v17H0z" fill="#806046" />
      <path d="M0 2h277" stroke="#ad8862" strokeWidth="3" />
      <g data-accessory="diary" transform="translate(29 -18)">
        <rect y="3" width="70" height="15" rx="2" fill="#896d58" />
        <path d="M6 7h62v8H6z" fill="#e3d6ba" />
        <path d="M9 10h55m-55 3h55" stroke="#b6a789" strokeWidth=".7" />
        <path d="M46 7h4v14l-2-2-2 2z" fill="#a16e57" />
      </g>
    </Fixture>
  );
}

export function Toolbox() {
  return (
    <Fixture name="toolbox">
      <ellipse cx="92" cy="120" rx="100" ry="9" fill="#4d4030" opacity=".2" />
      <path d="M58 32V10h68v22" fill="none" stroke="#5f5a4d" strokeWidth="7" strokeLinejoin="round" />
      <path d="M69 10h45" stroke="#82775f" strokeWidth="5" strokeLinecap="round" />
      <rect y="28" width="184" height="91" rx="8" fill="#9d6550" stroke="#8c5947" strokeWidth="1.3" />
      <path d="M8 29h168a7 7 0 0 1 7 7v28H1V36a7 7 0 0 1 7-7Z" fill="#aa735c" />
      <path d="M1 64h182m-168-29h153" stroke="#754b3c" strokeOpacity=".75" />
      <path d="M6 110h172" stroke="#b67d61" strokeOpacity=".7" />
      <rect x="78" y="58" width="28" height="19" rx="2" fill="#ceb284" stroke="#93764e" />
      <path d="M87 65h10" stroke="#f0d39a" strokeWidth="2" strokeLinecap="round" />
      <FixtureLabel x={92} y={148}>SKILLS</FixtureLabel>
    </Fixture>
  );
}

const books = [
  { x: 5, h: 39, w: 10, color: "#a17b5c" },
  { x: 15, h: 35, w: 8, color: "#718578" },
  { x: 23, h: 42, w: 11, color: "#788e94" },
  { x: 34, h: 32, w: 9, color: "#b3a475" },
  { x: 43, h: 36, w: 9, color: "#985e4e" },
];

export function SmallBookshelf() {
  return (
    <Fixture name="bookshelf">
      <ellipse cx="28" cy="121" rx="41" ry="7" fill="#4d4030" opacity=".16" />
      <path d="M0 0h57v116H0z" fill="#6f5944" />
      <path d="M4 6h49v48H4zm0 53h49v47H4z" fill="#514c3d" />
      {[51, 104].map((base) => (
        <g key={base}>
          {books.map(({ x, h, w, color }) => (
            <g key={x}>
              <rect x={x} y={base - h} width={w - 1} height={h} rx=".8" fill={color} />
              <path d={`M${x + 2} ${base - h + 7}h${w - 5}`} stroke="#e4d6b7" strokeOpacity=".59" />
            </g>
          ))}
        </g>
      ))}
      <path d="M0 0h57v5H0zm0 52h57v6H0zm0 53h57v8H0z" fill="#957858" />
    </Fixture>
  );
}

export function TrekkingBackpack() {
  return (
    <Fixture name="backpack">
      <ellipse cx="29" cy="75" rx="37" ry="7" fill="#4f4539" opacity=".21" />
      <path d="M21 24V13q0-8 9-8t10 8v11" fill="none" stroke="#484f42" strokeWidth="4" />
      <path d="M16 26Q1 42 3 63q1 11 11 9m32-47q13 18 13 38-1 10-11 9" fill="none" stroke="#535449" strokeWidth="5" />
      <path d="M8 35q0-19 21-20 22 0 24 23l2 28q0 11-12 11H16Q4 77 5 67z" fill="#697661" stroke="#4f5b4c" strokeWidth="2" />
      <path d="M9 37q1-18 20-20 19 1 22 19l-20 9z" fill="#859078" />
      <rect x="15" y="50" width="30" height="20" rx="5" fill="#76816a" stroke="#4f5b4c" />
      <path d="M31 32v17" stroke="#4f5b4c" strokeWidth="3" />
      <rect x="27" y="42" width="8" height="6" rx="1" fill="#a09875" />
    </Fixture>
  );
}
