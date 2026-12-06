import Link from "next/link";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <div className="container-page max-w-3xl py-10">
      <h1 className="text-3xl font-bold text-white">About Mr.Opportunity</h1>
      <p className="mt-4 text-slate-300">
        Mr.Opportunity is a centralized discovery platform for students pursuing cybersecurity. Our goal is simple:
        no student should miss a valuable internship, competition, event, certification or scholarship because they
        never knew it existed. We start with students in India and plan to expand worldwide.
      </p>
      <h2 className="mt-8 text-xl font-semibold text-white">How we approach trust</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-300">
        <li>Listings point to the official source and application page wherever one exists.</li>
        <li>Each listing is labelled as officially verified, awaiting verification or unconfirmed.</li>
        <li>Uncertain details are shown as unconfirmed, never as fact.</li>
        <li>Expired opportunities are never shown as open.</li>
      </ul>
      <h2 className="mt-8 text-xl font-semibold text-white">Current status</h2>
      <p className="mt-3 text-slate-300">
        The site is under active development. Automated discovery, personalized matching and notifications are planned
        but are not live yet.
      </p>
      <Link href="/explore" className="btn-primary mt-8">
        Explore Opportunities
      </Link>
    </div>
  );
}
