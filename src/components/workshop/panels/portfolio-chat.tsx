"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { ChatEvent, ChatMessage, PortfolioAnswer } from "../../../lib/portfolio-answers";
import { readLines } from "../../../lib/read-lines";
import { AnswerText } from "./answer-text";

const suggestions = [
  "Give me an overview of Swaraj’s work.",
  "How does SkyLock handle uploads?",
  "What did he do at Velorithm?",
  "Which certificates has he completed?",
];
const historyKey = "workshop.computer.v1";
type Turn = { question: string; answer?: PortfolioAnswer; draft?: string; message?: string };

export function PortfolioChat({ close }: { close: () => void }) {
  const [question, setQuestion] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [pending, setPending] = useState(false);
  const [ready, setReady] = useState(false);
  const request = useRef<AbortController | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const follow = useRef(true);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(window.sessionStorage.getItem(historyKey) ?? "[]");
      if (Array.isArray(saved)) setTurns(saved.slice(-12));
    } catch { /* the conversation still works without session storage */ }
    setReady(true);
    return () => request.current?.abort();
  }, []);

  useEffect(() => {
    if (log.current && follow.current) log.current.scrollTop = log.current.scrollHeight;
    if (!ready || pending) return;
    try { window.sessionStorage.setItem(historyKey, JSON.stringify(turns.filter(({ answer }) => answer).slice(-12))); } catch { /* keep session in memory */ }
  }, [turns, ready, pending]);

  function stop() {
    request.current?.abort();
    request.current = null;
    setPending(false);
    setTurns((current) => current.map((turn, index) => index === current.length - 1 && !turn.answer ? { ...turn, message: "Response stopped." } : turn));
  }

  function newChat() {
    stop();
    setTurns([]);
    setQuestion("");
    input.current?.focus();
  }

  async function ask(value: string) {
    const next = value.trim();
    if (!next || request.current) return;
    const controller = new AbortController();
    const history = turns.filter((turn) => turn.answer).slice(-3).flatMap(({ question: previous, answer }): ChatMessage[] => [
      { role: "user", content: previous }, { role: "assistant", content: answer?.text.slice(0, 850) ?? "" },
    ]);
    request.current = controller;
    follow.current = true;
    setQuestion("");
    setPending(true);
    setTurns((current) => [...current.slice(-11), { question: next }]);

    try {
      const response = await fetch("/api/portfolio-answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: next, history, stream: true }),
        signal: controller.signal,
      });
      if (!response.ok || !response.body) throw new Error();

      let receivedAnswer = false;
      let draft = "";
      for await (const line of readLines(response.body)) {
        if (!line || request.current !== controller) continue;
        const event = JSON.parse(line) as ChatEvent;
        if (event.type === "delta") {
          draft += event.text;
          const text = draft;
          setTurns((current) => [...current.slice(0, -1), { question: next, draft: text }]);
        } else {
          receivedAnswer = true;
          setTurns((current) => [...current.slice(0, -1), { question: next, answer: event.answer }]);
        }
      }
      if (!receivedAnswer) throw new Error();
    } catch {
      if (request.current === controller) setTurns((current) => [...current.slice(0, -1), { question: next, message: "The computer couldn’t finish. Try again." }]);
    } finally {
      if (request.current === controller) {
        request.current = null;
        setPending(false);
      }
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void ask(question);
  }

  return (
    <div className="pc-content">
      <div className="pc-toolbar">
        <p>Projects, experience, research, and credentials</p>
        <button type="button" className="room-action" onClick={newChat}>New chat</button>
      </div>
      <div
        className="pc-log"
        ref={log}
        role="log"
        aria-label="Portfolio conversation"
        aria-live={pending ? "off" : "polite"}
        onScroll={(event) => {
          const element = event.currentTarget;
          follow.current = element.scrollHeight - element.scrollTop - element.clientHeight < 50;
        }}
      >
        {turns.length === 0 && (
          <div className="pc-welcome">
            <h3>What would you like to know?</h3>
            <p>Ask in your own words. The guide uses Swaraj’s public work and links to the sources.</p>
            <div className="pc-suggestions" aria-label="Suggested questions">
              {suggestions.map((prompt) => <button key={prompt} type="button" onClick={() => { void ask(prompt); input.current?.focus(); }}>{prompt}</button>)}
            </div>
          </div>
        )}
        {turns.map((turn, index) => (
          <div className="pc-turn" key={index}>
            <div className="pc-question"><span className="pc-mode">You</span><p>{turn.question}</p></div>
            {turn.answer && (
              <div className="pc-answer">
                <span className="pc-mode">{turn.answer.mode === "model" ? "Workshop guide · Groq" : "Portfolio lookup"}</span>
                <AnswerText text={turn.answer.text} />
                {turn.answer.sources.length > 0 && <ul className="answer-sources" aria-label="Answer sources">{turn.answer.sources.map((source) => (
                  <li key={source.href}><a href={source.href} onClick={source.href.startsWith("#") ? close : undefined}>{source.title}</a></li>
                ))}</ul>}
              </div>
            )}
            {turn.draft && !turn.answer && <div className="pc-answer"><span className="pc-mode">Workshop guide</span><AnswerText text={turn.draft} /></div>}
            {turn.message && <p className="pc-status">{turn.message}</p>}
            {pending && index === turns.length - 1 && !turn.answer && !turn.draft && <p className="pc-status">Looking through the portfolio…</p>}
          </div>
        ))}
      </div>
      <p className="sr-only" role="status">{pending ? "Preparing an answer" : turns.at(-1)?.answer ? "Answer ready" : ""}</p>
      <form className="pc-composer" onSubmit={submit}>
        <label htmlFor="portfolio-question">Your question</label>
        <div className="pc-input-row">
          <textarea ref={input} id="portfolio-question" rows={2} maxLength={600} value={question} placeholder="Ask a question or follow up…" onChange={(event) => setQuestion(event.target.value)} onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              void ask(question);
            }
          }} />
          {pending ? <button type="button" className="room-action" onClick={stop}>Stop</button> : <button type="submit" className="portfolio-primary" disabled={!question.trim()}>Send</button>}
        </div>
      </form>
    </div>
  );
}
