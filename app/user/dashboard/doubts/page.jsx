"use client";

import { useRef, useState } from "react";
import { Mic, SendHorizontal, Square } from "lucide-react";

const card = "rounded-xl bg-card p-6 shadow-sm";
const heading = "mb-4 text-lg font-semibold uppercase tracking-wide text-primary";
const input = "min-w-40 flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm";
const button = "bg-brand-gradient flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50";

async function askApi(body) {
  const res = await fetch("/api/tutor", { method: "POST", body: JSON.stringify(body) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data.text;
}

export default function DoubtsPage() {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [questions, setQuestions] = useState([]);
  const recorder = useRef(null);

  async function send(e) {
    e.preventDefault();
    const text = draft.trim();
    if (!text || status) return;
    const next = [...messages, { role: "user", text }];
    setMessages(next);
    setDraft("");
    setError("");
    setStatus("Tutor is answering…");
    try {
      const reply = await askApi({ messages: next });
      setMessages([...next, { role: "model", text: reply }]);
    } catch (err) {
      setMessages(messages);
      setDraft(text);
      setError(err.message);
    }
    setStatus("");
  }

  async function record() {
    if (recorder.current?.state === "recording") return recorder.current.stop();
    setError("");
    setStatus("Waiting for microphone…");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const capture = new MediaRecorder(stream);
      const chunks = [];
      capture.ondataavailable = (e) => chunks.push(e.data);
      capture.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setStatus("Transcribing…");
        const reader = new FileReader();
        reader.onload = async () => {
          try {
            const text = await askApi({
              audio: { mimeType: capture.mimeType.split(";")[0], data: reader.result.split(",")[1] },
            });
            setDraft((d) => `${d} ${text}`.trim());
          } catch (err) {
            setError(err.message);
          }
          setStatus("");
        };
        reader.readAsDataURL(new Blob(chunks, { type: capture.mimeType }));
      };
      recorder.current = capture;
      capture.start();
      setStatus("Recording…");
      setTimeout(() => capture.state === "recording" && capture.stop(), 60000);
    } catch {
      setError("Couldn’t use the microphone. Type your question instead.");
      setStatus("");
    }
  }

  function askTeacher(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const question = new FormData(form).get("question").trim();
    if (!question) return;
    setQuestions([{ id: Date.now(), question }, ...questions]);
    form.reset();
  }

  const recording = status === "Recording…";

  return (
    <div className="space-y-5">
      <section className={card}>
        <h2 className={heading}>AI doubt tutor</h2>

        <div role="log" className="h-80 space-y-3 overflow-y-auto rounded-lg border border-border p-4">
          {messages.length === 0 && (
            <p className="text-sm text-muted-foreground">Ask about a lesson or a practice question.</p>
          )}
          {messages.map((m, i) => (
            <p
              key={i}
              className={`w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-lg px-4 py-2 text-sm ${
                m.role === "user" ? "ml-auto bg-primary text-primary-foreground" : "bg-muted"
              }`}
            >
              {m.text}
            </p>
          ))}
        </div>

        <p role="status" className="mt-2 text-xs text-muted-foreground">{status}</p>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

        <form onSubmit={send} className="mt-2 flex gap-2">
          <input className={input} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask a study question…" maxLength={4000} />
          <button type="button" onClick={record} disabled={status && !recording} aria-label={recording ? "Stop recording" : "Record question"} className="rounded-md border border-input px-3 disabled:opacity-50">
            {recording ? <Square className="h-4 w-4 text-red-600" /> : <Mic className="h-4 w-4" />}
          </button>
          <button className={button} disabled={!draft.trim() || !!status} aria-label="Send question">
            <SendHorizontal className="h-4 w-4" />
          </button>
        </form>
      </section>

      <section className={card}>
        <h2 className={heading}>Ask a teacher</h2>
        <form onSubmit={askTeacher} className="flex flex-wrap gap-2">
          <input name="question" className={input} placeholder="Type your doubt here…" required maxLength={4000} />
          <button className={button}>Ask teacher</button>
        </form>

        {questions.length === 0 && <p className="mt-3 text-sm text-muted-foreground">No questions yet.</p>}
        <ul className="mt-4 space-y-3">
          {questions.map((q) => (
            <li key={q.id} className="rounded-lg border border-border p-4">
              <p className="break-words font-medium">{q.question}</p>
              <p className="mt-1 text-sm text-muted-foreground">Waiting for a teacher’s reply…</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}