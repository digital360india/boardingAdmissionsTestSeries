const board = [
  ["Aarav S.", 920],
  ["Riya K.", 905],
  ["You", 880],
  ["Kabir M.", 860],
  ["Anaya P.", 845],
  ["Vihaan R.", 830],
];

export default function LeaderboardPage() {
  const ranked = [...board].sort((a, b) => b[1] - a[1]);
  const index = ranked.findIndex(([name]) => name === "You");
  const points = ranked[index][1];
  const gap = index > 0 ? ranked[index - 1][1] - points : 0;

  const stats = [
    ["Your rank", `${index + 1} of ${ranked.length}`],
    ["Your points", points],
    [index > 0 ? `Points behind ${ranked[index - 1][0]}` : "Your position", index > 0 ? gap : "In the lead"],
  ];

  return (
    <section className="rounded-xl bg-card p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold uppercase tracking-wide text-primary">
        Leaderboard — this month
      </h2>

      <dl className="mb-6 grid gap-3 sm:grid-cols-3">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-lg border border-border p-4">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="text-2xl font-semibold text-primary">{value}</dd>
          </div>
        ))}
      </dl>

      <ol className="space-y-2">
        {ranked.map(([name, pts], i) => (
          <li
            key={name}
            aria-current={name === "You" ? "true" : undefined}
            className={`flex items-center justify-between rounded-lg px-4 py-3 ${
              name === "You" ? "bg-brand-gradient font-semibold text-primary-foreground" : "bg-muted"
            }`}
          >
            <span>
              {i + 1}. {name}
            </span>
            <span>{pts} pts</span>
          </li>
        ))}
      </ol>
    </section>
  );
}