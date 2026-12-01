"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { PortfolioAnswer } from "../../../lib/portfolio-answers";

const suggestions = ["How does SkyLock handle uploads?", "What did Swaraj work on at Velorithm?", "What is the SAR research about?"];

export function PortfolioChat({ close }: { close: () => void }) {
  const [question, setQuestion] = useState("");
  const [turns, setTurns] = useState<{ question: string; answer?: PortfolioAnswer; error?: string }[]>([]);
  const [pending, setPending] = useState(false);
  const request = useRef<AbortController | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [turns]);

  async function ask(value: string) {
    const next = value.trim();
    if (!next || request.current) return;
    const controller = new AbortController();
    request.current = controller;
    const previous = turns.at(-1)?.question;
    setQuestion("");
    setPending(true);
    setTurns((current) => [...current, { question: next }]);

    try {
      const response = await fetch("/api/portfolio-answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: next, previous }),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error();
      const answer = await response.json() as PortfolioAnswer;
      setTurns((current) => [...current.slice(0, -1), { question: next, answer }]);
    } catch {
      if (!controller.signal.aborted) {
        setTurns((current) => [...current.slice(0, -1), { question: next, error: "The computer couldn’t answer. Try again." }]);
      }
    } finally {
      if (!controller.signal.aborted) {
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
      <p className="pc-intro">Ask about Swaraj’s projects, experience, research, or skills. Answers draw from his portfolio.</p>
      {turns.length === 0 && (
        <div className="pc-suggestions" aria-label="Suggested questions">
          {suggestions.map((prompt) => <button key={prompt} type="button" onClick={() => { void ask(prompt); input.current?.focus(); }}>{prompt}</button>)}
        </div>
      )}
      {turns.length > 0 && (
        <div className="pc-log" ref={log} role="log" aria-label="Portfolio conversation" aria-live="polite">
          {turns.map((turn, index) => (
            <div className="pc-turn" key={index}>
              <p className="pc-question">{turn.question}</p>
              {turn.answer && (
                <div className="pc-answer">
                  <span className="pc-mode">{turn.answer.mode === "model" ? "Model answer" : "Portfolio lookup"}</span>
                  <p>{turn.answer.text}</p>
                  {turn.answer.sources.length > 0 && <ul>{turn.answer.sources.map((source) => (
                    <li key={source.href}><a href={source.href} onClick={source.href.startsWith("#") ? close : undefined}>{source.title}</a></li>
                  ))}</ul>}
                </div>
              )}
              {turn.error && <p className="pc-answer" role="status">{turn.error}</p>}
              {pending && index === turns.length - 1 && !turn.answer && !turn.error && <p className="pc-answer" role="status">Looking up the portfolio…</p>}
            </div>
          ))}
        </div>
      )}
      <form className="pc-composer" onSubmit={submit}>
        <label htmlFor="portfolio-question">Your question</label>
        <div className="pc-input-row">
          <textarea ref={input} id="portfolio-question" rows={2} maxLength={600} value={question} placeholder="What did Swaraj build?" onChange={(event) => setQuestion(event.target.value)} />
          <button type="submit" className="portfolio-primary" disabled={pending || !question.trim()}>Send</button>
        </div>
      </form>
    </div>
  );
}
