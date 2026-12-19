import type { NextConfig } from 'next'

const config: NextConfig = {
  // Middleware owns trailing slashes instead of Next's built-in 308.
  //
  // That 308 runs before middleware and redirects to whatever host it was
  // asked on, so an indexed `https://approachmedia.in/casestudy/x/` cost three
  // hops — strip slash, add www, then the legacy redirect. Every URL left
  // indexed from the WordPress site ends in a slash, so that was the common
  // case rather than the edge case. Middleware now emits one 301 with both
  // corrections applied; see src/middleware.ts.
  skipTrailingSlashRedirect: true,
  // Inlined at build time, so it is identical for every request a given
  // deploy serves. The sitemap uses it for pages whose content is
  // source-controlled — those genuinely only change when we deploy.
  env: {
    BUILD_TIME: new Date().toISOString(),
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.approachmedia.in' },
      { protocol: 'https', hostname: 'approachmedia.in' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      // The old WordPress host on Cloudways. Some media rows still point at
      // it, and city photos now go through next/image — which throws on a
      // host that is not listed here, where a raw <img> would simply have
      // loaded it. Keep until every Media.url has been migrated to R2.
      { protocol: 'https', hostname: 'wordpress-1471738-5564673.cloudwaysapps.com' },
      // Cloudflare R2 public bucket — all project/venue media
      { protocol: 'https', hostname: 'pub-3142dbc1bfbb47b191e0dca72e867a0f.r2.dev' },
      // YouTube video stills for the industry pages' video grids. The channel
      // is the owner's own, so these are Approach Media's own stands.
      { protocol: 'https', hostname: 'i.ytimg.com' },
    ],
  },
  async redirects() {
    return [
      // Legacy static HTML redirects — add as needed
      { source: '/index.html',    destination: '/',         permanent: true },
      // The Indexpo expo page was named for Hyderabad, but the June 2026
      // edition it describes is in Mumbai (see tradeshow-events.json).
      { source: '/expos/exhibition-stall-design-indexpo-hyderabad-2026-mumbai', destination: '/expos/exhibition-stall-design-indexpo-mumbai-2026', permanent: true },
      { source: '/services.html', destination: '/services', permanent: true },
      { source: '/about.html',    destination: '/about',    permanent: true },
    ]
  },
}

export default config
