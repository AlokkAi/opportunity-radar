import CategoryCard from "@/components/CategoryCard";
import Hero from "@/components/Hero";
import OpportunityCard from "@/components/OpportunityCard";
import SectionHeading from "@/components/SectionHeading";
import StatsSection from "@/components/StatsSection";
import UpcomingDeadlines from "@/components/UpcomingDeadlines";
import WhySection from "@/components/WhySection";
import { CATEGORIES } from "@/lib/categories";
import { getFeatured, getOpportunities, getStats, getUpcomingDeadlines, usingDemoData } from "@/lib/opportunities";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [stats, featured, deadlines, all, demo] = await Promise.all([
    getStats(),
    getFeatured(6),
    getUpcomingDeadlines(5),
    getOpportunities(),
    usingDemoData(),
  ]);

  return (
    <>
      <Hero />
      <StatsSection stats={stats} demo={demo} />

      {demo && (
        <div className="container-page mt-8">
          <p className="rounded-lg border border-dashed border-amber-400/50 bg-amber-400/5 p-3 text-center text-sm text-amber-200">
            Phase 1 preview: all listings below are fictional demonstration data. None are real opportunities.
          </p>
        </div>
      )}

      <section className="container-page mt-16">
        <SectionHeading title="Featured Opportunities" href="/explore" linkLabel="Explore all" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((o) => (
            <OpportunityCard key={o.id} opportunity={o} />
          ))}
        </div>
      </section>

      <section className="container-page mt-20">
        <SectionHeading title="Browse by Category" href="/categories" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <CategoryCard key={c.slug} category={c} count={all.filter((o) => o.category === c.slug).length} />
          ))}
        </div>
      </section>

      <section className="container-page mt-20">
        <SectionHeading title="Upcoming Deadlines" href="/explore" />
        <UpcomingDeadlines items={deadlines} />
      </section>

      <WhySection />
    </>
  );
}
