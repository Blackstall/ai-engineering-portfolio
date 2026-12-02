/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // static site: deploys to Vercel or GitHub Pages
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
