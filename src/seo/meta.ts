// Single source of truth for page titles, descriptions and canonical URLs.
// Used at runtime (src/hooks/usePageMeta.ts) AND at build time (scripts/prerender-seo.mjs),
// so keep this file free of imports.

export const SITE_URL = 'https://crossfitsouthie.com'
export const SITE_NAME = 'CrossFit Southie'

export interface PageMeta {
  title: string
  description: string
  path: string
  noindex?: boolean
}

// Canonical URLs use a trailing slash (except the home page) because each page is
// published as <route>/index.html, which hosts like GitHub Pages serve at "<route>/".
export const absoluteUrl = (path: string) => {
  const clean = path.replace(/^\/+|\/+$/g, '')
  return clean ? `${SITE_URL}/${clean}/` : `${SITE_URL}/`
}

// Cuts at a word boundary and adds an ellipsis only when text was shortened.
export const truncate = (text: string, max: number) => {
  const flat = text.replace(/\s+/g, ' ').trim()
  if (flat.length <= max) return flat
  return flat.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[.,;:\-–—\s]+$/, '') + '…'
}

export const STATIC_PAGES: Record<string, PageMeta> = {
  '/': {
    path: '/',
    title: 'CrossFit in Boston | South Boston Gym | CrossFit Southie',
    description:
      'Looking for CrossFit in Boston? CrossFit Southie in South Boston offers coached classes for all levels in a 10,000 sq ft gym. Your first class is on us.',
  },
  '/team': {
    path: '/team',
    title: 'Our Coaches | CrossFit Southie',
    description:
      'Meet the coaches at CrossFit Southie in South Boston. Experienced, certified and passionate about helping every athlete reach their goals.',
  },
  '/crossfit-or-strive': {
    path: '/crossfit-or-strive',
    title: 'CrossFit or STRIVE? | CrossFit Southie',
    description:
      'Compare CrossFit and STRIVE (HIIT, HYROX and strength classes) at CrossFit Southie in South Boston and find the right fit. Try a free class.',
  },
  '/pricing': {
    path: '/pricing',
    title: 'Gym Membership Pricing in South Boston | CrossFit Southie',
    description:
      'CrossFit Southie membership options and pricing in South Boston. Monthly memberships you can cancel any time. Start with a free trial class.',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact & Location | CrossFit Southie',
    description:
      'Visit CrossFit Southie at 383 Dorchester Ave, South Boston, MA 02127, between the Broadway and Andrew Red Line stations. Hours, parking and email.',
  },
  '/10-components-physical-fitness': {
    path: '/10-components-physical-fitness',
    title: '10 Components of Physical Fitness | CrossFit Southie',
    description:
      'Endurance, stamina, strength, flexibility, power, speed, coordination, agility, balance and accuracy: the 10 components of fitness, explained.',
  },
  '/southie-showdown': {
    path: '/southie-showdown',
    title: 'Southie Showdown Competition | CrossFit Southie',
    description:
      'The Southie Showdown, CrossFit Southie’s two-day competition: the 2023 event, its divisions and movement standards.',
  },
  '/hero-wod-dork-4': {
    path: '/hero-wod-dork-4',
    title: 'Hero WOD “Dork” Workout and Scaling | CrossFit Southie',
    description:
      'Hero WOD “Dork”: 6 rounds of double-unders, kettlebell swings and burpees, with scaling options, honoring Boston firefighter Michael Kennedy.',
  },
  '/build-that-foundation-crossover-symmetry': {
    path: '/build-that-foundation-crossover-symmetry',
    title: 'Crossover Symmetry for Strong Shoulders | CrossFit Southie',
    description:
      'How to use Crossover Symmetry bands for shoulder activation, recovery and strength, from the CrossFit Southie archive.',
  },
  '/travel-wods': {
    path: '/travel-wods',
    title: 'Travel WODs: No-Equipment Workouts | CrossFit Southie',
    description:
      'Workouts you can do on the road with little or no equipment: runs, squats, push-ups, burpees and Tabata intervals from CrossFit Southie.',
  },
  '/fitness-classes': {
    path: '/fitness-classes',
    title: 'Fitness & Gym Classes in South Boston | CrossFit Southie',
    description:
      'Group fitness classes in South Boston: CrossFit, HIIT, strength and conditioning and HYROX. See class times and prices. First class free.',
  },
  '/schedule': {
    path: '/schedule',
    title: 'Class Schedule | CrossFit Southie',
    description:
      'Weekly class schedule at CrossFit Southie in South Boston: CrossFit, STRIVE HIIT, Strength & Conditioning and HYROX, early morning to evening.',
  },
  '/what-to-expect': {
    path: '/what-to-expect',
    title: 'What to Expect at Your First Class | CrossFit Southie',
    description:
      'New to CrossFit or STRIVE? See what to expect at your free first class at CrossFit Southie in South Boston, plus one-on-one intros and Fundamentals.',
  },
}

const withArticle = (role: string) => `${/^[aeiou]/i.test(role) ? 'an' : 'a'} ${role}`

export const coachMeta = (coach: { name: string; slug: string; role: string; certifications?: string[] }): PageMeta => {
  const certs = (coach.certifications || []).slice(0, 2)
  const certSentence = certs.length
    ? ` Certifications include ${certs.join(' and ')}.`
    : ' Book a free class and train with our coaching team.'
  return {
    path: `/coaches/${coach.slug}`,
    title: `${coach.name} - ${coach.role} | ${SITE_NAME}`,
    description: truncate(
      `Meet ${coach.name}, ${withArticle(coach.role.replace(' | ', ' and '))} at ${SITE_NAME} in South Boston, MA.${certSentence}`,
      158
    ),
  }
}

// Display names used in titles (the on-page program names have inconsistent casing).
const PROGRAM_SEO_NAMES: Record<string, string> = {
  ssc: 'STRIVE Strength & Conditioning',
  'personal-training': 'Personal Training',
}

export const programMeta = (program: { name: string; slug: string; parent?: string; shortDescription: string; seoTitle?: string; seoDescription?: string }): PageMeta => {
  const name = PROGRAM_SEO_NAMES[program.slug] || program.name
  return {
    path: program.parent ? `/programs/${program.parent}/${program.slug}` : `/programs/${program.slug}`,
    title: program.seoTitle || `${name} in South Boston, MA | ${SITE_NAME}`,
    description: truncate(program.seoDescription || `${program.shortDescription} Classes at ${SITE_NAME} in South Boston, MA.`, 158),
  }
}

export const notFoundMeta = (path = '/404'): PageMeta => ({
  path,
  title: `Page Not Found | ${SITE_NAME}`,
  description: `Sorry, we couldn't find that page. Head back to the ${SITE_NAME} home page.`,
  noindex: true,
})

// Person + breadcrumb structured data for a coach page.
export const coachSchema = (coach: { name: string; slug: string; role: string; bio: string; image?: string; certifications?: string[] }) => {
  const url = absoluteUrl(`/coaches/${coach.slug}`)
  const gym = { '@id': `${SITE_URL}/#gym` }
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${url}#person`,
    name: coach.name,
    jobTitle: coach.role,
    description: truncate(coach.bio, 300),
    url,
    image: coach.image ? encodeURI(`${SITE_URL}${coach.image}`) : undefined,
    worksFor: gym,
    knowsAbout: coach.certifications?.length ? coach.certifications : undefined,
  }
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Our Team', item: absoluteUrl('/team') },
      { '@type': 'ListItem', position: 3, name: coach.name, item: url },
    ],
  }
  return { person, breadcrumb }
}
