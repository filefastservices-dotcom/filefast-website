import Link from "next/link";
import { getBlogPosts } from "@/lib/data";
import BlogExplorer from "@/components/BlogExplorer";

export const dynamic = "force-dynamic";

export const metadata = {
  openGraph: {
    url: "https://www.filefastglobal.com/blog",
    title: "GST, NRI ITR, SaaS Export & Business Tax Guides | FileFast Global",
    description: "Research-led guides on Indian GST returns, NRI income-tax filing, imported services and reverse charge, SaaS exports, cloud-kitchen compliance, marketplace reconciliation, accounting and international VAT.",
  },
  alternates: { canonical: "/blog" },
  title: "GST, NRI ITR, SaaS Export & Business Tax Guides",
  description: "Research-led guides on Indian GST returns, NRI income-tax filing, imported services and reverse charge, SaaS exports, cloud-kitchen compliance, marketplace reconciliation, accounting and international VAT."
};

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const topicCategories = [...new Set(posts.map((post) => post.category).filter(Boolean))].sort();
  const topicSlug = (category) => category.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const explorerPosts = posts.map(({ slug, title, excerpt, category, primaryKeyword, seoKeywords }) => ({
    slug, title, excerpt, category, primaryKeyword, seoKeywords
  }));

  return (
    <section className="container-page py-14 sm:py-20">
      <p className="eyebrow text-center">Blog</p>
      <h1 className="mt-2 text-center font-display text-4xl font-semibold text-navy">
        Tax, GST &amp; Business Compliance Guides
      </h1>
      <p className="mx-auto mt-4 max-w-3xl text-center leading-relaxed text-navy/70">
        Practical checklists and explainers for GST returns, IMS and ITC reconciliation,
        exporter refunds, marketplace settlements, income-tax return preparation, NRI
        tax records, imported services, SaaS exports, TDS/TCS, food-business compliance
        and cross-border expansion. Use each guide to organise records and identify
        questions to verify against current official requirements.
      </p>

      <div className="mx-auto mt-6 max-w-3xl text-center text-sm text-navy/60">
        Learn how our guides are researched, sourced and corrected in our{" "}
        <Link href="/editorial-policy" className="font-semibold text-gold-dark underline underline-offset-4">
          Editorial Standards
        </Link>.
      </div>

      <nav aria-label="Browse blog topics" className="mx-auto mt-8 flex max-w-5xl flex-wrap justify-center gap-2">
        {topicCategories.map((category) => (
          <Link key={category} href={"/blog/topic/" + topicSlug(category)} className="rounded-full border border-silver px-3 py-2 text-xs font-semibold text-navy transition hover:border-gold hover:bg-silver-light">
            {category}
          </Link>
        ))}
      </nav>
      <BlogExplorer posts={explorerPosts} />
    </section>
  );
}
