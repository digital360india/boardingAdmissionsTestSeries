"use client";
import Link from "next/link";

export function Panel({ title, children }) {
  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-primary">{title}</h2>
      {children}
    </section>
  );
}

export default function Shell({ title, menu, tab, setTab, other, children }) {
  return (
    <div className="min-h-screen md:flex">
      <aside className="bg-primary p-4 text-white md:w-60 md:shrink-0">
        <p className="mb-4 text-xl font-bold">Boarding Admissions</p>
        <nav className="flex flex-wrap gap-1 md:flex-col">
          {menu.map((name) => (
            <button key={name} onClick={() => setTab(name)}
              className={`rounded-lg px-3 py-2 text-left text-sm ${tab === name ? "bg-white text-primary" : "hover:bg-white/10"}`}>
              {name}
            </button>
          ))}
        </nav>
      </aside>
      <main className="min-w-0 flex-1 space-y-5 p-5 md:p-8">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold text-primary">{title}</h1>
          <Link className="btn-line" href={other.href}>{other.label}</Link>
        </header>
        {children}
      </main>
    </div>
  );
}