import Link from "next/link";
import type { Category } from "@/lib/types";

const ICONS: Record<string, string> = {
  internships: "M3 7h18v12H3zM8 7V5a2 2 0 012-2h4a2 2 0 012 2v2",
  competitions: "M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3",
  events: "M4 6h16v14H4zM4 10h16M9 3v4M15 3v4",
  workshops: "M4 17l6-6-6-6M12 19h8",
  certifications: "M12 3l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z",
  scholarships: "M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5",
  other: "M12 5v14M5 12h14",
};

export default function CategoryCard({ category, count }: { category: Category; count?: number }) {
  return (
    <Link href={`/explore?category=${category.slug}`} className="card card-hover group flex flex-col gap-3 p-5">
      <div className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-neon/10 text-neon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={ICONS[category.slug]} />
          </svg>
        </span>
        {count !== undefined && <span className="font-mono text-xs text-slate-500">{count} listed</span>}
      </div>
      <h3 className="font-semibold text-white group-hover:text-neon">{category.name}</h3>
      <p className="text-sm text-slate-400">{category.description}</p>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
        {category.examples.map((e) => (
          <span key={e} className="rounded bg-navy-700 px-2 py-0.5 text-[11px] text-slate-400">
            {e}
          </span>
        ))}
      </div>
    </Link>
  );
}
