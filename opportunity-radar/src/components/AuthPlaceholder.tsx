import Link from "next/link";

export default function AuthPlaceholder({ mode }: { mode: "login" | "signup" }) {
  const isLogin = mode === "login";
  return (
    <div className="container-page flex max-w-md flex-col py-16">
      <div className="card p-8 text-center">
        <h1 className="text-2xl font-bold text-white">{isLogin ? "Login" : "Sign Up"}</h1>
        <p className="mt-3 text-sm text-slate-300">
          Student accounts, saved opportunities and the dashboard are built in Phase 3. Authentication is not active yet,
          so nothing can be submitted here.
        </p>
        <div className="mt-6 flex flex-col gap-2">
          <Link href="/explore" className="btn-primary">
            Explore Opportunities
          </Link>
          <Link href={isLogin ? "/signup" : "/login"} className="btn-ghost">
            {isLogin ? "Need an account? Sign Up" : "Already registered? Login"}
          </Link>
        </div>
      </div>
    </div>
  );
}
