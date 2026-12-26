import { servicePillars } from './serviceCatalog.js'
import { guides } from './guides.js'

const brand = 'ranfurly Systems, Inc.'
const pages = {
  '/': ['Software Engineering, AI & Cloud', 'ranfurly Systems, Inc. is a software engineering company in San Jose, California, providing digital transformation, custom software, AI workflows and cloud infrastructure.'],
  '/about': ['About the Company', 'Learn about ranfurly Systems, Inc., a San Jose software engineering company delivering custom software, AI solutions and cloud infrastructure.'],
  '/approach': ['Our Engineering Approach', 'Explore our software delivery process, from discovery and architecture through development, deployment and ongoing operations.'],
  '/services': ['Digital Transformation, Software & Cloud Services', 'Explore six service pillars including digital transformation, software development, AI automation, cloud infrastructure and product support.'],
  '/contact': ['Contact', 'Discuss a software, AI or cloud project with ranfurly Systems, Inc. in San Jose, California.'],
  '/privacy': ['Privacy Policy', 'Read how ranfurly Systems, Inc. handles personal information collected through this website and how to make a California privacy request.'],
  '/guides': ['Technical Guides', 'Explore practical n8n workflow automation and MCP integration guides from ranfurly Systems, Inc.'],
}

export const pagePaths = [...Object.keys(pages), ...servicePillars.map(({ slug }) => `/services/${slug}`), ...guides.map(({ slug }) => `/guides/${slug}`)]

export function getPageMetadata(pathname) {
  const pillar = servicePillars.find(({ slug }) => pathname === `/services/${slug}`)
  const guide = guides.find(({ slug }) => pathname === `/guides/${slug}`)
  const [heading, description] = pages[pathname] || (guide ? [guide.title, guide.description] : null) || (pillar
    ? [pillar.title, pillar.intro]
    : ['Page Not Found', 'The requested page could not be found.'])
  const title = pathname === '/' ? `${brand} | Software Engineering, AI & Cloud` : `${heading} | ${brand}`
  return { title, description, url: `https://ranfurly.us${pathname}` }
}
