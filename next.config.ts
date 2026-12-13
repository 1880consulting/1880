import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hostinger forces standalone output (PLAN §4.2).
  output: "standalone",
  // Don't advertise the framework in an X-Powered-By header.
  poweredByHeader: false,
  // The site renders images with src/site/ui/Picture.tsx, never next/image,
  // whose optimizer writes to disk at runtime (Hostinger wipes it) and would
  // let anyone make the server resize images. Turned off, /_next/image is a 404.
  images: { unoptimized: true },
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Group CSS by the routes that use it. The default merged Studio's and
    // the portal's styles into the one stylesheet every public page waited
    // for (half of its 50 KB); now 1880.io gets only its own (~16 KB).
    cssChunking: { type: "graph", requestCost: 5000 },
    // Put that CSS in the page itself, so a first visit draws without waiting
    // for stylesheet requests (largest paint ~10-30% sooner on a phone). In-app
    // navigation still uses cached stylesheet files. To undo, delete the line.
    inlineCss: true,
  },
  // Public pages are cached on the server and refreshed the moment something is
  // published (updateTag). This profile sets what other caches may do: a CDN
  // (Hostinger's) may keep a page for 60 seconds, so a published change shows
  // everywhere within about a minute. Redefines the built-in "default"
  // profile, which every "use cache" without its own cacheLife() uses.
  cacheLife: {
    default: {
      stale: 300, // browser's in-app navigation cache: 5 minutes
      revalidate: 60, // CDN and server freshness: 1 minute (s-maxage)
      expire: 86400, // after a day without visits, wait for a fresh page
    },
  },
};

export default nextConfig;
