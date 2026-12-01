const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const vm = require("node:vm");

const source = readFileSync("src/lib/blogValidation.js", "utf8")
  .replaceAll("export function ", "function ");
const sandbox = { module: { exports: {} }, URL, Set, Object, RegExp };
vm.runInNewContext(source + "\nmodule.exports = { validateBlogPayload, validateBlogPublication };", sandbox);
const { validateBlogPayload, validateBlogPublication } = sandbox.module.exports;

const validPost = {
  title: "GST input tax credit guide",
  slug: "gst-input-tax-credit-guide",
  content: "A practical guide for businesses."
};

test("new posts default to unpublished drafts", () => {
  const result = validateBlogPayload(validPost);
  assert.equal(result.error, undefined);
  assert.equal(result.payload.isPublished, false);
});

test("explicit publishing choice is preserved", () => {
  const result = validateBlogPayload({ ...validPost, isPublished: true });
  assert.equal(result.payload.isPublished, true);
});

test("rejects blank required fields", () => {
  for (const field of ["title", "slug", "content"]) {
    const result = validateBlogPayload({ ...validPost, [field]: "   " });
    assert.ok(result.error, field + " should not be blank");
  }
});

test("rejects malformed slugs", () => {
  assert.ok(validateBlogPayload({ ...validPost, slug: "GST guide / 2026" }).error);
});

test("rejects unknown fields to prevent mass assignment", () => {
  assert.ok(validateBlogPayload({ ...validPost, role: "admin" }).error);
});

test("rejects unsafe featured image protocols", () => {
  assert.ok(validateBlogPayload({ ...validPost, featuredImageUrl: "javascript:alert(1)" }).error);
  assert.ok(validateBlogPayload({ ...validPost, featuredImageUrl: "http://example.com/image.jpg" }).error);
});

test("allows HTTPS and site-relative featured image URLs", () => {
  assert.equal(validateBlogPayload({ ...validPost, featuredImageUrl: "https://cdn.example.com/cover.webp" }).error, undefined);
  assert.equal(validateBlogPayload({ ...validPost, featuredImageUrl: "/images/cover.webp" }).error, undefined);
});

test("rejects empty partial updates", () => {
  assert.ok(validateBlogPayload({}, { partial: true }).error);
});

test("allows a valid partial update", () => {
  const result = validateBlogPayload({ excerpt: "Updated summary" }, { partial: true });
  assert.equal(result.error, undefined);
  assert.equal(result.payload.excerpt, "Updated summary");
});

test("rejects fields exceeding configured limits", () => {
  assert.ok(validateBlogPayload({ ...validPost, title: "x".repeat(121) }).error);
});


test("publication quality gate rejects articles below 1,000 words", () => {
  const content = Array.from({ length: 999 }, () => "word").join(" ");
  assert.match(validateBlogPublication({ content, sourceReferences: "https://www.gst.gov.in/" }), /at least 1,000 words/);
});

test("publication quality gate accepts 1,000 words with an official HTTPS source", () => {
  const content = Array.from({ length: 1000 }, () => "word").join(" ");
  assert.equal(validateBlogPublication({ content, sourceReferences: "https://www.gst.gov.in/" }), null);
  assert.equal(validateBlogPublication({ content, sourceReferences: "https://cbic-gst.gov.in/gst-invoice-rules.html" }), null);
  assert.equal(validateBlogPublication({ content, sourceReferences: "https://www.gov.uk/guidance" }), null);
});

test("publication quality gate rejects non-HTTPS or untrusted source domains", () => {
  const content = Array.from({ length: 1000 }, () => "word").join(" ");
  assert.match(validateBlogPublication({ content, sourceReferences: "http://gst.gov.in/" }), /HTTPS official government/);
  assert.match(validateBlogPublication({ content, sourceReferences: "https://example.com/source" }), /HTTPS official government/);
  assert.match(validateBlogPublication({ content, sourceReferences: "https://gst.gov.in.example.com/source" }), /HTTPS official government/);
});

test("blog payload accepts primary keyword and source references", () => {
  const result = validateBlogPayload({
    ...validPost,
    primaryKeyword: "GST return filing India",
    sourceReferences: "https://www.gst.gov.in/"
  });
  assert.equal(result.error, undefined);
  assert.equal(result.payload.primaryKeyword, "GST return filing India");
});
