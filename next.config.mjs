/** @type {import('next').NextConfig} */
const nextConfig = {
  // The blockchain/Three.js scene below owns its own WebGL context, rAF loop
  // and DOM listeners; StrictMode's dev-only double-invoke of effects would
  // fight itself over the same <canvas>, so it's turned off.
  reactStrictMode: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    // admin uploads go to Vercel Blob
    remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
