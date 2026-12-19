/**
 * Internal-link maps transcribed from the "Internal links used in this post"
 * notes at the bottom of each source file. Kept as code rather than parsed at
 * runtime so the mapping is reviewable and deterministic.
 *
 * Rules applied by blog.ts: first case-insensitive occurrence in body text,
 * never inside a heading, never nested in an existing link. CTA URLs that the
 * posts already carry as authored bold links (/contact etc.) are not repeated
 * here. Longer anchors are listed before shorter ones that they contain, so
 * "custom exhibition stall design" wins before "fabrication" is looked up.
 *
 * Cross-links between the four posts use the anchors each file's notes
 * specify. Where a note names a cross-link but gives no anchor phrase, the
 * post's Related block (rendered by the page) carries that link instead —
 * inventing anchor text in body copy is off-limits.
 */
export type InternalLink = { anchor: string; href: string }

export const INTERNAL_LINKS: Record<string, InternalLink[]> = {
  'plastivision-2027-exhibitor-guide': [
    // City-page links (Search Console, Dec 2026: these pages rank 8-20 and
    // need internal links more than anything else on the site).
    { anchor: 'Bombay Exhibition Centre (NESCO), Mumbai', href: '/exhibition-stall-designer-mumbai' },
  ],
  'build-more-than-a-booth-acetech-orgatec-2026': [
    { anchor: 'three stalls we designed and fabricated', href: '/portfolio' },
    { anchor: 'designed backwards from a feeling',      href: '/services/exhibition-stall-design' },
    { anchor: 'Tell us the show',                       href: '/contact' },
  ],
  'exhibition-stall-design-cost-india': [
    { anchor: 'Custom exhibition stall design', href: '/services/exhibition-stall-design' },
    { anchor: 'fabrication',                    href: '/services/custom-booth-fabrication' },
    { anchor: 'turnkey project management',     href: '/services/turnkey-project-management' },
    { anchor: 'AV and technology',              href: '/services/av-technology-integration' },
    { anchor: "we've built both",               href: '/portfolio' },
    { anchor: 'your show',                      href: '/tradeshow-calendar' },
  ],
  'double-decker-stall-rules-india': [
    { anchor: 'turnkey project management',     href: '/services/turnkey-project-management' },
    { anchor: '9 sqm inline stands to 300 sqm double-decker pavilions', href: '/portfolio' },
    { anchor: 'your show',                      href: '/tradeshow-calendar' },
    // cross-link, anchor specified in the notes:
    { anchor: 'most expensive stall type',      href: '/blog/exhibition-stall-design-cost-india' },
  ],
  'custom-vs-modular-exhibition-stands-india': [
    { anchor: 'mock-up tested in our 30,000 sq ft workshop', href: '/services/custom-booth-fabrication' },
    { anchor: 'custom stall design',            href: '/services/exhibition-stall-design' },
    // the long portfolio phrase must be linked before the bare "double-decker"
    // it contains, or the short anchor would match inside it first
    { anchor: '9 sqm inline stands to 300 sqm double-decker pavilions', href: '/portfolio' },
    { anchor: 'double-decker',                  href: '/services/double-decker-mezzanine-stands' },
    // cross-link on the price range, per the notes:
    { anchor: '₹7,000–₹25,000 per square metre', href: '/blog/exhibition-stall-design-cost-india' },
  ],
  'exhibition-stand-cost-dubai-indian-exhibitors': [
    { anchor: 'turnkey project management',     href: '/services/turnkey-project-management' },
    { anchor: 'designed by the team that knows your brand', href: '/services/exhibition-stall-design' },
    { anchor: 'International shows',            href: '/expos' },
  ],
  'helipad-exhibition-centre-gandhinagar-guide': [
    // The post's notes asked to deep-link show names in the calendar table to
    // matching /expos pages "if pages exist". Checked at build: PharmaTech and
    // Agri Asia have pages; Global Solar Expo, Aluminium Bharat and Khadhya
    // Khurak do not, so those stay plain text rather than becoming 404s.
    { anchor: 'PharmaTech Expo & LabTech Expo 2026', href: '/expos/exhibition-stall-design-pharmatech-and-labtech-expo-2026-gandhinagar' },
    { anchor: 'Agri Asia 2026',                      href: '/expos/exhibition-stall-design-agri-asia-2026-gandhinagar' },
    { anchor: 'stall design and fabrication team',   href: '/exhibition-stand-builders-in-ahmedabad' },
    { anchor: '30,000 sq ft',                        href: '/services/custom-booth-fabrication' },
    { anchor: 'custom stall',                        href: '/services/exhibition-stall-design' },
  ],

  // ── Batch 2: the three scheduled expo guides ──────────────
  // Each file's notes end with "Check at build: /expos landing page for
  // <show> — deep-link if present." All four shows have pages, verified
  // against src/data/expo-pages.json, so all four are linked.

  'bauma-conexpo-india-2026-exhibitor-guide': [
    { anchor: 'bauma CONEXPO INDIA', href: '/expos/exhibition-stall-design-bauma-conexpo-india-2026-greater-noida' },
    // Sits before the authored [double-decker rules guide] link on the same
    // line, so it takes the plain "double-deck structures" mention.
    { anchor: 'double-deck',         href: '/services/double-decker-mezzanine-stands' },
    { anchor: 'mock-up tested in our 30,000 sq ft workshop', href: '/services/custom-booth-fabrication' },
  ],

  'semicon-india-2026-exhibitor-guide': [
    { anchor: 'SEMICON India',                 href: '/expos/exhibition-stall-design-semicon-india-2026-new-delhi' },
    { anchor: 'mock-up test 100% of builds',   href: '/services/custom-booth-fabrication' },
  ],

  'rei-expo-battery-show-india-2026-guide': [
    { anchor: 'Renewable Energy India (REI) Expo', href: '/expos/exhibition-stall-design-renewable-energy-india-expo-2026-greater-noida' },
    { anchor: 'The Battery Show India',            href: '/expos/exhibition-stall-design-the-battery-show-india-2026-greater-noida' },
    { anchor: '30,000 sq ft workshop with 100% mock-up testing', href: '/services/custom-booth-fabrication' },
    { anchor: 'concept and costing',               href: '/services/exhibition-stall-design' },
  ],

  // ── Batch 3 ───────────────────────────────────────────────
  // Aluminium Bharat and Beautyworld have no /expos landing page (checked
  // against expo-pages.json), so their show names stay plain text rather
  // than becoming 404s — the same rule the earlier batches followed.

  'aluminium-bharat-2026-exhibitor-guide': [
    { anchor: 'mock-up tested before it ever reaches the venue', href: '/services/custom-booth-fabrication' },
    { anchor: 'concept and costing',                             href: '/services/exhibition-stall-design' },
  ],

  'anuga-foodtec-india-2026-exhibitor-guide': [
    { anchor: 'Anuga FoodTec India', href: '/expos/exhibition-stall-design-anuga-foodtec-india-2026-mumbai' },
    { anchor: 'mock-up tested in our 30,000 sq ft workshop', href: '/services/custom-booth-fabrication' },
  ],

  'beautyworld-dubai-2026-indian-exhibitors-guide': [
    // Both anchors sit on the same sentence; the injector balances brackets,
    // so whichever runs first the other still resolves outside the new link.
    { anchor: 'design in India',        href: '/services/exhibition-stall-design' },
    { anchor: 'turnkey delivery abroad', href: '/services/turnkey-project-management' },
  ],

  // ── Batch 4 ───────────────────────────────────────────────
  // Two of these carry a link the pack asks to "hold as plain text until the
  // split-venue guide deploys on 16 Sep". Registering the anchor now needs no
  // follow-up: a blog href whose target is unpublished is skipped by the
  // injector and starts resolving by itself the day that post goes live.

  'cphi-milan-2026-indian-exhibitors-guide': [
    { anchor: 'CPHI Milan',      href: '/expos/exhibition-stall-design-cphi-milan-2026' },
    { anchor: 'turnkey partner', href: '/services/turnkey-project-management' },
    { anchor: 'split-venue guide', href: '/blog/cphi-pmec-india-2026-split-venue-guide' },
  ],

  'windergy-india-2026-exhibitor-guide': [
    // No /expos landing page exists for Windergy, so the show name stays text.
    { anchor: '30,000 sq ft Ahmedabad workshop', href: '/services/custom-booth-fabrication' },
  ],

  'yashobhoomi-iicc-delhi-exhibitor-guide': [
    // City-page links (Search Console, Dec 2026: these pages rank 8-20 and
    // need internal links more than anything else on the site).
    { anchor: "Delhi's exhibition map", href: '/exhibition-stall-designer-delhi' },
    { anchor: '100% mock-up testing in the workshop', href: '/services/custom-booth-fabrication' },
    { anchor: 'Get it to your stall builder',         href: '/services/turnkey-project-management' },
    { anchor: 'split-venue guide',                    href: '/blog/cphi-pmec-india-2026-split-venue-guide' },
  ],

  // ── Batch 5 ───────────────────────────────────────────────
  // Two more forward references to the India Expo Mart guide (21 Sep),
  // registered the same way: inert until that post publishes, then live on
  // their own. The pack's "deploy action" lists for 16 and 21 Sep are
  // satisfied by this, not by a person remembering.

  'cphi-pmec-india-2026-split-venue-guide': [
    // City-page links (Search Console, Dec 2026: these pages rank 8-20 and
    // need internal links more than anything else on the site).
    { anchor: 'opposite ends of Delhi NCR', href: '/exhibition-stall-designer-delhi' },
    { anchor: 'India Expo Mart guide', href: '/blog/india-expo-mart-greater-noida-exhibitor-guide' },
  ],

  'india-itme-2026-exhibitor-guide': [
    { anchor: 'INDIA ITME 2026',   href: '/expos/exhibition-stall-design-india-itme-2026-greater-noida' },
    { anchor: 'mock-up testing before dispatch', href: '/services/custom-booth-fabrication' },
    { anchor: 'double-decker',     href: '/services/double-decker-mezzanine-stands' },
    { anchor: 'full venue guide',  href: '/blog/india-expo-mart-greater-noida-exhibitor-guide' },
  ],

  'india-expo-mart-greater-noida-exhibitor-guide': [
    // City-page links (Search Console, Dec 2026: these pages rank 8-20 and
    // need internal links more than anything else on the site).
    { anchor: 'eastern edge of Delhi NCR', href: '/exhibition-stand-builders-in-noida' },
    { anchor: 'mock-up test in the 30,000 sq ft Ahmedabad workshop', href: '/services/custom-booth-fabrication' },
  ],

  // ── Batch 6 ───────────────────────────────────────────────
  // Of the four co-located shows only METEC India has an /expos page. The
  // one "tube" match in expo-pages.json is the Tube & Pipe Fair in
  // Hyderabad — a different show in a different city — so it is not used;
  // wire India and India Essen Welding have no page. Those three stay text.

  'metec-wire-tube-india-2026-exhibitor-guide': [
    { anchor: 'METEC India', href: '/expos/exhibition-stall-design-metec-india-2026-mumbai' },
    { anchor: 'mock-up tested in our 30,000 sq ft workshop', href: '/services/custom-booth-fabrication' },
  ],

  're-plus-2026-indian-exhibitors-guide': [
    { anchor: 'turnkey execution', href: '/services/turnkey-project-management' },
  ],

  'stand-design-approval-process-india': [
    { anchor: '100% mock-up tested before dispatch', href: '/services/custom-booth-fabrication' },
  ],

  // ── Batch 7: the iPHEX 2026 delivery case study ───────────
  // Its notes say "Check at build: /expos landing page for iPHEX — deep-link
  // the show name if present." It is present in expo-pages.json as
  // exhibition-stall-design-iphex-2026-delhi, so the show name is linked.
  // The anchor lands inside the bold run in the opening paragraph, after the
  // PharmaTech link on that line closes, so nothing nests.
  //
  // The two blog cross-links the post carries are authored in the body, so
  // they are not repeated here. One of them, /blog/iphex-2026-exhibitor-guide,
  // has no file in content/blog; unlinkUnpublished() renders it as plain text
  // and it becomes a link by itself if that guide is ever published.
  'iphex-2026-new-delhi-8-exhibition-stalls': [
    { anchor: 'iPHEX 2026', href: '/expos/exhibition-stall-design-iphex-2026-delhi' },
  ],

  // ── Batch 8: the AI evergreen ─────────────────────────────
  // The draft arrived with no internal-link notes, so nothing here is
  // transcribed from one. Both anchors are exact phrases already in the body,
  // each pointing at the page that phrase literally describes; no body copy
  // was written to carry a link. The closing section describes the Ahmedabad
  // operation, and RELATED_EXTRA appends that page to every post already.
  'ai-exhibition-stall-design-india-2026': [
    { anchor: 'Ask your stall designer', href: '/services/exhibition-stall-design' },
    { anchor: 'Quality fabrication',     href: '/services/custom-booth-fabrication' },
  ],

  // ── Batch 9: the sustainability evergreen ─────────────────
  // No link notes in the draft either, so the same rule as Batch 8: exact
  // phrases already in the body, each pointing at the page or post it
  // literally describes, and no copy written to carry a link. The modular
  // cross-link is the useful one — that post argues this section's case at
  // length and has been live since 12 August.
  'sustainable-exhibition-stall-design-india': [
    { anchor: 'Modular systems made of aluminium frames and fabric graphics', href: '/blog/custom-vs-modular-exhibition-stands-india' },
    { anchor: 'a custom build is needed', href: '/services/custom-booth-fabrication' },
    { anchor: 'Ask your stall partner',   href: '/services/exhibition-stall-design' },
  ],

  // ── Batch 10: four more of the owner's evergreens ─────────
  // Same rule as Batches 8 and 9, and every anchor below was checked to occur
  // verbatim in its own body before being registered — one candidate
  // ("double-decker structures" on the layout post) turned out to belong to a
  // different draft and was replaced rather than guessed at.
  'immersive-experiential-exhibition-stall-design': [
    { anchor: 'immersive and experiential design', href: '/services/immersive-brand-experience' },
    { anchor: 'Test the technology',               href: '/services/av-technology-integration' },
  ],
  'india-exhibition-industry-growth-2026': [
    { anchor: 'Plan a year-round exhibition calendar', href: '/tradeshow-calendar' },
    // Live since 12 Aug, and the post this line is describing.
    { anchor: 'Use reusable or hybrid stalls',         href: '/blog/custom-vs-modular-exhibition-stands-india' },
  ],
  'exhibition-stall-layout-visitor-journey': [
    // Publishes 28 Sep, a week before this post, so the link resolves. The
    // injector skips an unpublished blog target in any case.
    { anchor: 'Venue height and structure rules', href: '/blog/stand-design-approval-process-india' },
    { anchor: 'Product displays and live demos',  href: '/services/av-technology-integration' },
  ],
  'phygital-exhibition-experience-india': [
    { anchor: 'Touchscreens and product configurators', href: '/services/av-technology-integration' },
    { anchor: 'Add the show to your website',           href: '/tradeshow-calendar' },
  ],
}

/**
 * Extra links appended to a post's Related block, where the source file's
 * notes call for a related-block link with no matching anchor phrase in the
 * body. Linking it there is honest; inventing body copy to carry the anchor
 * would not be.
 */
export const RELATED_EXTRAS_BY_SLUG: Record<string, { anchor: string; href: string }[]> = {
  // The PharmaTech case study's notes name the main portfolio page for its
  // Related block (the 14 in-body links go to individual project pages).
  'pharmatech-expo-2026-gandhinagar-14-exhibition-stalls': [
    { anchor: 'The full Approach Media portfolio', href: '/portfolio' },
  ],
  'helipad-exhibition-centre-gandhinagar-guide': [
    { anchor: 'India trade show calendar — dates, venues and cities', href: '/tradeshow-calendar' },
  ],
  // Batch 2 — each file names a city landing page for its Related block.
  // Both pages were confirmed to exist before being linked.
  'bauma-conexpo-india-2026-exhibitor-guide': [
    { anchor: 'Exhibition stand builders in Noida', href: '/exhibition-stand-builders-in-noida' },
  ],
  'semicon-india-2026-exhibitor-guide': [
    { anchor: 'Exhibition stall designer in Delhi', href: '/exhibition-stall-designer-delhi' },
  ],
  'rei-expo-battery-show-india-2026-guide': [
    { anchor: 'Exhibition stand builders in Noida', href: '/exhibition-stand-builders-in-noida' },
  ],
  // Batch 3. Aluminium Bharat and Beautyworld name the Ahmedabad page, which
  // RELATED_EXTRA already appends to every post, so only Mumbai is new.
  'anuga-foodtec-india-2026-exhibitor-guide': [
    { anchor: 'Exhibition stall designer in Mumbai', href: '/exhibition-stall-designer-mumbai' },
  ],
  // Batch 4. The CPHI Milan notes also name an iPHEX guide for its Related
  // block, described as live — no such post exists in content/blog, so it is
  // deliberately not listed here rather than shipped as a dead link.
  'windergy-india-2026-exhibitor-guide': [
    { anchor: 'Exhibition stall designer in Chennai', href: '/exhibition-stall-designer-chennai' },
  ],
  'yashobhoomi-iicc-delhi-exhibitor-guide': [
    { anchor: 'Exhibition stall designer in Delhi', href: '/exhibition-stall-designer-delhi' },
  ],
  // Batch 5. The split-venue post spans both NCR venues, so it names both
  // city pages. Its notes also list an iPHEX guide for the pharma cluster,
  // described as live — still not present in content/blog, so still omitted.
  'cphi-pmec-india-2026-split-venue-guide': [
    { anchor: 'Exhibition stall designer in Delhi', href: '/exhibition-stall-designer-delhi' },
    { anchor: 'Exhibition stand builders in Noida', href: '/exhibition-stand-builders-in-noida' },
  ],
  'india-itme-2026-exhibitor-guide': [
    { anchor: 'Exhibition stand builders in Noida', href: '/exhibition-stand-builders-in-noida' },
  ],
  'india-expo-mart-greater-noida-exhibitor-guide': [
    { anchor: 'Exhibition stand builders in Noida', href: '/exhibition-stand-builders-in-noida' },
  ],
  // Batch 6. RE+ and the approval evergreen both name the Ahmedabad page,
  // which RELATED_EXTRA already appends everywhere.
  'metec-wire-tube-india-2026-exhibitor-guide': [
    { anchor: 'Exhibition stall designer in Mumbai', href: '/exhibition-stall-designer-mumbai' },
  ],
  // Batch 7. The iPHEX case study names the Delhi city page and the portfolio
  // index for its Related block; the eight in-body links go to the individual
  // project pages, the same split the PharmaTech case study uses.
  'iphex-2026-new-delhi-8-exhibition-stalls': [
    { anchor: 'Exhibition stall designer in Delhi', href: '/exhibition-stall-designer-delhi' },
    { anchor: 'The full Approach Media portfolio', href: '/portfolio' },
  ],
}

/** The Related block every post ends with: the other three posts plus the
 *  Ahmedabad landing page, per the publishing spec. */
export const RELATED_EXTRA = {
  anchor: 'Exhibition stand builders in Ahmedabad',
  href: '/exhibition-stand-builders-in-ahmedabad',
}

const CDN = 'https://pub-3142dbc1bfbb47b191e0dca72e867a0f.r2.dev/images/services'

/**
 * Hero images. Hard rule from the publishing spec: real Approach Media
 * project photos only — never stock, never generated, never implied.
 *
 * These three files are verified real project photos, confirmed by the
 * owner's own captions on the services pages where they already render:
 * gallery-1 (custom F&B stall), gallery-4 ("Renewable Energy Expo · 144 sqm ·
 * Double-Decker"), gallery-5 ("Property Expo · 72 sqm · Custom Build").
 * gallery-2 is still a stock placeholder and must not be used.
 *
 * The Dubai post has no verified UAE project photo, so it gets the
 * typographic header fallback (no entry here) — flagged in the build report.
 *
 * The three Batch-2 expo guides each ask for a sector photo — machinery,
 * technology, energy — and mark it [NEEDS CLIENT IMAGE]. None has been
 * supplied and cleared, so all three take the typographic fallback. Adding
 * one is a single entry here once the owner names a real project photo.
 */
export const POST_IMAGES: Record<string, { src: string; alt: string }> = {
  // "Don't Build a Booth" (1 Dec 2026): the INIT stand's own portfolio hero
  // from the ACE Tech / ORGATEC batch, the film's third stall. The R2 upload
  // of that batch has to land before the post publishes.
  'build-more-than-a-booth-acetech-orgatec-2026': {
    src: 'https://pub-3142dbc1bfbb47b191e0dca72e867a0f.r2.dev/2026/orgatec-india-mumbai/init/init_exhibition_stall_design_at_ORGATEC_India_Mumbai.webp',
    alt: 'INIT 216 sqm island stand at ORGATEC India 2026, Jio World Convention Centre, Mumbai, with a blush perimeter wall and LED video wall',
  },
  // The PharmaTech 2026 case study: hero named by the owner (the RR Clean
  // Room stand), a real project photo already serving as that project's
  // portfolio hero from the same R2 folder.
  'pharmatech-expo-2026-gandhinagar-14-exhibition-stalls': {
    src: 'https://pub-3142dbc1bfbb47b191e0dca72e867a0f.r2.dev/2026/pharmatech-expo-2026-gandhinagar/r-r-clean-room/r_r_clean_room_exhibition_stall_design_at_Pharmatech_Expo_Gandhinagar.webp',
    alt: '77 sqm three-side-open exhibition stall for RR CleanRoom Projects at PharmaTech Expo 2026, Gandhinagar, with cleanroom partition rooms built on the stand',
  },
  // The iPHEX 2026 case study: the set's largest build, and that project's
  // own portfolio hero from the September import — a real photograph of the
  // show the post is about.
  'iphex-2026-new-delhi-8-exhibition-stalls': {
    src: 'https://pub-3142dbc1bfbb47b191e0dca72e867a0f.r2.dev/2026/iphex-2026-new-delhi/zeon-group-of-companies/zeon_group_of_companies_exhibition_stall_design_at_IPHEX_New_Delhi.webp',
    alt: "Zeon Group's 44 sqm two-side-open exhibition stall at iPHEX 2026, Bharat Mandapam, with a white portal and an orange ceiling grid hung with country flags",
  },
  // The Eleanor award case study. The owner's pack names this hero
  // explicitly: the stall photograph from the portfolio page, landscape, not
  // the 4:5 award collage, which sits inline in the body instead. Same R2
  // folder as that project's own portfolio hero, from the September batch 2
  // import.
  'award-winning-exhibition-stall-design-eleanor-aluminium-bharat-2026': {
    src: 'https://pub-3142dbc1bfbb47b191e0dca72e867a0f.r2.dev/2026/aluminium-bharat-2026/eleanor-industries/eleanor_industries_exhibition_stall_design_at_Aluminium_Bharat_Gandhinagar.webp',
    alt: '110 sqm four-side-open exhibition stall for Eleanor Industries at Aluminium Bharat 2026, Gandhinagar, designed and fabricated by Approach Media',
  },
  'exhibition-stall-design-cost-india': {
    src: `${CDN}/stall-gallery-1.jpg`,
    alt: 'Custom exhibition stall designed and fabricated by Approach Media, showing the finish level that moves cost within the per-sqm range',
  },
  'double-decker-stall-rules-india': {
    src: `${CDN}/stall-gallery-4.jpg`,
    alt: 'Double-decker exhibition stall of 144 sqm designed and built by Approach Media at a renewable energy expo',
  },
  'custom-vs-modular-exhibition-stands-india': {
    src: `${CDN}/stall-gallery-5.jpg`,
    alt: 'Custom-built exhibition stall with an illuminated glass front, fabricated by Approach Media for a property expo',
  },
}
