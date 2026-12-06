import type { Opportunity, OpportunityStatus } from "./types";

const CLOSING_SOON_DAYS = 7;
const IST = "+05:30";

/** End of the deadline day in IST. */
function endOfDay(date: string) {
  return new Date(`${date}T23:59:59${IST}`).getTime();
}
function startOfDay(date: string) {
  return new Date(`${date}T00:00:00${IST}`).getTime();
}

export function getStatus(
  o: Pick<Opportunity, "opensAt" | "deadline">,
  now: Date = new Date()
): OpportunityStatus {
  const t = now.getTime();
  if (o.deadline && endOfDay(o.deadline) < t) return "closed";
  if (o.opensAt && startOfDay(o.opensAt) > t) return "upcoming";
  if (o.deadline && endOfDay(o.deadline) - t <= CLOSING_SOON_DAYS * 86_400_000) {
    return "closing-soon";
  }
  return "open";
}

export function isActive(o: Pick<Opportunity, "opensAt" | "deadline">, now?: Date) {
  const s = getStatus(o, now);
  return s === "open" || s === "closing-soon";
}

export function daysLeft(deadline: string, now: Date = new Date()) {
  return Math.ceil((endOfDay(deadline) - now.getTime()) / 86_400_000);
}

export function formatDate(date: string | null) {
  if (!date) return null;
  return new Date(`${date}T12:00:00${IST}`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

export const STATUS_LABEL: Record<OpportunityStatus, string> = {
  open: "Open",
  "closing-soon": "Closing Soon",
  closed: "Closed",
  upcoming: "Upcoming",
};
