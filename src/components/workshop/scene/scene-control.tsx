"use client";

import type { ReactNode } from "react";

type SceneButtonProps = {
  label: string;
  onPress: () => void;
  pressed?: boolean;
  children: ReactNode;
};

export function SceneButton({ label, onPress, pressed, children }: SceneButtonProps) {
  return (
    <g
      className="scene-button"
      role="button"
      aria-label={label}
      aria-pressed={pressed}
      tabIndex={0}
      onClick={onPress}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          if (!event.repeat) onPress();
        }
      }}
    >
      <title>{label}</title>
      {children}
    </g>
  );
}
