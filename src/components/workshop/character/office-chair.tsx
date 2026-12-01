import type { AvatarPose } from "../../../config/avatar";

export function ChairBase() {
  return (
    <>
      <ellipse data-layer="ground-shadow" cx="1" cy="200" rx="102" ry="12" fill="#413d31" opacity=".26" />
      <g data-layer="hydraulic-support">
        <path d="M-10 100h20v39H-10z" fill="#3e4140" stroke="#222525" strokeWidth="2" />
        <path d="M-6 139H6v31H-6z" fill="#414541" stroke="#272b29" strokeWidth="2" />
        <path d="M-3 141v27" stroke="#70776f" strokeWidth="2" />
      </g>
      <g data-layer="chair-base">
        <path d="M0 170v13m0-2-58 14m58-14 58 14m-58-14v22m0-22-26 9m26-9 26 9" fill="none" stroke="#353d37" strokeWidth="8" strokeLinecap="round" />
        <path d="M1 184l53 13m-57-13-53 13" stroke="#657368" strokeWidth="2.5" strokeLinecap="round" />
        <g data-layer="wheels">
          {[[-60, 199, 1], [60, 199, 1], [0, 205, 1.15], [-26, 192, .73], [26, 192, .73]].map(([x, y, scale]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
              <g className="caster-wheel">
                <ellipse cx="-2.8" rx="9" ry="7.5" fill="#232526" stroke="#1e1e1d" strokeWidth="1.5" />
                <ellipse cx="2.5" rx="7.4" ry="7.3" fill="#42423a" stroke="#b2b779" strokeWidth="1.45" />
                <circle cx="2.5" r="2.6" fill="#2f302b" />
              </g>
            </g>
          ))}
        </g>
      </g>
    </>
  );
}

export function ChairSeat() {
  return (
    <g data-layer="chair-seat">
      <path data-layer="height-lever" d="M-15 104l-4 10-30 6-8 9m-3-1 4 3" fill="none" stroke="#2b2929" strokeWidth="5" strokeLinecap="round" />
      <path d="M-60 61h118q20 0 24 20v13q0 11-17 16H-63q-19-5-19-16V81q0-20 22-20Z" fill="#393431" stroke="#252424" strokeWidth="3" />
      <path d="M-62 97q34 6 64 6 33 0 66-7l2 6q-39 6-68 7-33 0-66-6z" fill="#594e46" />
      <path d="M-64 80q17-9 34-7h63q21-1 31 8" fill="none" stroke="#a0a372" strokeOpacity=".76" strokeWidth="1.4" strokeDasharray="3 2" />
    </g>
  );
}

export function ChairBackrest({ pose }: { pose: AvatarPose }) {
  if (pose === "back") {
    return (
      <g data-layer="chair-backrest">
        <path d="M-50 46q1-15 17-17h66q16 2 17 17l-4 48q-2 13-15 15h-62q-13-2-15-15z" fill="#333e39" stroke="#607366" strokeWidth="3" />
        <path d="M-39 56q0-13 13-13h52q13 0 13 13l-4 33q-1 8-10 8h-50q-9 0-10-8z" fill="#3e4a43" />
        <path d="M-32 90h64m-61-6h58" stroke="#627166" strokeOpacity=".7" strokeWidth="1.2" strokeDasharray="2 3" />
        <path d="M-7 59H7m-7-6v12" stroke="#a1b39a" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M-7 111H7v28H-7z" fill="#47544b" />
      </g>
    );
  }

  const side = pose === "left" || pose === "right";
  return (
    <g data-layer="chair-backrest" transform={side ? "translate(-22 0) rotate(-6 0 45)" : undefined}>
      <path d="M-53-91q8-24 40-24h27q31 1 40 26l9 43q2 12 11 23 14 24 3 45L61 73H-62l-13-51q-9-23 4-46 9-15 12-32z" fill="#302d2d" stroke="#252324" strokeWidth="4" />
      <path d="M-42-83q9-16 28-16h32q20 1 28 13l10 39q3 16 13 27l-15 53-3 30H-49l-9-48-8-34q12-14 14-31z" fill="#4b423e" />
      <path d="M-38-80q12-10 26-11h25q15 0 24 10l7 25-5 54-6 37h-69l-4-43-4-39z" fill="#282728" />
      <path d="M-46-81q3 25-17 60-8 16-3 37l12 40m100-136q-2 24 14 54 11 19 8 39L56 56" fill="none" stroke="#a1a66f" strokeWidth="1.4" strokeDasharray="3 2.6" strokeLinecap="round" />
    </g>
  );
}

export function ChairArmrests({ back }: { back: boolean }) {
  return (
    <g data-layer="chair-armrests" transform={back ? undefined : "translate(0 11)"}>
      <path d="M-46 31C-62 29-72 26-85 31m131 0c16-2 26-5 39 0" fill="none" stroke="#43534b" strokeWidth="12" strokeLinecap="round" />
      <path d="M-72 33v25m144-25v25" stroke="#405047" strokeWidth="7" strokeLinecap="round" />
      <path d="M-84 29q7-2 20 0m128 0q13-2 20 0" fill="none" stroke="#738373" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  );
}
