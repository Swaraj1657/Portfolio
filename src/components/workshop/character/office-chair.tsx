import type { AvatarPose } from "../../../config/avatar";

export function ChairBase() {
  return (
    <>
      <ellipse data-layer="ground-shadow" cx="1" cy="200" rx="102" ry="12" fill="#413d31" opacity=".26" />
      <g data-layer="chair-base">
        <path d="M0 97v86m0-2-58 14m58-14 58 14m-58-14v22m0-22-26 9m26-9 26 9" fill="none" stroke="#353d37" strokeWidth="8" strokeLinecap="round" />
        <path d="M0 142v36m1 6 53 13m-57-13-53 13" stroke="#657368" strokeWidth="2.5" strokeLinecap="round" />
        <g data-layer="wheels" fill="#303936" stroke="#566157" strokeWidth="1.5">
          <rect x="-68" y="193" width="16" height="12" rx="4" /><rect x="52" y="193" width="16" height="12" rx="4" />
          <rect x="-7" y="201" width="14" height="12" rx="4" /><rect x="-32" y="188" width="12" height="9" rx="3" /><rect x="20" y="188" width="12" height="9" rx="3" />
        </g>
      </g>
    </>
  );
}

export function ChairSeat() {
  return (
    <g data-layer="chair-seat">
      <path d="M-59 62h118q18 0 18 17v16q0 11-15 13H-62q-15-2-15-13V79q0-17 18-17Z" fill="#35413b" stroke="#4e5b51" strokeWidth="3" />
      <path d="M-60 101q31 6 60 6t60-6" fill="none" stroke="#68776a" strokeOpacity=".55" strokeWidth="2" />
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
      <path d="M-61-47Q-59-70-36-71h72q23 1 25 24l-5 117H-56z" fill="#353f39" stroke="#53665a" strokeWidth="3" />
      <path d="M-51-42q1-17 18-17h66q17 0 18 17l-4 97h-94z" fill="#46544a" />
      <path d="M-54-31v58m108-58v58" opacity=".65" stroke="#7d8e7e" strokeWidth="2" strokeLinecap="round" />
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
