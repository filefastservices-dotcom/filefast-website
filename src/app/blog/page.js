import Link from "next/link";
import { getBlogPosts } from "@/lib/data";
import BlogExplorer from "@/components/BlogExplorer";

export const metadata = {
  openGraph: {
    url: "https://www.filefastglobal.com/blog",
    title: "GST, IMS, ITC, ITR & Business Tax Guides | FileFast Global",
    description: "Practical guides on GST registration and returns, IMS, ITC reconciliation, exporter refunds, marketplace TCS, ITR, TDS, accounting and international VAT compliance.",
  },
  alternates: { canonical: "/blog" },
  title: "GST, NRI ITR, SaaS Export & Business Tax Guides | FileFast",
  description: "Research-led guides on Indian GST returns, NRI income-tax filing, imported services and reverse charge, SaaS exports, cloud-kitchen compliance, marketplace reconciliation, accounting and international VAT."
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <section className="container-page py-14 sm:py-20">
      <p className="eyebrow text-center">Blog</p>
      <h1 className="mt-2 text-center font-display text-4xl font-semibold text-navy">
        Tax, GST &amp; Business Compliance Guides
      </h1>
      <p className="mx-auto mt-4 max-w-3xl text-center leading-relaxed text-navy/70">
        Practical checklists and explainers for GST returns, IMS and ITC reconciliation, exporter refunds, marketplace settlements, income-tax return preparation, TDS/TCS and cross-border expansion. Use each guide to organise your records and identify questions to verify against current official requirements.
      </p>

      <div className="mx-auto mt-6 max-w-3xl text-center text-sm text-navy/60">\n        Learn how our guides are researched, sourced and corrected in our <Link href="/editorial-policy" className="font-semibold text-gold-dark underline underline-offset-4">Editorial Standards</Link>.\n      </div>\n\n      <BlogExplorer posts={posts} />
    </section>
  );
}
