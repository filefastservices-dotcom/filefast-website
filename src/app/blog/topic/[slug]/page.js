import { notFound } from "next/navigation";
import Link from "next/link";
import { getBlogPosts } from "@/lib/data";

export const dynamic = "force-dynamic";

function toTopicSlug(value = "") {
  return value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function getTopic(posts, slug) {
  return posts.find((post) => post.category && toTopicSlug(post.category) === slug)?.category || null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const posts = await getBlogPosts();
  const category = getTopic(posts, slug);
  if (!category) return {};

  const count = posts.filter((post) => post.category === category).length;
  const description = \`Explore \${count} FileFast guides about \${category}, with practical checklists and official-source review notes.\`;
  return {
    title: \`\${category} Tax and Compliance Guides | FileFast Global\`,
    description,
    alternates: { canonical: \`/blog/topic/\${slug}\` },
    openGraph: {
      type: "website",
      url: \`https://www.filefastglobal.com/blog/topic/\${slug}\`,
      title: \`\${category} Tax and Compliance Guides | FileFast Global\`,
      description
    }
  };
}

export default async function BlogTopicPage({ params }) {
  const { slug } = await params;
  const posts = await getBlogPosts();
  const category = getTopic(posts, slug);
  if (!category) notFound();

  const topicPosts = posts
    .filter((post) => post.category === category)
    .sort((a, b) => String(a.title || "").localeCompare(String(b.title || "")));

  return (
    <section className="container-page py-14 sm:py-20">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-navy/60">
        <Link href="/" className="hover:text-gold-dark">Home</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/blog" className="hover:text-gold-dark">Blog</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page" className="text-navy/80">{category}</span>
      </nav>

      <p className="eyebrow">Browse by topic</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-navy sm:text-4xl">{category} Guides</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-navy/70">
        Practical explainers, checklists and workflow guides related to {category}. Review each article's source notes and verify current official requirements for your reporting period before acting.
      </p>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-navy/50">
        {topicPosts.length} {topicPosts.length === 1 ? "guide" : "guides"}
      </p>

      {topicPosts.length ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {topicPosts.map((post) => (
            <article key={post.slug} className="flex h-full flex-col rounded-2xl border border-silver/70 bg-white p-5 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[.14em] text-gold-dark">{post.category}</p>
              <h2 className="mt-3 font-display text-xl font-semibold leading-snug text-navy">
                <Link href={\`/blog/\${post.slug}\`} className="transition hover:text-gold-dark">{post.title}</Link>
              </h2>
              <p className="mt-3 flex-1 text-sm leading-6 text-navy/65">{post.excerpt || "Read this FileFast guide for a practical overview and review checklist."}</p>
              {post.primaryKeyword ? <p className="mt-4 text-xs text-navy/45">Topic: {post.primaryKeyword}</p> : null}
              <Link href={\`/blog/\${post.slug}\`} className="mt-5 inline-flex text-sm font-semibold text-blue-700 underline underline-offset-4">
                Read guide
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-8 rounded-xl border border-silver p-5 text-sm text-navy/65">No published guides are currently available in this topic.</p>
      )}

      <div className="mt-12 border-t border-silver/70 pt-6">
        <Link href="/blog" className="text-sm font-semibold text-blue-700 underline underline-offset-4">Browse all FileFast guides</Link>
      </div>
    </section>
  );
}
