import { STATUS_LABEL } from "@/lib/status";
import type { OpportunityStatus, Verification } from "@/lib/types";

const STATUS_STYLE: Record<OpportunityStatus, string> = {
  open: "border-neon/40 bg-neon/10 text-neon",
  "closing-soon": "border-amber-400/40 bg-amber-400/10 text-amber-300",
  closed: "border-slate-600 bg-slate-700/30 text-slate-400",
  upcoming: "border-electric/40 bg-electric/10 text-electric",
};

export function StatusBadge({ status }: { status: OpportunityStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLE[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  );
}

const VERIFY: Record<Verification, { label: string; style: string }> = {
  verified: { label: "Officially verified", style: "text-neon" },
  pending: { label: "Awaiting verification", style: "text-amber-300" },
  unconfirmed: { label: "Unconfirmed", style: "text-slate-400" },
};

export function VerificationBadge({ value }: { value: Verification }) {
  const v = VERIFY[value];
  return <span className={`text-xs font-medium ${v.style}`}>{v.label}</span>;
}

export function DemoBadge() {
  return (
    <span className="rounded border border-dashed border-amber-400/60 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-amber-300">
      Demo data
    </span>
  );
}
