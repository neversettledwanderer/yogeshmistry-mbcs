import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { renderHome, renderServices, renderPrivacy, profile, projects, serviceTiers } from '../.cache/services-render/render-services.js'

const origin = 'https://www.yogeshmistry.com'
const template = await readFile('dist/index.html', 'utf8')
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const ref = id => ({ '@id': `${origin}/#${id}` })
const person = { '@type': 'Person', ...ref('person'), name: profile.name, honorificSuffix: profile.credential,
  url: `${origin}/`, jobTitle: 'AI Generalist', description: profile.bio,
  sameAs: profile.socials.filter(item => item.url.startsWith('https:')).map(item => item.url),
  knowsAbout: ['AI adoption', 'Workflow automation', 'AI implementation'] }
const website = { '@type': 'WebSite', ...ref('website'), name: profile.brandName,
  alternateName: 'Yogesh Mistry AI and Automation Services', url: `${origin}/`, publisher: ref('person'), inLanguage: 'en-GB' }
const services = serviceTiers.flatMap(tier => tier.services).map(service => ({
  '@type': 'Service', '@id': `${origin}/services/#${service.id}`, name: service.name,
  description: `${service.summary} ${service.note || ''} ${service.scope}`.trim(),
  serviceType: service.name, provider: ref('person'), areaServed: 'United Kingdom',
  url: `${origin}/services/#${service.id}`,
  // Preserve the visible “From” qualification; it is not a fixed-price offer.
  offers: { '@type': 'Offer', url: `${origin}/services/#${service.id}`, description: service.price,
    priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'GBP',
      [service.price.startsWith('From') ? 'minPrice' : 'price']: Number(service.price.replace(/[^\d.]/g, '')) } },
}))
const works = projects.map((project, i) => ({ '@type': 'CreativeWork', ...ref(`project-${i + 1}`),
  name: project.name, description: project.description, creativeWorkStatus: project.stage, creator: ref('person') }))
const pages = [
  { file: 'index.html', path: '/', title: 'Yogesh Mistry MBCS | AI & Automation Services',
    description: 'AI and automation services by Yogesh Mistry MBCS: practical AI sessions from £39, AI adoption, workflow automation and prototype support for UK small businesses.',
    body: renderHome(), graph: [person, website, { '@type': 'WebPage', ...ref('webpage'), url: `${origin}/`,
      name: 'Yogesh Mistry MBCS — AI and Automation Services', isPartOf: ref('website'), about: ref('person'),
      mentions: services.map(service => ({ '@id': service['@id'] })), hasPart: works.map(work => ({ '@id': work['@id'] })) }, ...services, ...works] },
  { file: 'services/index.html', path: '/services/', title: 'AI & Automation Services and Pricing | Yogesh Mistry MBCS',
    description: 'Explore seven AI and automation services from Yogesh Mistry MBCS: AI Quick Start £39, productivity support, AI adoption, opportunity assessment and workflow automation.',
    body: renderServices(), staticOnly: true, graph: [person, website, { '@type': 'CollectionPage', '@id': `${origin}/services/#webpage`,
      url: `${origin}/services/`, name: 'AI and Automation Services and Pricing', isPartOf: ref('website'),
      mainEntity: { '@type': 'ItemList', itemListElement: services.map((service, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@id': service['@id'] } })) } }, ...services] },
  { file: 'privacy/index.html', path: '/privacy/', title: 'Privacy Notice — Yogesh Mistry',
    description: 'How Yogesh Mistry handles personal information from website and service enquiries, including your privacy rights and contact details.',
    body: renderPrivacy(), graph: [person, website, { '@type': 'WebPage', '@id': `${origin}/privacy/#webpage`,
      url: `${origin}/privacy/`, name: 'Privacy Notice — Yogesh Mistry', isPartOf: ref('website') }] },
  { file: '404.html', path: '/404.html', title: 'Page not found | Yogesh Mistry MBCS',
    description: 'This page could not be found. Return to Yogesh Mistry MBCS at yogeshmistry.com.', staticOnly: true, noindex: true, graph: [],
    body: '<main class="min-h-screen bg-[#f7f5f1] px-6 py-24 text-neutral-800"><h1 class="text-4xl font-semibold mb-6">Page not found</h1><p>The address may be incorrect or the page may have moved.</p><a class="underline" href="/">Return to Yogesh Mistry MBCS</a></main>' },
]
for (const page of pages) {
  let html = template
    .replace(/<title>.*?<\/title>/s, `<title>${escape(page.title)}</title>`)
    .replace(/(<meta\s+(?:property="og:title"|name="twitter:title")\s+content=")[^"]*/g, (_, prefix) => prefix + escape(page.title))
    .replace(/(<meta\s+(?:name="description"|property="og:description"|name="twitter:description")\s+content=")[^"]*/g, (_, prefix) => prefix + escape(page.description))
    .replace(/<link rel="canonical"[^>]*>/, page.noindex ? '' : `<link rel="canonical" href="${origin}${page.path}" />`)
    .replace(/<meta property="og:url"[^>]*>/, page.noindex ? '' : `<meta property="og:url" content="${origin}${page.path}" />`)
    .replace('<div id="root"></div>', () => `<div id="root">${page.body}</div>`)
  // The catalogue keeps native links/disclosures and needs no browser JavaScript.
  if (page.staticOnly) html = html.replace(/<script\b[^>]*>[^]*?<\/script>/g, '')
  const metadata = `<meta name="robots" content="${page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />
<meta property="og:site_name" content="${profile.brandName}" />
<meta property="og:locale" content="en_GB" />
<meta property="og:image:alt" content="Abstract flowing ribbons — Yogesh Mistry MBCS" />
<meta name="twitter:image:alt" content="Abstract flowing ribbons — Yogesh Mistry MBCS" />`
  const schema = page.graph.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': page.graph }).replaceAll('<', '\\u003c')}</script>` : ''
  html = html.replace('</head>', `${metadata}\n${schema}\n</head>`)
  await mkdir(`dist/${page.file.split('/').slice(0, -1).join('/')}`, { recursive: true })
  await writeFile(`dist/${page.file}`, html.replace(/^[ \t]+$/gm, ''))
}
