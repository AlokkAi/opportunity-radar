import Link from "next/link";
import { daysLeft, formatDate } from "@/lib/status";
import type { Opportunity } from "@/lib/types";
import { DemoBadge } from "./Badges";

export default function UpcomingDeadlines({ items }: { items: Opportunity[] }) {
  if (items.length === 0) {
    return <p className="text-sm text-slate-400">No approaching deadlines right now.</p>;
  }
  return (
    <ul className="card divide-y divide-navy-600/60">
      {items.map((o) => {
        const d = daysLeft(o.deadline!);
        return (
          <li key={o.id}>
            <Link
              href={`/opportunities/${o.slug}`}
              className="flex items-center justify-between gap-3 p-4 transition hover:bg-navy-700/50"
            >
              <div className="min-w-0">
                <p className="truncate font-medium text-white">{o.title}</p>
                <p className="mt-0.5 flex items-center gap-2 text-xs text-slate-400">
                  {o.organization} {o.isDemo && <DemoBadge />}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-sm text-slate-200">{formatDate(o.deadline)}</p>
                <p className={`text-xs ${d <= 7 ? "text-amber-300" : "text-slate-500"}`}>
                  {d === 0 ? "Due today" : `${d} day${d === 1 ? "" : "s"} left`}
                </p>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
