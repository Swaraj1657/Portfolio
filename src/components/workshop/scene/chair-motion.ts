"use client";

import { gsap } from "gsap";
import { useEffect, useRef, useState, type RefObject } from "react";
import { avatarPoses, type AvatarPose } from "../../../config/avatar";
import { room } from "../../../config/scene";
import { frontTravelY, stations, type StationId } from "../../../config/stations";

type ChairState = "typing" | "idle" | "turning" | "pushing" | "rolling" | "arriving";
type Position = { x: number; y: number };

const [homeX, homeY] = room.fixtures.avatar;

export function useChairMotion(viewport: RefObject<HTMLDivElement | null>) {
  const chairRef = useRef<SVGGElement>(null);
  const position = useRef<Position>({ x: homeX, y: homeY });
  const active = useRef<{ destination: StationId; timeline: gsap.core.Timeline; complete: () => void; after?: () => void } | null>(null);
  const [station, setStation] = useState<StationId>("desk");
  const [destination, setDestination] = useState<StationId | null>(null);
  const [motion, setMotion] = useState<ChairState>("typing");
  const [pose, setPose] = useState<AvatarPose>("back");

  function moveChair(point: Position) {
    position.current = point;
    chairRef.current?.setAttribute("transform", `translate(${point.x - homeX} ${point.y - homeY})`);
  }

  function followCenter(x: number) {
    const element = viewport.current;
    if (!element || element.scrollWidth <= element.clientWidth) return 0;
    const center = x * element.scrollWidth / room.width - element.clientWidth / 2;
    return Math.min(element.scrollWidth - element.clientWidth, Math.max(0, center));
  }

  function travel(next: StationId, after?: () => void) {
    if (active.current?.destination === next) {
      active.current.after = after;
      return;
    }

    active.current?.timeline.kill();
    active.current = null;
    const start = position.current;
    const end = stations[next];
    const startingScroll = viewport.current?.scrollLeft ?? 0;
    const dx = end.x - start.x;
    const distance = Math.hypot(dx, end.y - start.y);

    function arrive(callback?: () => void) {
      moveChair(end);
      if (viewport.current) viewport.current.scrollLeft = followCenter(end.x);
      setPose(end.pose);
      setMotion(next === "desk" ? "typing" : "idle");
      setStation(next);
      setDestination(null);
      callback?.();
    }

    if (distance < 1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      arrive(after);
      return;
    }

    setDestination(next);
    setPose(Math.abs(dx) < 1 ? end.pose : dx > 0 ? "right" : "left");
    setMotion("turning");

    const driver = { progress: 0 };
    const duration = 0.45 + Math.min(0.48, distance / 900);
    const timeline = gsap.timeline({ paused: true });

    function complete() {
      const trip = active.current;
      if (trip?.timeline !== timeline) return;
      active.current = null;
      arrive(trip.after);
    }

    timeline
      .call(() => setMotion("pushing"), [], 0.14)
      .to(driver, {
        progress: 1,
        duration,
        ease: "power2.inOut",
        onStart: () => setMotion("rolling"),
        onUpdate: () => {
          const t = driver.progress;
          const inverse = 1 - t;
          // Both Bézier control points stay in front of the desk's floor footprint.
          const y = inverse ** 3 * start.y + 3 * inverse * t * frontTravelY + t ** 3 * end.y;
          moveChair({ x: start.x + dx * t, y });
          if (viewport.current) viewport.current.scrollLeft = startingScroll + (followCenter(end.x) - startingScroll) * t;
        },
      }, 0.28)
      .call(() => { setPose(end.pose); setMotion("arriving"); }, [], 0.28 + duration)
      .call(complete, [], 0.42 + duration);

    active.current = { destination: next, timeline, complete, after };
    if (!document.hidden) timeline.play();
  }

  function skip() {
    const trip = active.current;
    trip?.timeline.kill();
    trip?.complete();
  }

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduceMotion = () => { if (media.matches) skip(); };
    const syncVisibility = () => active.current?.timeline.paused(document.hidden);
    media.addEventListener("change", reduceMotion);
    document.addEventListener("visibilitychange", syncVisibility);

    return () => {
      media.removeEventListener("change", reduceMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
      active.current?.timeline.kill();
      active.current = null;
    };
  }, []);

  function swivel() {
    if (active.current) return;
    const next = avatarPoses[(avatarPoses.indexOf(pose) + 1) % avatarPoses.length];
    setPose(next);
    setMotion(station === "desk" && next === "back" ? "typing" : "idle");
  }

  return { chairRef, station, destination, motion, pose, travel, skip, swivel };
}
