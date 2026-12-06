export type CategorySlug =
  | "internships"
  | "competitions"
  | "events"
  | "workshops"
  | "certifications"
  | "scholarships"
  | "other";

export type Mode = "Online" | "Offline" | "Hybrid";
export type Cost = "Paid" | "Unpaid" | "Free" | "Paid certification" | "Stipend";
export type Level = "Beginner" | "Intermediate" | "Advanced" | "All levels";
export type Verification = "verified" | "pending" | "unconfirmed";
export type OpportunityStatus = "open" | "closing-soon" | "closed" | "upcoming";

export interface Opportunity {
  id: string;
  slug: string;
  title: string;
  organization: string;
  organizationLogoUrl: string | null;
  category: CategorySlug;
  shortDescription: string;
  /** Published eligibility text. null means the source did not state it. */
  eligibility: string | null;
  location: string;
  mode: Mode;
  cost: Cost;
  level: Level;
  /** YYYY-MM-DD. null = no application window start stated. */
  opensAt: string | null;
  /** YYYY-MM-DD. null = no deadline stated by the source. */
  deadline: string | null;
  postedAt: string;
  /** Official application URL. null when unavailable. Never invent one. */
  applyUrl: string | null;
  verification: Verification;
  lastVerifiedAt: string | null;
  /** True for sample records. Demo records must never look like live listings. */
  isDemo: boolean;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  examples: string[];
}

export interface PlatformStats {
  total: number;
  active: number;
  internships: number;
  upcomingEvents: number;
}
