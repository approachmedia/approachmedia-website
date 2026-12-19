import type { Project, Client, Exhibition, Media, SeoMetadata, Industry, StallType } from '@prisma/client'
import { socialImage } from './social-image'

import { SITE_URL } from '@/lib/site-url'
// ─────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────

export type ProjectWithRelations = Project & {
  client:      (Client & { industry?: Industry | null }) | null
  exhibition:  Exhibition | null
  media:       Media[]
  seoMetadata: SeoMetadata | null
  industries:  { industry: Industry; isPrimary: boolean }[]
  stallTypes:  { stallType: StallType; isPrimary: boolean }[]
}

type JsonLdNode = Record<string, unknown>

const ORG_ID      = `${SITE_URL}#organization`
const ORG_NAME    = 'Approach Media'

// ─────────────────────────────────────────────
// ORGANISATION NODE (reused across all pages)
// ─────────────────────────────────────────────

export function buildOrganizationNode(): JsonLdNode {
  return {
    '@type':        'Organization',
    '@id':          ORG_ID,
    name:           ORG_NAME,
    url:            SITE_URL,
    description:    'Exhibition stall design and fabrication company. Custom booths, double decker mezzanine stands, turnkey project management across India.',
    foundingDate:   '2002',
    areaServed:     ['India', 'UAE', 'Singapore'],
    serviceType: [
      'Exhibition Stall Design',
      'Custom Booth Fabrication',
      'Double Decker Mezzanine Stands',
      'AV Technology Integration',
      'Turnkey Exhibition Management',
    ],
    telephone: ['+919426912602', '+919898644327', '+919427614395'],
    email:     'info@approachmedia.in',
    address: {
      '@type':         'PostalAddress',
      streetAddress:   '302, 3rd Floor, Chase House, Sheetal Baug Society, Opp. Induben Khakhrawala, Off C. G. Road, Nr. Mithakhali Circle',
      addressLocality: 'Ahmedabad',
      addressRegion:   'Gujarat',
      addressCountry:  'IN',
    },
  }
}

// ─────────────────────────────────────────────
// PLACE NODE (exhibition venue)
// ─────────────────────────────────────────────

function buildPlaceNode(exhibition: Exhibition): JsonLdNode {
  return {
    '@type': 'Place',
    name:    exhibition.venueName ?? exhibition.name,
    address: {
      '@type':         'PostalAddress',
      addressLocality: exhibition.city     ?? undefined,
      addressRegion:   exhibition.state    ?? undefined,
      addressCountry:  exhibition.country  ?? 'IN',
    },
  }
}

// ─────────────────────────────────────────────
// EVENT NODE (trade show / exhibition)
// ─────────────────────────────────────────────

function buildEventNode(exhibition: Exhibition, artworkId: string, pageUrl: string): JsonLdNode {
  const node: JsonLdNode = {
    '@type':               'Event',
    // A fragment on the project page itself. The old id pointed at
    // /portfolio/exhibition/<slug>, which was never a page, and crawlers
    // followed it into a pile of 404s.
    '@id':                 `${pageUrl}#event`,
    name:                  exhibition.name,
    eventAttendanceMode:   'https://schema.org/OfflineEventAttendanceMode',
    eventStatus:           'https://schema.org/EventScheduled',
    location:              buildPlaceNode(exhibition),
    about:                 { '@id': artworkId },
  }
  node.startDate = (exhibition.startDate as Date).toISOString().split('T')[0]
  if (exhibition.endDate)   node.endDate   = (exhibition.endDate   as Date).toISOString().split('T')[0]
  if (exhibition.organizer) node.organizer = { '@type': 'Organization', name: exhibition.organizer }
  if (exhibition.websiteUrl) node.url      = exhibition.websiteUrl
  return node
}

// ─────────────────────────────────────────────
// VISUAL ARTWORK NODE (the stall itself)
// ─────────────────────────────────────────────

function buildVisualArtworkNode(project: ProjectWithRelations, artworkId: string): JsonLdNode {
  const heroMedia   = project.media.find(m => m.isHero) ?? project.media[0]
  const allImages   = project.media.filter(m => m.mediaType === 'image').map(m => m.cdnUrl ?? m.url)
  const materialsUsed = (project.materialsUsed as string[] | null) ?? []

  const node: JsonLdNode = {
    '@type':    'VisualArtwork',
    '@id':      artworkId,
    name:       project.title,
    url:        `${SITE_URL}/portfolio/${project.slug}`,
    description: project.seoMetadata?.metaDescription ?? project.aiSummary ?? project.description.slice(0, 200),
    artform:    'Exhibition Stand Design & Fabrication',
    creator:    { '@id': ORG_ID },
  }

  if (allImages.length > 0)   node.image     = allImages.length === 1 ? allImages[0] : allImages
  if (heroMedia)              node.thumbnailUrl = heroMedia.cdnUrl ?? heroMedia.url
  if (project.designStyle)    node.artMedium  = `${materialsUsed.join(', ')} — ${project.designStyle}`
  if (project.stallAreaSqm)   node.width      = { '@type': 'QuantitativeValue', value: Number(project.stallAreaSqm), unitCode: 'MTK' }
  if (project.buildYear)      node.dateCreated = String(project.buildYear)

  if (project.exhibition) {
    node.locationCreated = buildPlaceNode(project.exhibition)
  }

  if (project.client) {
    const clientNode: JsonLdNode = {
      '@type': 'Organization',
      name:    project.client.name,
    }
    if (project.client.websiteUrl) clientNode.url = project.client.websiteUrl
    if (project.client.industry)   clientNode.industry = project.client.industry.name
    node.client = clientNode
  }

  const keywords: string[] = [
    ...(project.seoMetadata?.primaryKeywords   as string[] ?? []),
    ...(project.seoMetadata?.secondaryKeywords as string[] ?? []),
  ]
  if (keywords.length > 0) node.keywords = keywords.join(', ')

  return node
}

// ─────────────────────────────────────────────
// BREADCRUMB NODE
// ─────────────────────────────────────────────

function buildBreadcrumbNode(project: ProjectWithRelations): JsonLdNode {
  const primaryIndustry = project.industries.find(i => i.isPrimary)?.industry

  const items: { name: string; item: string }[] = [
    { name: 'Home',      item: SITE_URL },
    { name: 'Portfolio', item: `${SITE_URL}/portfolio` },
  ]

  if (primaryIndustry) {
    items.push({ name: primaryIndustry.name, item: `${SITE_URL}/portfolio/industry/${primaryIndustry.slug}` })
  }

  items.push({ name: project.title, item: `${SITE_URL}/portfolio/${project.slug}` })

  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type':    'ListItem',
      position:   i + 1,
      name:       item.name,
      item:       item.item,
    })),
  }
}

// ─────────────────────────────────────────────
// PRIMARY EXPORT — full @graph for a project page
// ─────────────────────────────────────────────

export function generateProjectSchema(project: ProjectWithRelations): { '@context': string; '@graph': JsonLdNode[] } {
  const artworkId = `${SITE_URL}/portfolio/${project.slug}#artwork`

  const graph: JsonLdNode[] = [
    buildOrganizationNode(),
    buildVisualArtworkNode(project, artworkId),
    buildBreadcrumbNode(project),
  ]

  // Only with a real start date: an Event without one is invalid, and that
  // was most of the 147 invalid Events in Search Console.
  if (project.exhibition?.startDate) {
    graph.push(buildEventNode(project.exhibition, artworkId, `${SITE_URL}/portfolio/${project.slug}`))
  }

  // Merge any per-project schema overrides stored in seoMetadata.schemaOverride
  if (project.seoMetadata?.schemaOverride) {
    const override = project.seoMetadata.schemaOverride as JsonLdNode
    // Merge into VisualArtwork node (index 1)
    Object.assign(graph[1], override)
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}

// ─────────────────────────────────────────────
// PORTFOLIO INDEX SCHEMA (CollectionPage)
// ─────────────────────────────────────────────

export function generatePortfolioIndexSchema(projects: Pick<Project, 'title' | 'slug'>[]): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationNode(),
      {
        '@type':       'CollectionPage',
        '@id':         `${SITE_URL}/portfolio#collection`,
        name:          'Exhibition Stall Portfolio — Approach Media',
        description:   'Portfolio of 600+ custom exhibition stalls, double decker stands, and booth fabrication projects across India.',
        url:           `${SITE_URL}/portfolio`,
        provider:      { '@id': ORG_ID },
        hasPart:       projects.map(p => ({
          '@type': 'VisualArtwork',
          name:    p.title,
          url:     `${SITE_URL}/portfolio/${p.slug}`,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home',      item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Portfolio', item: `${SITE_URL}/portfolio` },
        ],
      },
    ],
  }
}

// ─────────────────────────────────────────────
// GENERATE NEXT.JS METADATA (for generateMetadata())
// ─────────────────────────────────────────────

export function generateProjectMetadata(project: ProjectWithRelations) {
  const seo     = project.seoMetadata
  const heroImg = project.media.find(m => m.isHero)
  const social  = socialImage(heroImg?.cdnUrl ?? heroImg?.url, heroImg?.altText)

  return {
    title:       seo?.metaTitle       ?? project.title,
    description: seo?.metaDescription ?? project.aiSummary?.slice(0, 160) ?? project.description.slice(0, 160),
    openGraph: {
      title:       seo?.ogTitle       ?? seo?.metaTitle ?? project.title,
      description: seo?.ogDescription ?? seo?.metaDescription ?? undefined,
      type:        'website' as const,
      ...social.openGraph,
    },
    // Without this the page keeps the root layout's twitter.images, so every
    // project shared on X showed the site default rather than its own
    // photograph. socialImage keeps the two in step by construction.
    twitter: social.twitter,
    alternates: {
      // A stored canonical is used only when it is an absolute URL on the
      // canonical origin. Anything else (a bare host such as the Railway
      // domain, a relative path, the non-www host) is how a page ends up
      // declaring a canonical that crawlers resolve as a path on this site.
      canonical: seo?.canonicalUrl?.startsWith(`${SITE_URL}/`)
        ? seo.canonicalUrl
        : `${SITE_URL}/portfolio/${project.slug}`,
    },
    robots: seo?.noIndex ? { index: false, follow: false } : { index: true, follow: true },
  }
}
