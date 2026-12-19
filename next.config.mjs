/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingIncludes: {
    "/api/admin/editorial-studio": [
      "./content/editorial-backlog/*.json",
      "./content/seo/keyword-research-targets.json"
    ]
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" }
    ]
  }
};

export default nextConfig;
