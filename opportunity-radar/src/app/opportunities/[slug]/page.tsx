import Link from "next/link";
import { notFound } from "next/navigation";
import { DemoBadge, StatusBadge, VerificationBadge } from "@/components/Badges";
import { getCategory } from "@/lib/categories";
import { getOpportunityBySlug } from "@/lib/opportunities";
import { formatDate, getStatus } from "@/lib/status";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const o = await getOpportunityBySlug(slug);
  return { title: o?.title ?? "Opportunity not found" };
}

export default async function OpportunityPage({ params }: Props) {
  const { slug } = await params;
  const o = await getOpportunityBySlug(slug);
  if (!o) notFound();

  const status = getStatus(o);
  const rows: [string, string][] = [
    ["Category", getCategory(o.category)?.name ?? o.category],
    ["Organization", o.organization],
    ["Eligibility", o.eligibility ?? "Not stated by the source"],
    ["Level", o.level],
    ["Location", o.location],
    ["Mode", o.mode],
    ["Cost", o.cost],
    ["Opens", formatDate(o.opensAt) ?? "Not stated"],
    ["Deadline", formatDate(o.deadline) ?? "No deadline stated"],
    ["Posted", formatDate(o.postedAt) ?? ""],
    ["Last verified", formatDate(o.lastVerifiedAt) ?? "Never verified"],
  ];

  return (
    <div className="container-page max-w-3xl py-10">
      <Link href="/explore" className="text-sm text-electric hover:underline">
        ← Back to opportunities
      </Link>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <StatusBadge status={status} />
        <VerificationBadge value={o.verification} />
        {o.isDemo && <DemoBadge />}
      </div>
      <h1 className="mt-3 text-3xl font-bold text-white">{o.title}</h1>
      <p className="mt-1 text-slate-400">{o.organization}</p>
      <p className="mt-4 text-slate-300">{o.shortDescription}</p>

      <dl className="card mt-6 divide-y divide-navy-600/60">
        {rows.map(([k, v]) => (
          <div key={k} className="flex flex-col gap-1 p-4 sm:flex-row sm:gap-4">
            <dt className="w-40 shrink-0 text-sm text-slate-500">{k}</dt>
            <dd className="text-sm text-slate-200">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6">
        {status === "closed" ? (
          <p className="text-sm text-slate-400">This opportunity has closed.</p>
        ) : o.applyUrl ? (
          <a href={o.applyUrl} target="_blank" rel="noopener noreferrer nofollow" className="btn-primary px-8 py-3">
            Apply Now
          </a>
        ) : (
          <p className="text-sm text-slate-400">No official application link is available for this listing.</p>
        )}
      </div>

      <p className="mt-8 text-xs text-slate-500">
        The full details layout (qualifications, benefits, application process, source link) arrives in Phase 2 with the
        database.
      </p>
    </div>
  );
}
