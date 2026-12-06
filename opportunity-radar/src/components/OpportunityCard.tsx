import Link from "next/link";
import { getCategory } from "@/lib/categories";
import { daysLeft, formatDate, getStatus } from "@/lib/status";
import type { Opportunity } from "@/lib/types";
import { DemoBadge, StatusBadge, VerificationBadge } from "./Badges";

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function OpportunityCard({ opportunity: o }: { opportunity: Opportunity }) {
  const status = getStatus(o);
  const category = getCategory(o.category);
  const remaining = o.deadline && status !== "closed" ? daysLeft(o.deadline) : null;

  return (
    <article className="card card-hover flex h-full flex-col p-5">
      <header className="flex items-start gap-3">
        {o.organizationLogoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={o.organizationLogoUrl} alt="" className="h-11 w-11 shrink-0 rounded-lg bg-navy-700 object-contain" />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-700 font-mono text-sm font-bold text-electric"
          >
            {initials(o.organization)}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold leading-snug text-white">{o.title}</h3>
          <p className="truncate text-sm text-slate-400">{o.organization}</p>
        </div>
        <StatusBadge status={status} />
      </header>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-md bg-electric/10 px-2 py-0.5 text-electric">{category?.name}</span>
        <span className="rounded-md bg-navy-700 px-2 py-0.5 text-slate-300">{o.mode}</span>
        <span className="rounded-md bg-navy-700 px-2 py-0.5 text-slate-300">{o.cost}</span>
        {o.isDemo && <DemoBadge />}
      </div>

      <p className="mt-3 text-sm text-slate-300">{o.shortDescription}</p>

      <dl className="mt-4 space-y-1.5 text-sm">
        <div className="flex gap-2">
          <dt className="w-20 shrink-0 text-slate-500">Eligibility</dt>
          <dd className="text-slate-300">{o.eligibility ?? "Not stated by the source"}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-20 shrink-0 text-slate-500">Location</dt>
          <dd className="text-slate-300">{o.location}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-20 shrink-0 text-slate-500">Deadline</dt>
          <dd className="text-slate-300">
            {o.deadline ? formatDate(o.deadline) : "No deadline stated"}
            {remaining !== null && remaining >= 0 && (
              <span className="ml-1 text-xs text-amber-300">
                ({remaining === 0 ? "today" : `${remaining}d left`})
              </span>
            )}
          </dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-20 shrink-0 text-slate-500">Posted</dt>
          <dd className="text-slate-300">{formatDate(o.postedAt)}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-20 shrink-0 text-slate-500">Source</dt>
          <dd className="flex flex-wrap items-center gap-x-3">
            <VerificationBadge value={o.verification} />
            {o.applyUrl ? (
              <a href={o.applyUrl} target="_blank" rel="noopener noreferrer nofollow" className="text-xs text-electric hover:underline">
                Official link
              </a>
            ) : (
              <span className="text-xs text-slate-500">No official link available</span>
            )}
          </dd>
        </div>
      </dl>

      <footer className="mt-auto flex gap-2 pt-5">
        <Link href={`/opportunities/${o.slug}`} className="btn-primary flex-1">
          View Details
        </Link>
        <Link href={`/login?next=/opportunities/${o.slug}`} className="btn-ghost" title="Log in to save opportunities">
          Save
        </Link>
      </footer>
    </article>
  );
}
