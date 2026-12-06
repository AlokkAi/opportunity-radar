import CategoryCard from "@/components/CategoryCard";
import { CATEGORIES } from "@/lib/categories";
import { getOpportunities } from "@/lib/opportunities";

export const metadata = { title: "Categories" };
export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const all = await getOpportunities();
  return (
    <div className="container-page py-10">
      <h1 className="text-3xl font-bold text-white">Categories</h1>
      <p className="mt-2 text-sm text-slate-400">Every type of opportunity a cybersecurity student might look for.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((c) => (
          <CategoryCard key={c.slug} category={c} count={all.filter((o) => o.category === c.slug).length} />
        ))}
      </div>
    </div>
  );
}
