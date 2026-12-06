import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Mr.Opportunity home">
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="14" stroke="#2f8cff" strokeOpacity="0.5" strokeWidth="1.5" />
        <circle cx="16" cy="16" r="8" stroke="#2f8cff" strokeOpacity="0.5" strokeWidth="1.5" />
        <path d="M16 16 L27 9" stroke="#00f58c" strokeWidth="2" strokeLinecap="round" />
        <circle cx="16" cy="16" r="2" fill="#00f58c" />
        <circle cx="24" cy="21" r="1.8" fill="#00f58c" />
      </svg>
      <span className="text-base font-bold tracking-tight text-white">
        Mr.<span className="text-neon">Opportunity</span>
      </span>
    </Link>
  );
}
