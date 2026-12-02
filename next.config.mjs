/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig = {
  basePath,
  output: "export", // static site: deploys to Vercel or GitHub Pages
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
