import type { AvatarPose } from "../../../config/avatar";

export function AvatarLegs({ pose }: { pose: AvatarPose }) {
  if (pose !== "back") {
    return (
      <g data-layer="legs" data-stance="profile">
        <path data-layer="right-leg" d="M-22 74q21-9 37-3l42 16q10 7 9 18l-16 67-24-2 8-57-45-8q-17-6-11-31z" fill="#2f2c2c" stroke="#252323" strokeWidth="2.6" />
        <path d="m27 164 23 4-1 12 14 5 13 1q5 1 5 7H23l1-13z" fill="#383734" stroke="#282727" strokeWidth="2" />
        <path d="M24 191h55" stroke="#b5a891" strokeWidth="2.8" strokeLinecap="round" />
        <path data-layer="left-leg" d="M-32 73q22-10 46 1l52 17q13 5 12 18l-11 70-24 1 5-61-56-12q-21-4-24-18z" fill="var(--avatar-trousers)" stroke="#292626" strokeWidth="2.8" />
        <path d="M-17 79 61 101q8 4 6 16l-9 47-9 7 6-54-64-18z" fill="#564b46" opacity=".71" />
        <path d="m-16 88 32 7-2 11-24-4z" fill="#48413d" stroke="#2c2927" strokeWidth="1.7" />
        <path d="m47 158 21 4-2 15-22 2z" fill="#45403b" stroke="#2c2927" strokeWidth="1.7" />
        <g data-layer="shoes">
          <path d="m45 175 20-1 6 11 22 5q6 2 6 9H41q-3-2-2-8z" fill="#4c463f" stroke="#2b2927" strokeWidth="2" />
          <path d="m60 177 10 9 15 3-11 6H53z" fill="#d7cbb4" />
          <path d="M42 196h55" stroke="#ece2c8" strokeWidth="3" strokeLinecap="round" />
          <path d="m65 183 8 2m-5 3 10 2" stroke="#ebe1c8" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </g>
    );
  }

  return (
    <g data-layer="legs" data-stance="back">
      {[-1, 1].map((direction) => (
        <g key={direction} transform={`scale(${direction} 1)`}>
          <path data-layer={direction === -1 ? "left-leg" : "right-leg"} d="M11 75q19-9 35-1l19 26q8 12 5 28l-8 54-24 1-3-53-21-22z" fill="var(--avatar-trousers)" stroke="#2a2727" strokeWidth="2.5" />
          <path d="M41 85q14 12 17 38l-3 43-10 4 2-43-12-32z" fill="#574f4a" />
          <path d="m38 171 24 1-2 11-21 1z" fill="#42403c" stroke="#292725" strokeWidth="1.5" />
          <g data-layer="shoes">
            <path d="m39 181 21 1q13 6 12 16-1 5-9 5H41q-12 0-10-6 0-9 8-16z" fill="#423e3a" stroke="#262825" strokeWidth="2.2" />
            <path d="M35 197q18 5 34 0" fill="none" stroke="#d3c5aa" strokeWidth="3" strokeLinecap="round" />
            <path d="m47 184 9 1 3 7-14-1z" fill="#a6ac6e" />
          </g>
        </g>
      ))}
    </g>
  );
}

export function AvatarHoodie({ pose, sipping = false }: { pose: AvatarPose; sipping?: boolean }) {
  if (pose !== "back") {
    return (
      <g data-layer="hoodie" data-body="profile">
        <path d="M26-39q22-5 37 16l11 46-10 15-26-22z" fill="#3b3534" stroke="#2c2827" strokeWidth="2.5" />
        <path data-layer="torso" d="M7-56q24-3 39 13 17 16 18 42l-4 33 6 35q-19 16-47 18l-50-7q-13-26-12-62l5-39q7-14 45-33z" fill="var(--avatar-hoodie)" stroke="var(--avatar-hoodie-shadow)" strokeWidth="3" />
        <path d="M-24-33q7-14 29-18l32 4-3 10 22 11-18 17-17-11Q4-26-24-33z" fill="#675b55" stroke="#372e2c" strokeWidth="2.1" />
        <path d="M7-40q13 11 29 14l-12 6-24-7zM25 34q13 10 34 12l3 16-41-8z" fill="var(--avatar-hoodie-shadow)" />
        <path d="M-15-19q-25 6-27 28-2 23 10 39l22-11-4-28 8-15z" fill="#514842" stroke="#322c2a" strokeWidth="2.5" />
        <path d="M-33 12q9 3 11 17m47-43 11 19" fill="none" stroke="var(--avatar-hoodie-light)" strokeWidth="2" strokeLinecap="round" />
        <path d="m48-5-3 3 3 3m7-8-3 9" fill="none" stroke="#a5b96c" strokeWidth="1.5" strokeLinecap="round" />
        {!sipping && (
          <g data-layer="left-forearm">
            <path d="M-26 34q9-6 19 4l39 14 22-4 5 12q-3 7-27 8L-11 61q-20-7-15-27z" fill="var(--avatar-hoodie)" stroke="#342d2a" strokeWidth="2.3" />
            <path d="m50 48 13-4 11 2 8 6-3 6-15 1-9 1z" fill="var(--avatar-skin)" stroke="#865c44" strokeWidth="1.6" />
          </g>
        )}
      </g>
    );
  }

  return (
    <g data-layer="hoodie" data-body="back">
      {[-1, 1].map((direction) => (
        <g key={direction} transform={`scale(${-direction} 1)`}>
          <path d="M-40-35q-18-8-28 7-10 17-12 46 5 12 17 14l16-8 8-24z" fill="var(--avatar-hoodie)" stroke="var(--avatar-hoodie-shadow)" strokeWidth="2.4" />
          <path data-layer={direction === -1 ? "left-forearm" : "right-forearm"} d="M-78 21q-10-15-9-40l2-25 14-2 9 7-2 26 10 31-13 11z" fill="#4c4542" stroke="#332d2b" strokeWidth="2.1" />
          <path data-layer="hand" d="M-85-43q-3-9 1-13 8-4 16 2l5 11-6 4z" fill="var(--avatar-skin)" />
        </g>
      ))}
      <g data-layer="torso">
        <path d="M-23-55q-24 3-37 18-10 19-5 43l9 47q13 22 56 24 43-2 56-24l9-47q5-24-5-43-13-15-37-18z" fill="var(--avatar-hoodie)" stroke="var(--avatar-hoodie-shadow)" strokeWidth="2.6" />
        <path d="M-59-28q11-15 35-20m83 20q-11-15-35-20M-51 20q2 19 13 29m88-31q-2 20-12 31" fill="none" stroke="var(--avatar-hoodie-light)" strokeWidth="2" strokeLinecap="round" />
        <path d="M-38-47q0-13 19-17h38q18 4 19 17l-8 22Q18-11 0-10q-18-1-30-15z" fill="var(--avatar-hoodie-shadow)" />
        <path d="M-29-44q10 12 29 18 19-6 29-18M0-26v15" fill="none" stroke="var(--avatar-hoodie-light)" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </g>
  );
}

export function CoffeeArm() {
  return (
    <g className="coffee-arm" data-layer="coffee-arm">
      <path d="M-22 34q1-8 13-12l44 4 24-28 19 12-20 34q-6 10-19 11l-48 2q-19 0-13-23z" fill="var(--avatar-hoodie)" stroke="#342d2a" strokeWidth="2.5" />
      <path d="m58 0 11-21 19-19 15-14 11 2 4 10-9 8-7 2-19 18-8 23z" fill="var(--avatar-skin)" stroke="#865c44" strokeWidth="2" />
      <path d="m103-51 7 3m-9 3 9 3" fill="none" stroke="#9b6c4d" strokeLinecap="round" strokeWidth="1.7" />
    </g>
  );
}
