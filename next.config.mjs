/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` writes a plain HTML site to out/
  // (upload that folder to Cloudflare Pages or any static host).
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
