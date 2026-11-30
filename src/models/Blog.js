import mongoose from "mongoose";

const BlogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, default: "GST" },
    excerpt: { type: String, default: "" },
    content: { type: String, required: true },
    featuredImageUrl: { type: String, default: "" },
    metaTitle: { type: String, default: "" },
    metaDescription: { type: String, default: "" },
    primaryKeyword: { type: String, default: "" },\n    seoKeywords: { type: [String], default: [] },
    sourceReferences: { type: String, default: "" },
    isPublished: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.models.Blog || mongoose.model("Blog", BlogSchema);
