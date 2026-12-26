import { servicePillars } from './serviceCatalog.js'
import { getPageMetadata } from './pageMetadata.js'
import { serviceTopics } from './serviceTopics.js'
import { guides } from './guides.js'

const origin = 'https://ranfurly.us'
const organizationId = `${origin}/#organization`

function serviceNode(pillar) {
  const url = `${origin}/services/${pillar.slug}`
  return {
    '@type': 'Service', '@id': `${url}#service`, url,
    name: pillar.title, serviceType: pillar.short, description: pillar.intro,
    provider: { '@id': organizationId },
  }
}

export function getStructuredData(pathname) {
  const pillar = servicePillars.find(({ slug }) => pathname === `/services/${slug}`)
  const guide = guides.find(({ slug }) => pathname === `/guides/${slug}`)
  const graph = [
    {
      '@type': 'Organization', '@id': organizationId,
      name: 'ranfurly Systems, Inc.', url: `${origin}/`,
      logo: `${origin}/ranfurly-logo-dark.png`, email: 'hello@ranfurly.us',
      telephone: '+1-408-915-5585',
      description: 'San Jose, California software engineering company building custom software, AI workflows and cloud infrastructure.',
      address: { '@type': 'PostalAddress', streetAddress: '2880 Zanker Rd', addressLocality: 'San Jose', addressRegion: 'CA', postalCode: '95134', addressCountry: 'US' },
    },
    { '@type': 'WebSite', '@id': `${origin}/#website`, url: `${origin}/`, name: 'ranfurly Systems, Inc.', publisher: { '@id': organizationId } },
  ]
  if (pathname !== '/') {
    const names = { '/about': 'About', '/approach': 'Approach', '/contact': 'Contact', '/services': 'Services', '/privacy': 'Privacy Policy', '/guides': 'Guides' }
    const crumbs = [['Home', `${origin}/`]]
    if (pillar) crumbs.push(['Services', `${origin}/services`], [pillar.short, `${origin}${pathname}`])
    else if (guide) crumbs.push(['Guides', `${origin}/guides`], [guide.title, `${origin}${pathname}`])
    else if (names[pathname]) crumbs.push([names[pathname], `${origin}${pathname}`])
    if (crumbs.length > 1) graph.push({
      '@type': 'BreadcrumbList', '@id': `${origin}${pathname}#breadcrumbs`,
      itemListElement: crumbs.map(([name, item], index) => ({ '@type': 'ListItem', position: index + 1, name, item })),
    })
  }
  if (pillar) graph.push(serviceNode(pillar))
  if (guide) graph.push({ '@type': 'Article', '@id': `${origin}${pathname}#article`, headline: guide.title, description: guide.description, mainEntityOfPage: `${origin}${pathname}`, author: { '@id': organizationId }, publisher: { '@id': organizationId } })
  const topicGroup = pillar?.slug === 'ai-automation' ? 'automation' : pillar?.slug === 'cloud-devops' ? 'cloud' : null
  if (topicGroup) {
    for (const topic of serviceTopics[topicGroup]) {
      const url = `${origin}${pathname}`
      graph.push({
        '@type': 'Service', '@id': `${url}#${topic.id}-service`, url: `${url}#${topic.id}`,
        name: topic.title, description: `${topic.description} ${topic.scope}`,
        provider: { '@id': organizationId },
      })
    }
  }
  if (pathname === '/services') graph.push(...servicePillars.map(serviceNode))
  const { title, description, url } = getPageMetadata(pathname)
  graph.push({ '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': `${origin}/#website` }, ...(pillar ? { mainEntity: { '@id': `${url}#service` } } : {}) })
  return { '@context': 'https://schema.org', '@graph': graph }
}

export const serializeStructuredData = (pathname) => JSON.stringify(getStructuredData(pathname)).replaceAll('<', '\\u003c')
