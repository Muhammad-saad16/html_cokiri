/** @type {import('next').NextConfig} */
const nextConfig = {
  // Vercel image-optimisation quota is used up (HTTP 402), so serve the files as they are.
  images: { unoptimized: true },
  async rewrites() {
    // Decap CMS lives in public/admin; serve it at /admin.
    return [{ source: "/admin", destination: "/admin/index.html" }];
  },
};

export default nextConfig;
