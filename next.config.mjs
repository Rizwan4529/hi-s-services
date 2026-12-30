/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` writes a plain site to ./out.
  // Remove this line if you add API routes or server actions later.
  output: 'export',
  images: { unoptimized: true },
  turbopack: {
    rules: { '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' } },
  },
};

export default nextConfig;
