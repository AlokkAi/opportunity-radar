import Link from "next/link";
import OpportunityCard from "@/components/OpportunityCard";
import { CATEGORIES, getCategory } from "@/lib/categories";
import { getOpportunities } from "@/lib/opportunities";
import type { CategorySlug } from "@/lib/types";

export const metadata = { title: "Explore Opportunities" };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ q?: string; category?: string }> };

export default async function ExplorePage({ searchParams }: Props) {
  const params = await searchParams;
  const q = (params.q ?? "").slice(0, 100);
  const category = getCategory(params.category ?? "")?.slug as CategorySlug | undefined;
  const results = await getOpportunities({ q, category });

  return (
    <div className="container-page py-10">
      <h1 className="text-3xl font-bold text-white">Explore Opportunities</h1>
      <p className="mt-2 text-sm text-slate-400">
        Phase 1 shows fictional demonstration listings. Advanced filters and sorting arrive in Phase 2.
      </p>

      <form action="/explore" method="get" role="search" className="mt-6 flex flex-col gap-2 sm:flex-row">
        {category && <input type="hidden" name="category" value={category} />}
        <label htmlFor="q" className="sr-only">
          Search opportunities
        </label>
        <input
          id="q"
          name="q"
          type="search"
          defaultValue={q}
          maxLength={100}
          placeholder="Search by title, organization or description"
          className="w-full flex-1 rounded-lg border border-navy-600 bg-navy-800/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-neon focus:outline-none"
        />
        <button type="submit" className="btn-primary">
          Search
        </button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2" aria-label="Filter by category">
        <Link
          href={q ? `/explore?q=${encodeURIComponent(q)}` : "/explore"}
          className={`rounded-full border px-3 py-1 text-xs ${!category ? "border-neon text-neon" : "border-navy-600 text-slate-400 hover:text-white"}`}
        >
          All
        </Link>
        {CATEGORIES.map((c) => {
          const qs = new URLSearchParams({ category: c.slug });
          if (q) qs.set("q", q);
          return (
            <Link
              key={c.slug}
              href={`/explore?${qs.toString()}`}
              className={`rounded-full border px-3 py-1 text-xs ${category === c.slug ? "border-neon text-neon" : "border-navy-600 text-slate-400 hover:text-white"}`}
            >
              {c.name}
            </Link>
          );
        })}
      </div>

      <p className="mt-6 font-mono text-xs text-slate-500">{results.length} result(s)</p>

      {results.length === 0 ? (
        <div className="card mt-4 p-10 text-center text-slate-400">
          No opportunities match your search.{" "}
          <Link href="/explore" className="text-electric hover:underline">
            Clear filters
          </Link>
        </div>
      ) : (
        <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {results.map((o) => (
            <OpportunityCard key={o.id} opportunity={o} />
          ))}
        </div>
      )}
    </div>
  );
}
