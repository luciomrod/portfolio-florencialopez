/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Modern formats; Next serves AVIF/WebP with responsive resizing.
    formats: ['image/avif', 'image/webp'],
  },
}

export default nextConfig
