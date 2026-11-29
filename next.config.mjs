/** @type {import('next').NextConfig} */
const nextConfig = {
  // A fully static export: `npm run build` writes /out, ready for GitHub Pages.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
