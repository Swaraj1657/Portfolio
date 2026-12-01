"use client";

import { gsap } from "gsap";
import { useEffect, useRef, useState, type RefObject } from "react";
import { avatarPoses, type AvatarPose } from "../../../config/avatar";
import { room } from "../../../config/scene";
import { dragStations, frontTravelY, stations, stationX, type StationId } from "../../../config/stations";

type ChairState = "typing" | "idle" | "turning" | "pushing" | "rolling" | "arriving" | "dragging";
type Position = { x: number; y: number };

const [homeX, homeY] = room.fixtures.avatar;

export function useChairMotion(viewport: RefObject<HTMLDivElement | null>) {
  const chairRef = useRef<SVGGElement>(null);
  const interacted = useRef(false);
  const position = useRef<Position>({ x: homeX, y: homeY });
  const roomSpread = useRef(0);
  const active = useRef<{ destination: StationId; timeline: gsap.core.Timeline; complete: () => void; after?: () => void } | null>(null);
  const [station, setStation] = useState<StationId | null>("desk");
  const [destination, setDestination] = useState<StationId | null>(null);
  const [motion, setMotion] = useState<ChairState>("typing");
  const [pose, setPose] = useState<AvatarPose>("back");

  function moveChair(point: Position) {
    position.current = point;
    chairRef.current?.setAttribute("transform", `translate(${point.x - homeX} ${point.y - homeY})`);
  }

  function clampChairX(x: number) {
    const inset = 116 - roomSpread.current;
    return Math.max(inset, Math.min(room.width - inset, x));
  }

  function setRoomSpread(spread: number) {
    if (roomSpread.current === spread) return;
    roomSpread.current = spread;
    if (active.current) return;
    if (station) {
      moveChair({ x: stationX(station, spread), y: stations[station].y });
    } else {
      moveChair({ ...position.current, x: clampChairX(position.current.x) });
    }
  }

  function followCenter(x: number) {
    const element = viewport.current;
    if (!element || element.scrollWidth <= element.clientWidth) return 0;
    const center = x * element.scrollWidth / room.width - element.clientWidth / 2;
    return Math.min(element.scrollWidth - element.clientWidth, Math.max(0, center));
  }

  function travel(next: StationId, after?: () => void) {
    interacted.current = true;
    if (active.current?.destination === next) {
      active.current.after = after;
      return;
    }

    active.current?.timeline.kill();
    active.current = null;
    const start = position.current;
    const end = stations[next];
    const startingScroll = viewport.current?.scrollLeft ?? 0;
    const dx = stationX(next, roomSpread.current) - start.x;
    const distance = Math.hypot(dx, end.y - start.y);
    const [boardX, , boardWidth] = room.fixtures.board;
    const cameraX = (endX: number) => next === "board" ? boardX + boardWidth / 2 : endX;

    function arrive(callback?: () => void) {
      const endX = stationX(next, roomSpread.current);
      moveChair({ x: endX, y: end.y });
      if (viewport.current) viewport.current.scrollLeft = followCenter(cameraX(endX));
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
          const endX = stationX(next, roomSpread.current);
          // Both Bézier control points stay in front of the desk's floor footprint.
          const y = inverse ** 3 * start.y + 3 * inverse * t * frontTravelY + t ** 3 * end.y;
          moveChair({ x: start.x + (endX - start.x) * t, y });
          if (viewport.current) viewport.current.scrollLeft = startingScroll + (followCenter(cameraX(endX)) - startingScroll) * t;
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

  function beginDrag() {
    interacted.current = true;
    active.current?.timeline.kill();
    active.current = null;
    setDestination(null);
    setStation(null);
    setMotion("dragging");
    return position.current.x;
  }

  function dragTo(x: number) {
    const clamped = clampChairX(x);
    if (Math.abs(clamped - position.current.x) >= 1) setPose(clamped > position.current.x ? "right" : "left");
    moveChair({ x: clamped, y: frontTravelY });
  }

  function settleDrag() {
    const releaseX = position.current.x;
    const distanceTo = (station: StationId) => Math.abs(stationX(station, roomSpread.current) - releaseX);
    const closest = dragStations.reduce((best, entry) => distanceTo(entry) < distanceTo(best) ? entry : best);
    if (distanceTo(closest) <= 47) {
      travel(closest);
    } else {
      setPose("lounge");
      setMotion("idle");
    }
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

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (interacted.current || document.hidden) return;
      setPose("lounge");
      setMotion("idle");
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 900);

    return () => window.clearTimeout(timer);
  }, []);

  function swivel() {
    interacted.current = true;
    if (active.current) return;
    const next = avatarPoses[(avatarPoses.indexOf(pose) + 1) % avatarPoses.length];
    setPose(next);
    setMotion(station === "desk" && next === "back" ? "typing" : "idle");
  }

  function faceVisitor() {
    if (active.current || motion === "dragging") return false;
    interacted.current = true;
    setPose("lounge");
    setMotion("idle");
    return true;
  }

  return { chairRef, station, destination, motion, pose, travel, skip, swivel, faceVisitor, beginDrag, dragTo, settleDrag, setRoomSpread };
}
