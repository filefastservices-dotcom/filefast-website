import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import { requireAdmin } from "@/lib/requireAdmin";
import { starterBlogPosts } from "@/lib/starterContent";

const editorialSlugs = [
  "gst-input-tax-credit-reconciliation-guide",
  "lut-export-goods-services-gst-guide",
  "ecommerce-marketplace-gst-tcs-reconciliation",
  "tds-freelancers-contractors-business-checklist",
  "small-business-month-end-accounting-checklist-india",
  "gst-notice-response-document-checklist",
  "gst-for-freelancers-consultants-india",
  "b2b-tax-invoice-checklist-india",
  "bank-reconciliation-small-business-month-end",
  "gst-marketplace-settlement-reconciliation-guide",
  "export-services-lut-documentation-checklist",
  "small-business-accounting-records-checklist-india",
  "gst-itc-monthly-review-checklist-business"
];

export async function POST(req) {
  const unauthorized = await requireAdmin(req);
  if (unauthorized) return unauthorized;

  await connectDB();
  const selected = starterBlogPosts.filter((post) => editorialSlugs.includes(post.slug));
  let created = 0;
  let existing = 0;

  for (const post of selected) {
    const result = await Blog.updateOne(
      { slug: post.slug },
      {
        $setOnInsert: {
          title: post.title,
          slug: post.slug,
          category: post.category,
          excerpt: post.excerpt,
          content: post.content,
          metaTitle: post.metaTitle,
          metaDescription: post.metaDescription,
          // Imported starter copy is a working draft; publication requires the long-form quality gate.
          isPublished: false
        }
      },
      { upsert: true }
    );
    if (result.upsertedCount) created += 1;
    else existing += 1;
  }

  return NextResponse.json({ success: true, created, existing, total: selected.length, status: "unpublished-drafts" });
}
