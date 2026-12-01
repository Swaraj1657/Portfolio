"use client";

import { useEffect, useState } from "react";
import { room } from "../../../config/scene";
import { Fixture, FixtureLabel } from "../scene/fixture";
import { useTapActivation } from "../scene/tap-activation";
import { useWorkshop } from "../scene/workshop-context";
import { BoardInk } from "./board-ink";
import { bubbleSortFrames, initialValues, shuffleValues } from "./bubble-sort";

const firstSort = bubbleSortFrames(initialValues);
const baseline = 163;
const stepDuration = 300;

export function DeveloperBoard() {
  const [, , width, height] = room.fixtures.board;
  const { showBoard, setBoardFocus } = useWorkshop();
  const activate = useTapActivation();
  const [frames, setFrames] = useState(firstSort);
  const [cursor, setCursor] = useState(0);
  const [playing, setPlaying] = useState(false);
  const frame = frames[cursor];
  const done = frame.phase === "done";
  const running = playing && !done;
  const focus = frame.pair ? frame.values.indexOf(frame.pair[0]) + frame.values.indexOf(frame.pair[1]) : 0;

  useEffect(() => {
    setFrames((current) => current === firstSort ? bubbleSortFrames(shuffleValues()) : current);
  }, []);

  useEffect(() => {
    setBoardFocus(running ? (focus - 7) * 1.05 : null);
  }, [focus, running, setBoardFocus]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setCursor((index) => Math.min(index + 1, frames.length - 1));
    }, stepDuration);
    return () => window.clearInterval(timer);
  }, [frames.length, running]);

  function toggleRun() {
    if (running) {
      setPlaying(false);
      return;
    }
    if (done) setCursor(0);
    setPlaying(true);
    showBoard(false);
  }

  function step() {
    setPlaying(false);
    setCursor((index) => Math.min(index + 1, frames.length - 1));
    if (cursor === 0) showBoard();
  }

  function shuffle() {
    setPlaying(false);
    setCursor(0);
    setFrames(bubbleSortFrames(shuffleValues()));
  }

  return (
    <Fixture name="board">
      <FixtureLabel x={width / 2} y={-20}>ALGORITHM LAB</FixtureLabel>
      <rect x="5" y="7" width={width} height={height} rx="7" fill="#544b3d" opacity=".15" />
      <rect width={width} height={height} rx="6" fill="#736e5e" />
      <rect x="9" y="9" width={width - 18} height={height - 18} rx="2" fill="#333f38" stroke="#aaa18b" />
      <g className="sort-board-chart" pointerEvents="none" data-sort-phase={frame.phase}>
        <text className="sort-board-title" x="30" y="37">BUBBLE SORT</text>
        {[72, 102, 132].map((y) => <path key={y} d={`M30 ${y}h491`} stroke="#687969" strokeDasharray="3 6" />)}
        <path d={`M30 ${baseline}h491`} stroke="#a9b69c" strokeWidth="1.5" />
        {frame.values.map((value, index) => {
          const barHeight = value * 10;
          const highlight = frame.pair?.includes(value) ? frame.phase : index >= frame.sortedFrom ? "sorted" : undefined;
          return (
            <g key={value} className="sort-board-bar" data-value={value} data-highlight={highlight} style={{ transform: `translateX(${40 + index * 60}px)` }}>
              <rect y={baseline - barHeight} width="48" height={barHeight} rx="5" />
              <text x="24" y={baseline - barHeight - 6} textAnchor="middle">{value}</text>
            </g>
          );
        })}
        <text className="sort-board-caption" x="30" y="183">{frame.caption}</text>
        <text className="sort-board-caption" x="520" y="183" textAnchor="end">Step {cursor} / {frames.length - 1}</text>
      </g>
      <path d="M32 224h486v10H32z" fill="#aba595" />
      <path d="M32 232h486v4H32z" fill="#686354" />
      <path d="M57 222h29m8 0h22" stroke="#dfcf9e" strokeWidth="5" strokeLinecap="round" />
      <BoardInk />
      <foreignObject x="251" y="18" width="272" height="33">
        <div className="sort-board-actions">
          <button type="button" {...activate(shuffle)}>Shuffle</button>
          <button type="button" aria-label="Next sorting step" disabled={done || running} {...activate(step)}>Step</button>
          <button type="button" className="sort-run" {...activate(toggleRun)}>{running ? "Pause" : done ? "Replay" : "Run"}</button>
          <span className="sr-only" role="status">
            {running ? "Bubble sort running." : `${frame.caption} Numbers: ${frame.values.join(", ")}.`}
          </span>
        </div>
      </foreignObject>
    </Fixture>
  );
}
