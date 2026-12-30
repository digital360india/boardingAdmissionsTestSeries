"use client";
import { useStore, add, edit } from "@/lib/store";
import { Panel } from "./Shell";

export default function Doubts({ staff }) {
  const { doubts } = useStore();

  function submit(e, id) {
    e.preventDefault();
    const text = e.currentTarget.message.value.trim();
    if (!text) return;
    if (id) edit("doubts", id, { answer: text });
    else add("doubts", { question: text, answer: "" });
    e.currentTarget.reset();
  }

  const form = (id, label) => (
    <form className="mt-2 flex gap-2" onSubmit={(e) => submit(e, id)}>
      <input name="message" className="field" aria-label={label} placeholder={label} />
      <button className="btn">Send</button>
    </form>
  );

  return (
    <Panel title="Doubts">
      {!staff && form(null, "Type your doubt")}
      {doubts.map((d) => (
        <div key={d.id} className="mt-3 border-t pt-3">
          <p className="font-medium">{d.question}</p>
          {d.answer ? <p className="text-sm text-primary">{d.answer}</p>
            : staff ? form(d.id, "Reply to student") : <p className="text-sm text-slate-500">Waiting for a reply</p>}
        </div>
      ))}
    </Panel>
  );
}