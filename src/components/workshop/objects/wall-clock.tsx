"use client";

import { useEffect, useState } from "react";
import { Fixture } from "../scene/fixture";

export function WallClock() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    function update() {
      clearTimeout(timer);
      if (document.hidden) return;
      const now = new Date();
      setTime(now);
      timer = setTimeout(update, 1000 - now.getMilliseconds());
    }

    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const seconds = time?.getSeconds() ?? 0;
  const minutes = time?.getMinutes() ?? 10;
  const hours = time?.getHours() ?? 10;

  return (
    <Fixture name="clock">
      <g role="img" aria-label={time ? `Local time ${time.toLocaleTimeString()}` : "Workshop clock"}>
        <circle cx="28" cy="29" r="26" fill="#544b3d" opacity=".16" />
        <circle cx="26" cy="26" r="25" fill="#806f56" />
        <circle cx="26" cy="26" r="21" fill="#efebdb" />
        {Array.from({ length: 12 }, (_, tick) => (
          <path key={tick} d={tick % 3 === 0 ? "M26 9v3" : "M26 9.5v1.2"} transform={`rotate(${tick * 30} 26 26)`} stroke="#847a62" strokeLinecap="round" />
        ))}
        <path d="M26 26v-9" stroke="#3d4940" strokeWidth="2.3" strokeLinecap="round" transform={`rotate(${hours * 30 + minutes / 2} 26 26)`} />
        <path d="M26 26V12" stroke="#3d4940" strokeWidth="1.8" strokeLinecap="round" transform={`rotate(${minutes * 6 + seconds / 10} 26 26)`} />
        <path data-clock-seconds="true" d="M26 29V11" stroke="#9b5d4b" strokeWidth=".9" strokeLinecap="round" transform={`rotate(${seconds * 6} 26 26)`} />
        <circle cx="26" cy="26" r="1.9" fill="#91634d" />
      </g>
    </Fixture>
  );
}
