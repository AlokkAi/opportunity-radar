import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-navy-600/50">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-electric/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-neon/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative py-16 sm:py-24">
        <div className="mx-auto max-w-3xl animate-fade-up text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/5 px-3 py-1 font-mono text-xs text-neon">
            <span className="h-1.5 w-1.5 rounded-full bg-neon" /> Built for cybersecurity students
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Your Next Cybersecurity Opportunity <span className="text-neon">Starts Here.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-300 sm:text-lg">
            Discover internships, competitions, events, certifications, workshops, and career-building
            opportunities specially curated for cybersecurity students.
          </p>

          <form action="/explore" method="get" role="search" className="mx-auto mt-8 flex max-w-xl flex-col gap-2 sm:flex-row">
            <label htmlFor="hero-search" className="sr-only">
              Search opportunities
            </label>
            <input
              id="hero-search"
              name="q"
              type="search"
              maxLength={100}
              placeholder="Search CTFs, internships, workshops..."
              className="w-full flex-1 rounded-lg border border-navy-600 bg-navy-800/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-neon focus:outline-none"
            />
            <button type="submit" className="btn-primary px-6 py-3">
              Search
            </button>
          </form>

          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/explore" className="btn-primary">
              Explore Opportunities
            </Link>
            <Link href="/categories" className="btn-secondary">
              Browse Categories
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
