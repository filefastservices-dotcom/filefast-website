import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPosts } from "@/lib/data";

const SITE_URL = "https://www.filefastglobal.com";

function topicSlug(category) {
  return String(category || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getTopic(posts, slug) {
  const categories = [...new Set(posts.map((post) => post.category).filter(Boolean))];
  const category = categories.find((item) => topicSlug(item) === slug);
  if (!category) return null;
  return { category, posts: posts.filter((post) => post.category === category) };
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  const categories = [...new Set(posts.map((post) => post.category).filter(Boolean))];
  return categories.map((category) => ({ topic: topicSlug(category) }));
}

export async function generateMetadata({ params }) {
  const { topic } = await params;
  const posts = await getBlogPosts();
  const result = getTopic(posts, topic);
  if (!result) return {};
  const title = result.category + " Guides & Checklists";
  const brandedTitle = title + " | FileFast Global";
  const description = "Explore practical " + result.category.toLowerCase() + " guides, document checklists and compliance explainers from FileFast Global. Verify current rules and requirements with the relevant official authority.";
  return {
    title,
    description,
    alternates: { canonical: "/blog/topic/" + topic },
    openGraph: { title: brandedTitle, description, url: SITE_URL + "/blog/topic/" + topic, type: "website" }
  };
}

export default async function BlogTopicPage({ params }) {
  const { topic } = await params;
  const posts = await getBlogPosts();
  const result = getTopic(posts, topic);
  if (!result) notFound();

  return (
    <section className="container-page py-14 sm:py-20">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-navy/60">
        <Link href="/" className="hover:text-gold-dark">Home</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/blog" className="hover:text-gold-dark">Blog</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{result.category}</span>
      </nav>
      <p className="eyebrow">FileFast Global knowledge centre</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-navy sm:text-4xl">{result.category} Guides</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-navy/70">
        Practical explainers, checklists and record-preparation guides covering {result.category.toLowerCase()}.
        Use these resources to organise your information and identify questions that need verification against current official requirements.
      </p>
      <p className="mt-5 text-sm text-navy/60">{result.posts.length} {result.posts.length === 1 ? "guide" : "guides"} in this topic</p>
      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {result.posts.map((post) => (
          <article key={post.slug} className="flex h-full flex-col rounded-sm border border-silver/70 bg-white p-5 transition hover:-translate-y-1 hover:border-gold hover:shadow-md">
            <h2 className="font-display text-lg font-semibold leading-snug text-navy">{post.title}</h2>
            <p className="mt-3 flex-1 text-sm leading-6 text-navy/70">{post.excerpt}</p>
            <Link href={"/blog/" + post.slug} className="mt-5 text-sm font-semibold text-blue-700 underline underline-offset-4">Read guide</Link>
          </article>
        ))}
      </div>
      <div className="mt-10 border-t border-silver/70 pt-6">
        <Link href="/blog" className="text-sm font-semibold text-blue-700 underline underline-offset-4">← Browse all FileFast guides</Link>
      </div>
    </section>
  );
}
