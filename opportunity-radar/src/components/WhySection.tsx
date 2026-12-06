const REASONS = [
  {
    title: "Saves your time",
    body: "One place instead of dozens of tabs. Opportunities are organized by type, so you spend time applying, not searching.",
  },
  {
    title: "Helps you discover more",
    body: "Internships, CTFs, workshops, certifications and scholarships sit side by side, including ones you might not have known to look for.",
  },
  {
    title: "Honest about trust",
    body: "Every listing shows whether it is officially verified, awaiting verification or unconfirmed, and always points to the official source.",
  },
  {
    title: "Makes growth easier",
    body: "Clear deadlines and status labels help you plan. Personalized matching and reminders arrive in later phases of the build.",
  },
];

export default function WhySection() {
  return (
    <section className="container-page mt-20">
      <h2 className="text-2xl font-bold text-white sm:text-3xl">Why Mr.Opportunity?</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {REASONS.map((r, i) => (
          <div key={r.title} className="card p-5">
            <span className="font-mono text-sm text-electric">0{i + 1}</span>
            <h3 className="mt-2 font-semibold text-white">{r.title}</h3>
            <p className="mt-2 text-sm text-slate-400">{r.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
