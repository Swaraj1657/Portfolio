import type { AvatarPose } from "../../../config/avatar";

export function AvatarLegs({ pose }: { pose: AvatarPose }) {
  const back = pose === "back";
  const side = pose === "left" || pose === "right";
  return (
    <g data-layer="legs" transform={side ? "translate(13 0) skewX(6)" : undefined}>
      <path data-layer="left-leg" d={back ? "M-52 72-15 78l-4 51-31 42-26-11 14-33z" : "M-48 71q22-7 40 5l-8 41-26 54-25-8 9-51z"} fill="var(--avatar-trousers)" />
      <path data-layer="right-leg" d={back ? "m19 77 35-6 10 48 15 43-25 12-31-42z" : "M7 76q19-12 41-5l9 41 10 51-25 8-25-54z"} fill="var(--avatar-trousers)" />
      <path d="m-55 132-13 28m129-31 12 32" fill="none" stroke="#647167" strokeWidth="2" strokeLinecap="round" />
      <g data-layer="shoes">
        <path d={back
          ? "m-75 156 23 11-8 11-31 5q-9 0-9-8 0-6 9-8zm133 12 20-12 15 11q9 1 9 8 0 8-10 8l-28-5z"
          : "m-69 157 25 8 6 15q3 10-8 11l-32-1q-10-1-8-9 5-12 17-24zm112 8 25-8q15 10 19 24 2 8-8 9l-33 1q-11-1-8-11z"}
        fill="#36433c" />
        <path d={back ? "M-98 179q12 2 32-4m134 0q14 5 32 4" : "M-84 186q18 4 42 1m84 0q24 3 41-1"} fill="none" stroke="#b3b5a3" strokeWidth="2.5" strokeLinecap="round" />
        <path d={back ? "m-82 168 8 3m150-3 8-2" : "m-68 172 14 3m-17 3 13 3m111-6 14-3m-10 9 13-3"} stroke="#819183" strokeWidth="2" strokeLinecap="round" />
      </g>
    </g>
  );
}

export function AvatarHoodie({ pose }: { pose: AvatarPose }) {
  const back = pose === "back";
  const side = pose === "left" || pose === "right";

  return (
    <g data-layer="hoodie" transform={side ? "translate(6 0) skewX(5)" : undefined}>
      {[-1, 1].map((direction) => (
        <g key={direction} transform={`scale(${-direction} 1)`}>
          <path data-layer={direction === -1 ? "left-upper-arm" : "right-upper-arm"} d="M-49-36q-15 2-26 22-10 20-4 39 4 8 14 5l23-27z" fill="var(--avatar-hoodie)" stroke="var(--avatar-hoodie-shadow)" strokeWidth="2" />
          {back && <path data-layer={direction === -1 ? "left-forearm" : "right-forearm"} d="M-77 23q-14-14-12-53 1-13 8-12l12 4q5 24 11 38z" fill="var(--avatar-hoodie)" stroke="var(--avatar-hoodie-shadow)" strokeWidth="2" />}
          {back && <path data-layer="hand" d="M-88-39q-5-10 0-15 7-4 16 0l4 10-2 7z" fill="var(--avatar-skin)" />}
        </g>
      ))}
      <g data-layer="torso">
        <path d="M-20-55q-25 5-39 19-9 16-4 36l9 54Q-30 80 0 75q30 5 54-21l9-54q5-20-4-36-14-14-39-19z" fill="var(--avatar-hoodie)" stroke="var(--avatar-hoodie-shadow)" strokeWidth="2.4" />
        <path d="M-58-28q8-15 34-20m82 20q-8-15-34-20" fill="none" stroke="var(--avatar-hoodie-light)" strokeWidth="2.1" strokeLinecap="round" />
        {back ? (
          <>
            <path d="M-38-46q0-13 19-17h38q19 4 19 17l-8 26Q17-9 0-8q-17-1-30-12z" fill="var(--avatar-hoodie-shadow)" />
            <path d="M-26-45q6 15 26 25 20-10 26-25m-26 25v8" fill="none" stroke="var(--avatar-hoodie-light)" strokeWidth="1.8" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M-34-47q11 20 34 22 23-2 34-22l-8-7q-9 11-26 12-17-1-26-12z" fill="var(--avatar-hoodie-shadow)" />
            <path d="M-13-34-16-13m28-21 5 24m-46 61 10-15h38l10 15" fill="none" stroke="var(--avatar-hoodie-light)" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
      </g>
      {!back && [-1, 1].map((direction) => (
        <g key={direction} transform={`scale(${-direction} 1)`}>
          <path data-layer={direction === -1 ? "left-forearm" : "right-forearm"} d="M-79 18q4-9 16-4l31 28-8 15q-24-8-39-24z" fill="var(--avatar-hoodie)" stroke="var(--avatar-hoodie-shadow)" strokeWidth="2" />
          <path data-layer="hand" d="M-41 54q0-11 9-13 14 2 19 9 2 4-3 6l-16 3z" fill="var(--avatar-skin)" />
        </g>
      ))}
    </g>
  );
}
