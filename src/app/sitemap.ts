import type { MetadataRoute } from 'next'
import { prisma } from '@/lib/db/prisma'
import expoData from '@/data/expo-pages.json'
import type { ExpoPageData } from '@/components/expo/types'

import { SITE_URL } from '@/lib/site-url'
import { BUILD_TIME } from '@/lib/seo/build-time'
import { getAllPosts } from '@/lib/blog'
import { INDUSTRY_PAGES } from '@/content/industries'
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let projects:    { slug: string; updatedAt: Date; isFeatured: boolean }[] = []
  let industries:  { slug: string }[] = []
  let stallTypes:  { slug: string }[] = []

  try {
    ;[projects, industries, stallTypes] = await Promise.all([
      prisma.project.findMany({
        where:  { status: 'published' },
        select: { slug: true, updatedAt: true, isFeatured: true },
        orderBy: { updatedAt: 'desc' },
      }),
      // Only filters with at least one published project: an empty filter
      // page is noindex, and a sitemap lists only indexable URLs.
      prisma.industry.findMany({ where: { projects: { some: { project: { status: 'published' } } } }, select: { slug: true } }),
      prisma.stallType.findMany({ where: { projects: { some: { project: { status: 'published' } } } }, select: { slug: true } }),
    ])
  } catch {
    // DB not reachable — return static pages only
  }

  // Pages that list projects change when a project changes, so they take the
  // newest project timestamp. Everything else is source-controlled content
  // and genuinely only changes on deploy.
  const latestProject = projects[0]?.updatedAt ?? BUILD_TIME

  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL,                        lastModified: BUILD_TIME, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${SITE_URL}/portfolio`,         lastModified: latestProject, changeFrequency: 'daily',   priority: 0.9 },
    { url: `${SITE_URL}/services`,          lastModified: BUILD_TIME, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/about`,             lastModified: BUILD_TIME, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/contact`,           lastModified: BUILD_TIME, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/work-with-us`,      lastModified: BUILD_TIME, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/events/dealer-meets`, lastModified: BUILD_TIME, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/expos`,             lastModified: BUILD_TIME, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${SITE_URL}/tradeshow-calendar`, lastModified: BUILD_TIME, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/privacy-policy`,    lastModified: BUILD_TIME, changeFrequency: 'yearly',  priority: 0.3 },
  ]

  // The Industries hub and its editorial pages. Source-controlled content, so
  // BUILD_TIME is honest for them; the project strips they render come from
  // the database but the pages themselves only change on deploy.
  const industryHubPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/industries`, lastModified: BUILD_TIME, changeFrequency: 'monthly' as const, priority: 0.8 },
    ...INDUSTRY_PAGES.map(i => ({
      url:             `${SITE_URL}/industries/${i.slug}`,
      lastModified:    BUILD_TIME,
      changeFrequency: 'monthly' as const,
      priority:        0.7,
    })),
  ]

  // Commercial landing pages. These are hand-built routes rather than dynamic
  // segments, so they have to be listed — they were absent from the sitemap
  // entirely, which left every service, city and country page undiscoverable
  // through the one mechanism robots.txt points at.
  const servicePages: MetadataRoute.Sitemap = [
    'exhibition-stall-design',
    'custom-booth-fabrication',
    'double-decker-mezzanine-stands',
    'turnkey-project-management',
    'av-technology-integration',
    'immersive-brand-experience',
  ].map(slug => ({
    url:             `${SITE_URL}/services/${slug}`,
    lastModified:    BUILD_TIME,
    changeFrequency: 'monthly' as const,
    priority:        0.9,
  }))

  const cityPages: MetadataRoute.Sitemap = [
    'exhibition-stand-builders-in-ahmedabad',
    'exhibition-stall-designer-mumbai',
    'exhibition-stall-designer-delhi',
    'exhibition-stall-designer-bangalore',
    'exhibition-stall-design-hyderabad',
    'exhibition-stall-designer-chennai',
    'exhibition-stall-design-pune',
    'exhibition-stall-design-chandigarh',
    'exhibition-stall-design-goa',
    'exhibition-stall-design-kochi',
    'exhibition-stall-design-ludhiana',
    'exhibition-stand-builder-in-kolkata',
    'exhibition-stand-builders-in-noida',
    'exhibition-stand-in-jaipur',
    'exhibition-agency-in-surat',
  ].map(slug => ({
    url:             `${SITE_URL}/${slug}`,
    lastModified:    BUILD_TIME,
    changeFrequency: 'monthly' as const,
    priority:        0.9,
  }))

  // Blog: index + one entry per published post. lastModified comes from each
  // post's dateModified frontmatter, so it only moves when the content does.
  const blogPosts = getAllPosts()
  const blogPages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/blog`,
      lastModified: blogPosts[0] ? new Date(blogPosts[0].datePublished) : BUILD_TIME,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    ...blogPosts.map(post => ({
      url:             `${SITE_URL}/blog/${post.slug}`,
      lastModified:    new Date(post.dateModified),
      changeFrequency: 'monthly' as const,
      priority:        0.8,
    })),
  ]

  // Netherlands, Singapore, France, Spain and Malaysia are noindex (Search
  // Console, Dec 2026: positions 40-80, no clicks), so they are left out here;
  // a sitemap must list only indexable URLs. The pages themselves still serve.
  const countryPages: MetadataRoute.Sitemap = [
    'uae', 'china', 'bangladesh', 'nepal', 'germany', 'italy', 'usa', 'kenya-africa',
  ].map(slug => ({
    url:             `${SITE_URL}/exhibition-stall-design-agency-${slug}`,
    lastModified:    BUILD_TIME,
    changeFrequency: 'monthly' as const,
    priority:        0.7,
  }))

  const expoPages: MetadataRoute.Sitemap = (expoData as ExpoPageData[]).map(e => ({
    url:             `${SITE_URL}/expos/${e.slug}`,
    lastModified:    BUILD_TIME,
    changeFrequency: 'monthly' as const,
    priority:        0.7,
  }))

  const projectPages: MetadataRoute.Sitemap = projects.map(p => ({
    url:             `${SITE_URL}/portfolio/${p.slug}`,
    lastModified:    p.updatedAt,
    changeFrequency: 'monthly' as const,
    priority:        p.isFeatured ? 0.9 : 0.8,
  }))

  const industryPages: MetadataRoute.Sitemap = industries.map(i => ({
    url:             `${SITE_URL}/portfolio/industry/${i.slug}`,
    lastModified:    latestProject,
    changeFrequency: 'weekly' as const,
    priority:        0.7,
  }))

  const typePages: MetadataRoute.Sitemap = stallTypes.map(t => ({
    url:             `${SITE_URL}/portfolio/type/${t.slug}`,
    lastModified:    latestProject,
    changeFrequency: 'weekly' as const,
    priority:        0.7,
  }))

  return [
    ...staticPages, ...servicePages, ...cityPages, ...blogPages, ...countryPages,
    ...expoPages, ...projectPages, ...industryPages, ...typePages, ...industryHubPages,
  ]
}
