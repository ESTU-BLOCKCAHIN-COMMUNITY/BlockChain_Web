/** @type {import('next').NextConfig} */
const nextConfig = {
  // The blockchain/Three.js scene below owns its own WebGL context, rAF loop
  // and DOM listeners; StrictMode's dev-only double-invoke of effects would
  // fight itself over the same <canvas>, so it's turned off.
  reactStrictMode: false,
};

export default nextConfig;
