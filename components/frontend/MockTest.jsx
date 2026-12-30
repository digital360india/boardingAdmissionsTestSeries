"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { Panel } from "./Shell";

export default function MockTest() {
  const tests = useStore().tests.filter((t) => t.launched);
  const [pick, setPick] = useState(null);
  const [answers, setAnswers] = useState({});
  const [done, setDone] = useState(false);
  const test = tests.find((t) => t.id === pick) ?? tests[0];
  if (!test) return <Panel title="Mock tests">No tests launched yet.</Panel>;

  const reset = () => { setAnswers({}); setDone(false); };
  const marked = test.questions.filter((q) => q.type !== "subjective").length;
  const score = test.questions.filter((q, i) => q.type !== "subjective" && answers[i] === q.a).length;

  return (
    <Panel title={test.title}>
      <div className="mb-4 flex flex-wrap gap-2">
        {tests.map((t) => <button key={t.id} className="btn-line" onClick={() => { setPick(t.id); reset(); }}>{t.title}</button>)}
      </div>
      {test.questions.map((q, i) => (
        <fieldset key={`${test.id}-${i}`} disabled={done} className="mb-5 space-y-2">
          <p className="font-medium">{i + 1}. {q.q}</p>
          {q.type === "subjective" ? (
            <textarea className="field" aria-label={`Answer ${i + 1}`} value={answers[i] ?? ""} onChange={(e) => setAnswers({ ...answers, [i]: e.target.value })} />
          ) : (
            q.options.map((o, j) => (
              <label key={j} className={`field flex gap-2 ${done && j === q.a ? "!border-green-600 !bg-green-50" : ""}`}>
                <input type="radio" name={`q${i}`} checked={answers[i] === j} onChange={() => setAnswers({ ...answers, [i]: j })} />
                {o}
              </label>
            ))
          )}
          {done && q.type === "subjective" && <p className="text-sm">Model answer: {q.model}</p>}
        </fieldset>
      ))}
      {done ? (
        <div className="flex items-center gap-3">
          <p className="font-semibold">You scored {score}/{marked}</p>
          <button className="btn-line" onClick={reset}>Retry</button>
        </div>
      ) : <button className="btn" onClick={() => setDone(true)}>Submit test</button>}
    </Panel>
  );
}