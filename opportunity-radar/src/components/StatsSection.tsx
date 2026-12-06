import type { PlatformStats } from "@/lib/types";

export default function StatsSection({ stats, demo }: { stats: PlatformStats; demo: boolean }) {
  const items = [
    { label: "Total opportunities", value: stats.total },
    { label: "Active opportunities", value: stats.active },
    { label: "Internships available", value: stats.internships },
    { label: "Upcoming events", value: stats.upcomingEvents },
  ];

  return (
    <section className="container-page -mt-8 relative z-10">
      <div className="card grid grid-cols-2 divide-navy-600/60 p-2 md:grid-cols-4 md:divide-x">
        {items.map((i) => (
          <div key={i.label} className="p-4 text-center">
            <p className="font-mono text-3xl font-bold text-neon">{i.value}</p>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">{i.label}</p>
          </div>
        ))}
      </div>
      {demo && (
        <p className="mt-2 text-center font-mono text-[11px] text-amber-300">
          Figures are calculated from demonstration records, not live opportunities.
        </p>
      )}
    </section>
  );
}
