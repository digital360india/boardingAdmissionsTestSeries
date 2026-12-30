const classInfo = {
  time: "Today, 5:00 PM",
  subject: "Maths",
  teacher: "Aarohi",
  live: true,
  link: "https://meet.boardingadmissions.com/aarohi-7f3k",
};

export default function ClassPage() {
  const c = classInfo;

  return (
    <section className="rounded-xl bg-card p-6 shadow-sm bg-white">
      <h2 className="mb-4 text-lg font-semibold uppercase tracking-wide text-primary">Your class link</h2>

      <p className="text-sm text-gray-500">Next live class</p>
      <p className="font-medium">
        {c.time} — {c.subject} with {c.teacher}
      </p>

      <code className="mt-3 block break-all rounded-md bg-muted px-3 py-2 text-xs text-primary">
        {c.link.replace("https://", "")}
      </code>

      <a
        href={c.link}
        target="_blank"
        rel="noreferrer"
        className="bg-brand-gradient mt-4 inline-flex h-9 items-center rounded-md px-4 text-sm font-medium text-primary-foreground shadow-md hover:opacity-90"
      >
        Join class
      </a>

      <p className="mt-2 text-xs text-muted-foreground">
        This link is unique to you — please don't share it.
      </p>
    </section>
  );
}