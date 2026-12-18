// Deployment sub-path. Empty means the site lives at the domain root.
// Keep in sync with `BASE_PATH` in src/lib/routes.ts (both read this env var).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** @type {import('next').NextConfig} */
const nextConfig = {
    // Static export to `out/` for GitHub Pages (no Node server).
    output: 'export',
    // `/about-us/` -> `/about-us/index.html` in the build output.
    trailingSlash: true,
    reactStrictMode: true,
    basePath,
    // Typed `next/link` hrefs and `next/navigation` methods.
    typedRoutes: true,
    poweredByHeader: false,
    images: {
        // Image optimization needs a server: files are served as-is (already .webp, see components/ui/Image.tsx).
        unoptimized: true,
    },
};

export default nextConfig;
