import Link from "next/link";
import { getBlogPosts } from "@/lib/data";
import BlogExplorer from "@/components/BlogExplorer";

export const metadata = {
  openGraph: {
    url: "https://www.filefastglobal.com/blog",
    title: "GST, NRI ITR, SaaS Export & Business Tax Guides | FileFast Global",
    description: "Research-led guides on Indian GST returns, NRI income-tax filing, imported services and reverse charge, SaaS exports, cloud-kitchen compliance, marketplace reconciliation, accounting and international VAT.",
  },
  alternates: { canonical: "/blog" },
  title: "GST, NRI ITR, SaaS Export & Business Tax Guides | FileFast",
  description: "Research-led guides on Indian GST returns, NRI income-tax filing, imported services and reverse charge, SaaS exports, cloud-kitchen compliance, marketplace reconciliation, accounting and international VAT."
};

export default async function BlogPage() {
  const posts = await getBlogPosts();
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

      <BlogExplorer posts={explorerPosts} />
    </section>
  );
}
