"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

const lessons = [
  { id: "1", title: "Fractions & Decimals", subject: "Maths", material: "Notes PDF · 12 pages", score: 9 },
  { id: "2", title: "Reading Comprehension", subject: "English", material: "Passages + video", score: 7 },
  { id: "3", title: "Indian Geography", subject: "General Knowledge", material: "Notes PDF · 8 pages", score: null },
  { id: "4", title: "Logical Reasoning – Series", subject: "Reasoning", material: "Worksheet + video", score: null },
];

const styles = {
  brand: "text-primary-foreground shadow-md hover:opacity-90 bg-[#005c71] text-white",
  default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
  outline: "border border-input bg-background shadow-sm hover:bg-accent",
};

function Button({ variant = "outline", ...props }) {
  return (
    <button
      type="button"
      className={`h-8 whitespace-nowrap rounded-md px-3 text-xs font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${styles[variant]}`}
      {...props}
    />
  );
}

export default function LessonsPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("All");
  const [openId, setOpenId] = useState(null);

  const subjects = ["All", ...new Set(lessons.map((l) => l.subject))];
  const tested = lessons.filter((l) => l.score !== null).length;
  const percent = lessons.length ? (tested / lessons.length) * 100 : 0;
  const visible = lessons.filter(
    (l) =>
      (subject === "All" || l.subject === subject) &&
      l.title.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <section className="rounded-xl bg-white p-6 shadow-lg ">
      <h1 className="mb-4 text-lg font-semibold uppercase tracking-wide text-[#005c71]">Lesson material</h1>

      {visible.length === 0 ? (
        <div className="py-10 text-center">
          <p className="mb-3 text-sm text-muted-foreground">No lessons match your search.</p>
          <Button onClick={() => { setQuery(""); setSubject("All"); }}>Clear filters</Button>
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {visible.map((l) => (
            <li key={l.id} className="py-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-medium">{l.title}</p>
                  <p className="text-sm text-[#005c71]">
                    {l.subject} · <span className="text-muted-foreground">{l.material}</span>
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  {l.score !== null ? (
                    <span className="text-sm font-semibold text-success">Mock test: {l.score}/10</span>
                  ) : (
                    <Button variant="brand" onClick={() => router.push("/dashboard/tests")}>
                      Take mock test
                    </Button>
                  )}
                  <Button aria-expanded={openId === l.id} onClick={() => setOpenId(openId === l.id ? null : l.id)}>
                    {openId === l.id ? "Close material" : "Open material"}
                  </Button>
                </div>
              </div>

              {openId === l.id && (
                <p className="mt-3 rounded-lg bg-muted p-4 text-sm text-muted-foreground">
                  The file for {l.title} hasn’t been added yet.
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}