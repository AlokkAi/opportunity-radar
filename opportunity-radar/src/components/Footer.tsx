import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-navy-600/60 bg-navy-900/60">
      <div className="container-page grid gap-8 py-12 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 font-mono text-xs text-neon">Discover. Participate. Grow.</p>
          <p className="mt-3 max-w-xs text-sm text-slate-400">
            A centralized place for cybersecurity students to find opportunities worth applying to.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li><Link className="hover:text-neon" href="/explore">Explore Opportunities</Link></li>
            <li><Link className="hover:text-neon" href="/categories">Categories</Link></li>
            <li><Link className="hover:text-neon" href="/about">About Us</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">Account</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li><Link className="hover:text-neon" href="/login">Login</Link></li>
            <li><Link className="hover:text-neon" href="/signup">Sign Up</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-600/60 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Mr.Opportunity. Always confirm details on the official source before applying.
      </div>
    </footer>
  );
}
