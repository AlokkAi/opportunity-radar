import { DEMO_OPPORTUNITIES } from "./data/demo-opportunities";
import { getStatus, isActive } from "./status";
import type { CategorySlug, Opportunity, PlatformStats } from "./types";

/**
 * Data access layer. Pages and components only import from here.
 * Phase 1 reads demo data; Phase 2 swaps these bodies for Supabase queries
 * without touching any UI code.
 */

export interface ListParams {
  q?: string;
  category?: CategorySlug;
}

export async function getOpportunities({ q, category }: ListParams = {}): Promise<Opportunity[]> {
  let list = [...DEMO_OPPORTUNITIES];
  if (category) list = list.filter((o) => o.category === category);
  const term = q?.trim().toLowerCase();
  if (term) {
    list = list.filter((o) =>
      [o.title, o.shortDescription, o.organization, o.location, o.eligibility ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }
  return list.sort((a, b) => b.postedAt.localeCompare(a.postedAt));
}

export async function getOpportunityBySlug(slug: string) {
  return DEMO_OPPORTUNITIES.find((o) => o.slug === slug) ?? null;
}

export async function getFeatured(limit = 6) {
  const all = await getOpportunities();
  return all.filter((o) => getStatus(o) !== "closed").slice(0, limit);
}

export async function getUpcomingDeadlines(limit = 5) {
  return DEMO_OPPORTUNITIES.filter((o) => o.deadline && isActive(o))
    .sort((a, b) => a.deadline!.localeCompare(b.deadline!))
    .slice(0, limit);
}

export async function getStats(): Promise<PlatformStats> {
  const all = DEMO_OPPORTUNITIES;
  return {
    total: all.length,
    active: all.filter((o) => isActive(o)).length,
    internships: all.filter((o) => o.category === "internships" && isActive(o)).length,
    upcomingEvents: all.filter((o) => o.category === "events" && isActive(o)).length,
  };
}

export async function usingDemoData() {
  return DEMO_OPPORTUNITIES.some((o) => o.isDemo);
}
