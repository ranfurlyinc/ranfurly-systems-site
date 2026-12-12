import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Cloud,
  Gauge,
  Layers3,
  Mail,
  MapPin,
  Menu,
  Network,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
  X,
  ChevronDown,
} from 'lucide-react'
import { servicePath, servicePillars } from './serviceCatalog.js'
import { ServicesOverview, ServicePage } from './ServicesPages.jsx'

const fiverrUrl = 'https://www.fiverr.com/dexecutioner'
const contactEmail = 'hello@ranfurly.us'
const whatsappUrl = 'https://wa.me/14089155585'
const address = '2880 Zanker Rd, San Jose, CA 95134, USA'
const servicePillarIcons = [Braces, Sparkles, Cloud, ShieldCheck, Layers3]
const homeServiceCards = [
  { title: 'Software Engineering', description: 'Design and build web, mobile, SaaS, and API products around your users and business workflows.', highlights: ['Custom apps', 'SaaS & MVPs', 'APIs'] },
  { title: 'AI & Automation', description: 'Add useful AI features, document workflows, and automation to products and daily operations.', highlights: ['AI features', 'Document AI', 'Automation'] },
  { title: 'Cloud & DevOps', description: 'Prepare cloud infrastructure, containers, and delivery pipelines to run and evolve your software.', highlights: ['Cloud deploys', 'Containers', 'CI/CD'] },
  { title: 'Secure Engineering', description: 'Build with security in mind, with specialist SecurityWall collaboration where a project calls for it.', highlights: ['Secure builds', 'Security partner', 'Remediation'] },
  { title: 'Product Quality & Support', description: 'Test, modernize, troubleshoot, and maintain applications as your users and requirements change.', highlights: ['Testing', 'Modernization', 'Maintenance'] },
]

const engagements = [
  {
    need: 'Launch an MVP or SaaS product',
    category: 'PRODUCT DEVELOPMENT',
    heading: 'Turn your idea into a product people can use.',
    description: 'We design and develop custom software, from the interface and backend to databases, authentication, and third-party integrations. Whether you’re validating an idea with an MVP or building a SaaS platform, we take it from clear requirements toward a production-ready release.',
    deliverables: ['Full-stack web applications', 'SaaS platforms and MVPs', 'Backend systems and APIs', 'Database architecture and integrations', 'Authentication and user management', 'Third-party and payment integrations'],
    technologyGroups: [
      { label: 'Frontend & mobile', tools: ['TypeScript', 'React.js', 'Next.js', 'React Native'] },
      { label: 'Backend & data', tools: ['Node.js', 'PostgreSQL', 'Prisma', 'Supabase Auth'] },
    ],
  },
  {
    need: 'Add AI to an existing product',
    category: 'AI & PRODUCT INTEGRATION',
    heading: 'Make AI useful inside the product you already have.',
    description: 'We connect AI capabilities to your product’s workflows, data, and existing services. Start with a clear user or business need, then shape a practical feature or document workflow that fits your application.',
    deliverables: ['AI-powered product features', 'LLM and API integrations', 'Document processing workflows', 'Connected tools and business data', 'Review and exception handling', 'Application integration and deployment'],
    technologyGroups: [
      { label: 'Application', tools: ['TypeScript', 'React.js', 'Node.js', 'Python'] },
      { label: 'Data & search', tools: ['PostgreSQL', 'Typesense', 'Firebase'] },
    ],
  },
  {
    need: 'Containerize an existing application',
    category: 'CONTAINER ENGINEERING',
    heading: 'Make your application easier to run consistently.',
    description: 'We package your existing application into containers, resolve build and runtime issues, and document how to run it across development and deployment environments.',
    deliverables: ['Dockerfiles and Compose configuration', 'Application and service containers', 'Environment and dependency setup', 'Image build and runtime troubleshooting', 'Deployment-ready configuration', 'Run instructions and handover notes'],
    technologyGroups: [
      { label: 'Containers', tools: ['Docker', 'Kubernetes'] },
      { label: 'Application & delivery', tools: ['Node.js', 'GitHub Actions', 'GitHub'] },
    ],
  },
  {
    need: 'Automate builds and deployments',
    category: 'CI/CD & RELEASES',
    heading: 'Move each change through a clear, repeatable release process.',
    description: 'We configure delivery pipelines that automate the agreed build, validation, and deployment steps. Your team gets a more consistent route from code change to release, with clear setup and handover.',
    deliverables: ['Automated build and release workflows', 'Test and quality checks in the pipeline', 'Deployment steps and environment configuration', 'Repository and secret configuration', 'Failure visibility and troubleshooting', 'Pipeline documentation and team handover'],
    technologyGroups: [
      { label: 'CI/CD & repositories', tools: ['GitHub Actions', 'GitHub', 'Turborepo'] },
      { label: 'Testing & quality', tools: ['Playwright', 'QASE', 'Postman'] },
    ],
  },
  {
    need: 'Deploy to cloud or Kubernetes',
    category: 'CLOUD & INFRASTRUCTURE',
    heading: 'Put your application on infrastructure built for its needs.',
    description: 'We prepare cloud environments and container deployments around your application, operations, and delivery requirements. Cloud, Kubernetes, and infrastructure-as-code choices are scoped to the project.',
    deliverables: ['Cloud architecture and environment setup', 'Application deployment and migration', 'Docker and Kubernetes configuration', 'Infrastructure as code', 'Production verification and documentation', 'Monitoring and maintenance planning'],
    technologyGroups: [
      { label: 'Cloud platforms', tools: ['AWS', 'Microsoft Azure', 'Google Cloud Platform'] },
      { label: 'Infrastructure & delivery', tools: ['Docker', 'Kubernetes', 'Terraform', 'Vercel'] },
    ],
  },
  {
    need: 'Resolve a delivery or infrastructure issue',
    category: 'TROUBLESHOOTING & RELIABILITY',
    heading: 'Find what’s blocking delivery and fix the right layer.',
    description: 'We investigate application delivery and infrastructure problems, identify the affected layer, and work through an agreed fix. You get a clear account of what changed and practical next steps for your team.',
    deliverables: ['Issue diagnosis across app and infrastructure', 'Docker, Kubernetes, and CI/CD troubleshooting', 'Cloud and configuration fixes', 'Targeted reliability improvements', 'Verification of the agreed resolution', 'Technical notes and recommended next steps'],
    technologyGroups: [
      { label: 'Operations & infrastructure', tools: ['Docker', 'Kubernetes', 'Terraform', 'Sentry'] },
      { label: 'Delivery & data', tools: ['GitHub Actions', 'PostgreSQL', 'Vercel'] },
    ],
  },
]

const technologyStack = [
  { name: 'TypeScript', logo: '6a2ea986de5c19bff7484388_typscript.svg' },
  { name: 'Zod', logo: '6aaa8b24fcd500e156e0e41c_icon%20(1).png' },
  { name: 'React.js', logo: '6a2ea986ff6ee0eb74eb9adb_react.svg' },
  { name: 'React Native', logo: '6a2ea986ff6ee0eb74eb9adb_react.svg' },
  { name: 'Shadcn', logo: '6aebd13980abfd9659fbe7c0_Shadcn.png', monochrome: true },
  { name: 'Tailwind CSS', logo: '6aebd1397860ffa7840237f3_Tailwind%20CSS.png' },
  { name: 'React Hook Form', logo: '6aebd139b77ba7adee7459c0_React%20Hook%20Form.png' },
  { name: 'i18next', logo: '6aebd1399424f15c281ecc4b_i18next.png' },
  { name: 'Next.js', logo: '65ef2477e53824fb010b5e60_next.js.png', monochrome: true },
  { name: 'tRPC', logo: '6aebd2c81caa85113398c7d8_tRPC.png' },
  { name: 'Node.js', logo: '65ef246828f175600449f520_node.js.png' },
  { name: 'Python', logo: '6a2ea986810063a4339fc7c0_python.svg' },
  { name: 'JWT (JSON Web Token)', logo: '6aebd2c83515fb85c9b4e4e3_JWT.png' },
  { name: 'Prisma', logo: '6aebd2c83e0c9ab9cfd97809_Prisma.png' },
  { name: 'PostgreSQL', logo: '65ef24681c59e6d7d90713b3_postgresql.png' },
  { name: 'PostGIS', logo: '6aebd2c865573ada8f461a0e_PostGIS.png' },
  { name: 'Supabase Auth', logo: '6aebd37d03c443bccbce5b01_Supabase%20AUth.png' },
  { name: 'Typesense', logo: '6aebd37dd521c3c3693d919b_Typesense.png' },
  { name: 'Firebase', logo: '6aebd37d3b2f603b308c18a3_Firebase.png' },
  { name: 'Vercel', logo: '6aebd37da02fac73a009909e_Vercel.png', monochrome: true },
  { name: 'Sentry', logo: '6aebd37da2b02c7e5bbdbb83_Sentry.png' },
  { name: 'Terraform', logo: '6aebd37de303ff7450eae083_Terraform.png' },
  { name: 'GitHub', logo: '65ef2468c40fcc781bcdd7e8_github.png', monochrome: true },
  { name: 'Turborepo', logo: '6aebd37dbca3b9ea07ee24d5_Turborepo.png' },
  { name: 'Google Cloud Platform', logo: '65ef24661cf6776bde7c92fa_google_cloud.png' },
  { name: 'AWS', logo: '6a2ea98699f47e772c6cbd14_aws.svg' },
  { name: 'Microsoft Azure', logo: '6aebd38861b54d1d14f422d9_Microsoft%20Azure.png' },
  { name: 'QASE', logo: '6aebd37d773e9676cde9758c_QASE.png' },
  { name: 'Postman', logo: '6aebd37dd1b9373fbe6b1aec_Postman.png' },
  { name: 'Playwright', logo: '6aebd37d0925f4c93545a906_Playwright.png' },
  { name: 'Angular', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' },
  { name: 'PHP', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
  { name: 'Laravel', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
  { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
  { name: 'GitHub Actions', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg' },
]

const technologyLogoBase = 'https://cdn.prod.website-files.com/65d8a073ff21367ff62a8eba/'

const steps = [
  {
    title: 'A dedicated engineering team',
    description: 'A consistent team learns your context and owns delivery through agreed milestones.',
  },
  {
    title: 'Direct access to your engineers',
    description: 'Speak with the people doing the work, so questions and decisions stay close to implementation.',
  },
  {
    title: 'Visible milestones',
    description: 'Follow clear scope, regular working reviews, and progress at every checkpoint.',
  },
  {
    title: 'Built around your business',
    description: 'Software shaped for your users, workflows, and goals.',
  },
  {
    title: 'Support beyond launch',
    description: 'Ongoing maintenance and technical support help your product evolve with changing needs.',
  },
]

const differentiators = [
  {
    title: 'AI-First Engineering',
    description: 'We add AI when it solves a real product or operations need—from intelligent features to document workflows and automation.',
  },
  {
    title: 'Systems That Scale',
    description: 'We connect products, backends, and infrastructure with maintainable foundations that can evolve as usage and needs grow.',
  },
  {
    title: 'Faster, Smarter Delivery',
    description: 'Clear milestones and thoughtful automation reduce repeat work and keep progress visible through release.',
  },
  {
    title: 'Business-Driven Engineering',
    description: 'We start with the business goal and user need, then shape the technical work around your priorities and constraints.',
  },
  {
    title: 'End-to-End Delivery',
    description: 'One engineering partner connects discovery, application development, integrations, cloud deployment, and ongoing support.',
  },
  {
    title: 'Security-Conscious Development',
    description: 'We build with security in mind and coordinate with SecurityWall.co when a project calls for specialist security expertise.',
    featured: true,
  },
]

function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? ' brand--footer' : ''}`} href="/" aria-label="RanFurly Systems home">
      <span className="brand__mark" aria-hidden="true">R</span>
      <span>RanFurly Systems, Inc.</span>
    </a>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const menuCloseTimer = useRef(null)

  useEffect(() => {
    let previousY = window.scrollY
    const updateHeader = () => {
      const currentY = window.scrollY
      setIsScrolled(currentY > 12)
      if (currentY < 100 || currentY < previousY - 6) setIsHidden(false)
      else if (currentY > previousY + 8 && currentY > 180 && !menuOpen && !servicesOpen) setIsHidden(true)
      previousY = currentY
    }
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [menuOpen, servicesOpen])

  const closeMenu = () => setMenuOpen(false)
  const cancelServicesClose = () => window.clearTimeout(menuCloseTimer.current)
  const scheduleServicesClose = () => {
    cancelServicesClose()
    menuCloseTimer.current = window.setTimeout(() => setServicesOpen(false), 250)
  }

  return (
    <header className={`site-header${isScrolled ? ' site-header--scrolled' : ''}${isHidden ? ' site-header--hidden' : ''}`} onMouseEnter={cancelServicesClose} onMouseLeave={scheduleServicesClose}>
      <div className="container">
        <nav className="nav" aria-label="Main navigation">
          <Brand />
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <div id="primary-navigation" className={`nav__links${menuOpen ? ' nav__links--open' : ''}`}>
            <a href="/" onClick={closeMenu}>Home</a>
            <div className={`nav-services${servicesOpen ? ' nav-services--open' : ''}`} onMouseEnter={() => { cancelServicesClose(); setServicesOpen(true) }} onKeyDown={(event) => { if (event.key === 'Escape') setServicesOpen(false) }}>
              <button className="nav-services__trigger" type="button" aria-expanded={servicesOpen} onClick={() => setServicesOpen((open) => !open)}>Services <ChevronDown size={15} aria-hidden="true" /></button>
              {servicesOpen && <div className="services-menu" id="services-mega-menu">
                <div className="services-menu__intro"><div><p className="eyebrow"><span /> RANFURLY / CAPABILITIES</p><h2>What we build</h2><p>Explore our engineering capabilities, from the first product idea to production and ongoing support.</p></div><a href="/services" onClick={() => { setServicesOpen(false); closeMenu() }}>All services <ArrowUpRight size={15} aria-hidden="true" /></a></div>
                <div className="services-menu__grid">
                  {servicePillars.map((pillar) => <section className="services-menu__pillar" key={pillar.slug}>
                    <div className="services-menu__pillar-heading"><a href={servicePath(pillar.slug)} onClick={() => { setServicesOpen(false); closeMenu() }}>{pillar.title}<ArrowUpRight size={15} aria-hidden="true" /></a></div>
                    <p>{pillar.menuDescription}</p>
                    <a className="services-menu__explore" href={servicePath(pillar.slug)} onClick={() => { setServicesOpen(false); closeMenu() }}>Pillar overview <ArrowRight size={14} aria-hidden="true" /></a>
                  </section>)}
                </div>
                <div className="services-menu__footer"><p><strong>Not sure what you need?</strong> Tell us what you’re trying to build or improve. We’ll help identify the right approach.</p><a className="button button--small" href="/contact" onClick={() => { setServicesOpen(false); closeMenu() }}>Discuss your project <ArrowRight size={15} aria-hidden="true" /></a></div>
              </div>}
            </div>
            <a href="/#why-ranfurly" onClick={closeMenu}>About</a>
            <a className="button button--small" href="/contact" onClick={closeMenu}>
              Discuss your project <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}

function HeroArt() {
  const cardRef = useRef(null)
  const manualPauseUntil = useRef(0)
  const keyboardFocusWithin = useRef(false)
  const pointerWithin = useRef(false)
  const [activeNode, setActiveNode] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [hasEntered, setHasEntered] = useState(false)
  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  const nodes = [
    { label: 'Software', Icon: Braces, description: 'Applications, platforms, and APIs built around your business and the people who use them.' },
    { label: 'AI & Automation', Icon: Sparkles, description: 'Useful AI features and automated workflows connected to real business operations.' },
    { label: 'Cloud & DevOps', Icon: Cloud, description: 'Cloud foundations and delivery pipelines that keep products ready to run and evolve.' },
    { label: 'Security', Icon: ShieldCheck, description: 'Security-minded engineering, with specialist support coordinated when a project calls for it.' },
  ]

  useEffect(() => {
    const element = cardRef.current
    if (!element) return undefined
    if (!('IntersectionObserver' in window)) {
      setIsVisible(true)
      setHasEntered(true)
      return undefined
    }
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting)
      if (entry.isIntersecting) setHasEntered(true)
    }, { threshold: 0.15 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible || prefersReducedMotion) return undefined
    const interval = window.setInterval(() => {
      if (!keyboardFocusWithin.current && !pointerWithin.current && Date.now() >= manualPauseUntil.current) {
        setActiveNode((active) => (active + 1) % nodes.length)
      }
    }, 3600)
    return () => window.clearInterval(interval)
  }, [isVisible, prefersReducedMotion, nodes.length])

  function selectNode(index) {
    setActiveNode(index)
    manualPauseUntil.current = Date.now() + 8000
  }
  const ActiveIcon = nodes[activeNode].Icon

  return (
    <div className="hero-art">
      <div className="hero-art__glow" />
      <div ref={cardRef} className={`delivery-card${hasEntered ? ' delivery-card--entered' : ''}${!isVisible ? ' delivery-card--paused' : ''}`}>
        <div className="engineering-card__headline">
          <span className="delivery-card__overline">One team across the lifecycle</span>
          <h2>From idea <em>to in use.</em></h2>
        </div>
        <div
          className={`engineering-network engineering-network--active-${activeNode}`}
          role="group"
          aria-label="Interactive engineering disciplines"
          onMouseEnter={() => { pointerWithin.current = true }}
          onMouseLeave={() => {
            pointerWithin.current = false
            manualPauseUntil.current = Date.now() + 1000
          }}
          onFocusCapture={() => { keyboardFocusWithin.current = true }}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              keyboardFocusWithin.current = false
              manualPauseUntil.current = Date.now() + 1000
            }
          }}
        >
          <svg className="engineering-network__lines" viewBox="0 0 380 280" aria-hidden="true" focusable="false">
            <path className="network-line network-line--software" d="M190 112 C190 95 190 78 190 62" />
            <path className="network-line network-line--travel network-line--software" d="M190 112 C190 95 190 78 190 62" />
            <path className="network-line network-line--delay-1 network-line--ai" d="M218 140 C248 140 283 140 315 140" />
            <path className="network-line network-line--travel network-line--delay-1 network-line--ai" d="M218 140 C248 140 283 140 315 140" />
            <path className="network-line network-line--delay-2 network-line--cloud" d="M190 168 C190 185 190 202 190 218" />
            <path className="network-line network-line--travel network-line--delay-2 network-line--cloud" d="M190 168 C190 185 190 202 190 218" />
            <path className="network-line network-line--delay-3 network-line--security" d="M162 140 C132 140 97 140 65 140" />
            <path className="network-line network-line--travel network-line--delay-3 network-line--security" d="M162 140 C132 140 97 140 65 140" />
          </svg>
          <span className="engineering-network__center" aria-hidden="true">R</span>
          {nodes.map(({ label, Icon }, index) => (
            <button
              className={`engineering-node engineering-node--${index}${activeNode === index ? ' engineering-node--active' : ''}`}
              key={label}
              type="button"
              aria-label={`${label}: ${nodes[index].description}`}
              aria-pressed={activeNode === index}
              onMouseEnter={() => selectNode(index)}
              onFocus={() => selectNode(index)}
              onClick={() => selectNode(index)}
            >
              <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
        <div className="engineering-card__detail" aria-live="off" aria-atomic="true">
          <span className="engineering-card__detail-icon"><ActiveIcon size={22} strokeWidth={1.7} aria-hidden="true" /></span>
          <div><span className="engineering-card__detail-label">{nodes[activeNode].label}</span><p>{nodes[activeNode].description}</p></div>
        </div>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="eyebrow"><span /> Your end-to-end engineering partner</p>
          <h1>We build software that moves businesses <em>forward.</em></h1>
          <p className="hero__intro">
            RanFurly designs and builds custom software, SaaS platforms, AI-powered applications and cloud infrastructure. From your first MVP to complex business systems, we bring the engineering together to build, deploy and maintain reliable products.
          </p>
          <div className="hero__actions">
            <a className="button" href="/contact">
              Discuss Your Project <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="text-link" href="#services">Explore Services <ArrowRight size={15} aria-hidden="true" /></a>
          </div>
          <p className="hero__note">Plan · Design · Build · Integrate · Secure · Deploy · Maintain</p>
        </div>
        <HeroArt />
      </div>
    </section>
  )
}

function Engagements() {
  const [selected, setSelected] = useState(0)
  const engagement = engagements[selected]
  const EngagementIcon = [Layers3, Sparkles, Braces, Network, Cloud, Gauge][selected]

  return (
    <section className="engagements section" id="delivery" aria-labelledby="engagements-heading">
      <div className="container">
        <div className="engagements__heading">
          <p className="eyebrow"><span /> How we help</p>
          <h2 id="engagements-heading">From your next challenge<br />to a <em>working solution.</em></h2>
        </div>
        <div className="engagement-console">
          <div className="engagement-console__bar">
            <span className="engagement-console__dots" aria-hidden="true"><i /><i /><i /></span>
            <span>RANFURLY / DELIVERY CAPABILITIES</span>
          </div>
          <div className="engagement-console__body">
            <div className="engagement-picker" role="group" aria-label="Choose a project need">
              <p className="engagement-picker__prompt">What do you need to move forward?</p>
              {engagements.map((item, index) => (
                <button
                  className={`engagement-option${selected === index ? ' engagement-option--active' : ''}`}
                  type="button"
                  key={item.need}
                  aria-pressed={selected === index}
                  aria-controls="engagement-detail"
                  onClick={() => setSelected(index)}
                >
                  <span>{item.need}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              ))}
            </div>
            <article className="engagement-detail" id="engagement-detail" key={selected} aria-live="polite">
              <div className="engagement-detail__top">
                <span className="engagement-detail__eyebrow">SELECTED CAPABILITY / {engagement.category}</span>
                <span className="engagement-detail__icon"><EngagementIcon size={21} strokeWidth={1.7} aria-hidden="true" /></span>
              </div>
              <h3>{engagement.heading}</h3>
              <p>{engagement.description}</p>
              <div className="engagement-detail__deliverables">
                <h4>What we deliver</h4>
                <ul>{engagement.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <a href="/contact" className="engagement-detail__link">Discuss your project <ArrowUpRight size={15} aria-hidden="true" /></a>
            </article>
          </div>
          <div className="engagement-stack" aria-label="Selected technologies">
            <div className="engagement-stack__heading">
              <span>Selected technologies</span>
              <p>Chosen to fit your project</p>
            </div>
            <div className="engagement-stack__groups">
              {engagement.technologyGroups.map((group) => (
                <div className="engagement-stack__group" key={group.label}>
                  <h4>{group.label}</h4>
                  <div className="engagement-stack__tools">
                    {group.tools.map((name) => {
                      const technology = technologyStack.find((item) => item.name === name)
                      if (!technology) return null
                      return (
                        <span className="technology-badge" key={technology.name}>
                          <img
                            className={technology.monochrome ? 'technology-badge__logo technology-badge__logo--monochrome' : 'technology-badge__logo'}
                            src={technology.logo.startsWith('http') ? technology.logo : `${technologyLogoBase}${technology.logo}`}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            decoding="async"
                            onError={(event) => { event.currentTarget.style.display = 'none' }}
                          />
                          <span>{technology.name}</span>
                        </span>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> Engineering capabilities</p>
            <h2>Engineering for the <em>full product journey.</em></h2>
          </div>
          <p>From the first release to scaling, security, and ongoing improvement, bring the essential engineering together with one team.</p>
        </div>
        <div className="service-grid">
          {servicePillars.map((pillar, index) => {
            const Icon = servicePillarIcons[index]
            const card = homeServiceCards[index]
            return <article className="service-card" key={pillar.slug}>
              <div className="service-card__top">
                <div className="service-card__icon"><Icon size={21} strokeWidth={1.7} aria-hidden="true" /></div>
                <h3>{card.title}</h3>
              </div>
              <p>{card.description}</p>
              <ul className="service-card__capabilities">
                {card.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              <a className="service-card__link" href={servicePath(pillar.slug)}>Explore this pillar <ArrowUpRight size={15} aria-hidden="true" /></a>
            </article>
          })}
        </div>
        <p className="services-footnote"><span aria-hidden="true">✳</span> <a href="/services">Explore all five service pillars <ArrowRight size={14} aria-hidden="true" /></a></p>
      </div>
    </section>
  )
}

function WhyRanFurly() {
  return (
    <section className="why section" id="why-ranfurly" aria-labelledby="why-heading">
      <div className="container">
        <div className="why__heading">
          <p className="why__kicker">RANFURLY <span>/</span> OUR DIFFERENCE</p>
          <div className="why__heading-row">
            <h2 id="why-heading">Why RanFurly</h2>
            <p>Clear ownership, practical engineering, and your business goals in view at every stage.</p>
          </div>
        </div>
        <div className="why-grid">
          {differentiators.map(({ title, description, featured }) => (
            <article className={`why-card${featured ? ' why-card--featured' : ''}`} key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Approach() {
  return (
    <section className="section approach" id="approach">
      <div className="container approach__grid">
        <div className="approach__intro">
          <p className="eyebrow"><span /> A clear way forward</p>
          <h2>From idea<br />to <em>in use.</em></h2>
          <p>A dedicated engineering team works directly with you from discovery through launch. Clear milestones keep priorities and progress visible, with support as your product evolves.</p>
          <a className="text-link" href="/contact">Talk through a project <ArrowRight size={15} aria-hidden="true" /></a>
        </div>
        <div className="steps-list">
          {steps.map((step, index) => (
            <article className="step" key={step.title}>
              <span className="step__number">0{index + 1}</span>
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__main">
          <div className="footer__identity">
            <Brand footer />
            <p>Custom software, AI, and cloud engineering for growing businesses.</p>
          </div>
          <nav className="footer__links" aria-label="Footer navigation">
            <a href="/services">Services</a>
            <a href="/#why-ranfurly">Why RanFurly</a>
            <a href="/#approach">Approach</a>
            <a href="/contact">Contact</a>
            <a href={fiverrUrl} target="_blank" rel="noreferrer">Fiverr <ArrowUpRight size={13} aria-hidden="true" /></a>
          </nav>
          <a className="footer__cta" href="/contact">Discuss a project <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} RanFurly Systems, Inc.</span>
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <span>San Jose, California, USA</span>
        </div>
      </div>
    </footer>
  )
}

function ContactDetails() {
  return (
    <aside className="contact-details" aria-label="RanFurly contact details">
      <div className="contact-details__top">
        <span className="contact-details__label">PREFER A DIRECT CONVERSATION?</span>
        <span className="contact-details__spark" aria-hidden="true">✳</span>
      </div>
      <h2 className="contact-details__heading">Choose the channel that works for you.</h2>
      <p className="contact-details__intro">Reach out by email or WhatsApp, or find us in San Jose.</p>
      <a className="contact-detail" href={`mailto:${contactEmail}`}>
        <span className="contact-detail__icon"><Mail size={18} aria-hidden="true" /></span>
        <span><small>Email</small><strong>{contactEmail}</strong></span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <a className="contact-detail" href={whatsappUrl} target="_blank" rel="noreferrer">
        <span className="contact-detail__icon"><Phone size={18} aria-hidden="true" /></span>
        <span><small>WhatsApp</small><strong>+1 (408) 915-5585</strong></span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <a
        className="contact-detail contact-detail--address"
        href="https://maps.google.com/?q=2880+Zanker+Road,+San+Jose,+California"
        target="_blank"
        rel="noreferrer"
      >
        <span className="contact-detail__icon"><MapPin size={18} aria-hidden="true" /></span>
        <span><small>Location</small><strong>{address}</strong></span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <p className="contact-details__note">Early ideas and well-defined projects are both welcome.</p>
    </aside>
  )
}

function ContactForm() {
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus('sending')
    setFeedback('')

    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form).entries())

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'We could not send your message right now.')

      form.reset()
      setStatus('success')
      setFeedback('Thanks for reaching out. Your message is on its way to our team.')
    } catch {
      setStatus('error')
      setFeedback(`We couldn’t send that just now. Email us directly at ${contactEmail}.`)
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form__heading">
        <span className="contact-form__step">PROJECT INQUIRY</span>
        <h2>Tell us what you’re working on.</h2>
        <p>A few details will help us understand what you need.</p>
      </div>
      <div className="contact-form__grid">
        <label className="form-field">
          <span>Your name</span>
          <input name="name" type="text" autoComplete="name" placeholder="Jane Smith" maxLength="100" required />
        </label>
        <label className="form-field">
          <span>Your email address</span>
          <input name="email" type="email" autoComplete="email" placeholder="jane@company.com" maxLength="254" required />
        </label>
      </div>
      <label className="form-field">
        <span>Company <small>(optional)</small></span>
        <input name="company" type="text" autoComplete="organization" placeholder="Your company" maxLength="120" />
      </label>
      <label className="form-field">
        <span>Project or challenge</span>
        <textarea name="message" rows="5" placeholder="What are you hoping to build, improve, or solve? Include any goals, timing, or details that might help." maxLength="5000" required />
      </label>
      <div className="contact-form__trap" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex="-1" autoComplete="off" />
      </div>
      <div className="contact-form__submit-row">
        <p className="contact-form__privacy">We’ll use your details to follow up about your inquiry.</p>
        <button className="button" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send inquiry'}
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
      <p className={`form-feedback${status === 'success' ? ' form-feedback--success' : ''}`} role="status" aria-live="polite">
        {feedback}
      </p>
    </form>
  )
}

function ContactPage() {
  return (
    <main className="contact-page">
      <div className="container">
        <a className="contact-page__back" href="/"><ArrowLeft size={15} aria-hidden="true" /> Back to home</a>
        <div className="contact-page__intro">
          <p className="eyebrow"><span /> Start a conversation</p>
          <h1>Tell us what<br />you’re <em>working on.</em></h1>
          <p>Share what you’re building, improving, or trying to solve. We’ll help you identify a practical next step.</p>
        </div>
        <div className="contact-page__grid">
          <ContactDetails />
          <ContactForm />
        </div>
      </div>
    </main>
  )
}

export default function App() {
  const pathname = window.location.pathname.replace(/\/$/, '') || '/'
  const isContactPage = pathname === '/contact'
  const isServicesOverview = pathname === '/services'
  const serviceSlug = pathname.startsWith('/services/') ? pathname.slice('/services/'.length) : null

  if (isContactPage) {
    document.title = 'Contact RanFurly Systems — Start a conversation'
  } else if (pathname === '/') {
    document.title = 'RanFurly Systems'
  }

  return (
    <>
      <div className="topline" />
      <Header />
      {isContactPage ? <ContactPage /> : isServicesOverview ? <ServicesOverview /> : serviceSlug ? <ServicePage slug={serviceSlug} /> : pathname !== '/' ? <ServicePage slug="unknown" /> : (
        <main>
          <Hero />
          <div className="hero-separator" aria-hidden="true" />
          <Engagements />
          <Services />
          <WhyRanFurly />
          <Approach />
        </main>
      )}
      <Footer />
    </>
  )
}
