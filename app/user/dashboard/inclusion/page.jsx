"use client";
import { useState } from "react";

export default function Inclusion() {
  const [opts, setOpts] = useState({ bigText: false, captions: true, extraTime: true, hindi: false });
  const labels = {
    bigText: "Larger text",
    captions: "Captions on class videos",
    extraTime: "Extra time on mock tests",
    hindi: "Hindi explanations",
  };
  return (
    <section className="rounded-xl bg-card p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold uppercase tracking-wide text-primary">
        Inclusion & learning support
      </h2>
    
      <div className="space-y-3">
        {(Object.keys(opts)).map((k) => (
          <label
            key={k}
            className="flex cursor-pointer items-center justify-between rounded-lg border border-border p-4"
          >
            <span>{labels[k]}</span>
            <input
              type="checkbox"
              className="h-5 w-5 accent-primary"
              checked={opts[k]}
              onChange={() => setOpts({ ...opts, [k]: !opts[k] })}
            />
          </label>
        ))}
      </div>
    </section>
  );
}
