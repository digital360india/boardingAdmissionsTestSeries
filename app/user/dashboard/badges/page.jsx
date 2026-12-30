const badges = [
  ["🏅", "First Mock Test", true],
  ["🔥", "7-Day Streak", true],
  ["📚", "Bookworm", true],
  ["⭐", "Top 10", false],
  ["🎯", "Perfect Score", false],
  ["💬", "Curious Mind", false],
];

export default function BadgesPage() {
  return (
    <section className="rounded-xl bg-card p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold uppercase tracking-wide text-primary">
        Performance badges
      </h2>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {badges.map(([icon, label, earned]) => (
          <div
            key={label}
            className={`rounded-xl border p-5 text-center ${
              earned ? "border-primary bg-accent" : "border-border opacity-50"
            }`}
          >
            <div className="text-4xl">{icon}</div>
            <p className="mt-2 font-medium text-primary">{label}</p>
            <p className="text-xs text-muted-foreground">{earned ? "Earned" : "Locked"}</p>
          </div>
        ))}
      </div>
    </section>
  );
}