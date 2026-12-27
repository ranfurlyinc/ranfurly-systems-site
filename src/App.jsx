import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Cloud,
  Layers3,
  MapPin,
  Menu,
  ShieldCheck,
  Sparkles,
  Workflow,
  X,
  ChevronDown,
} from 'lucide-react'
import { servicePath, servicePillars } from './serviceCatalog.js'
import { ServicesOverview, ServicePage } from './ServicesPages.jsx'
import ApproachPage from './ApproachPage.jsx'
import AboutPage from './AboutPage.jsx'
import PrivacyPage from './PrivacyPage.jsx'
import { RanfurlyHeroSection } from './components/RanfurlyHeroSection.jsx'
import { bookingUrl, timelineOptions } from './ProjectPlanning.jsx'
import { GuidesIndex, GuidePage } from './GuidesPages.jsx'
import { guides } from './guides.js'
import { getPageMetadata } from './pageMetadata.js'
import { serializeStructuredData } from './structuredData.js'

const contactEmail = 'hello@ranfurly.us'
const whatsappUrl = 'https://wa.me/14089155585'
const address = '2880 Zanker Rd, San Jose, CA 95134, USA'
const servicePillarIcons = [Braces, Sparkles, Cloud, ShieldCheck, Layers3, Workflow]
const homeServiceCards = [
  { title: 'Software Engineering', description: 'Design and build web, mobile, SaaS, and API products around your users and business workflows.' },
  { title: 'AI & Automation', description: 'Add useful AI features, document workflows, and automation to products and daily operations.' },
  { title: 'Cloud & DevOps', description: 'Prepare cloud infrastructure, containers, and delivery pipelines to run and evolve your software.' },
  { title: 'Secure Engineering', description: 'Build with security in mind, supported by ranfurly’s in-house security engineers.' },
  { title: 'Product Quality & Support', description: 'Evaluate, improve, troubleshoot, and support applications as your users and requirements change.' },
  { title: 'Digital Transformation', description: 'Modernize business processes, connect systems, and plan the adoption of digital tools.' },
]

const serviceDeliverables = (pillarIndex, deliverableIndexes) => (
  deliverableIndexes
    .map((index) => servicePillars[pillarIndex].deliverables[index])
    .filter((deliverable) => typeof deliverable === 'string' && deliverable.trim().length > 0)
)

const engagements = [
  {
    need: 'Launch an MVP or SaaS product',
    serviceSlug: 'software-development',
    heading: 'From first release to a product ready to grow.',
    description: 'Plan and build an MVP, SaaS platform, web or mobile app, or the backend services that bring your product together.',
    deliverables: serviceDeliverables(0, [0, 1, 3, 6]),
  },
  {
    need: 'Add AI or automate a workflow',
    serviceSlug: 'ai-automation',
    heading: 'Put AI and automation to work on a real task.',
    description: 'Add useful AI features to a product or automate information-heavy work across your business systems.',
    deliverables: serviceDeliverables(1, [0, 1, 2, 4]),
  },
  {
    need: 'Set up cloud or automate delivery',
    serviceSlug: 'cloud-devops',
    heading: 'Run and release your software with confidence.',
    description: 'Set up cloud infrastructure, containerize an application, automate builds and deployments, or troubleshoot a delivery issue.',
    deliverables: serviceDeliverables(2, [0, 3, 4, 5]),
  },
  {
    need: 'Improve or support existing software',
    serviceSlug: 'product-quality-support',
    heading: 'Make your software more reliable and easier to evolve.',
    description: 'Improve quality with testing, modernization, performance work, troubleshooting, or ongoing maintenance.',
    deliverables: serviceDeliverables(4, [2, 3, 4, 6]),
  },
  {
    need: 'Strengthen application security',
    serviceSlug: 'security-engineering',
    heading: 'Address security as part of the engineering work.',
    description: 'Review risks and implement practical improvements to application controls, infrastructure, and delivery workflows.',
    deliverables: serviceDeliverables(3, [0, 1, 4, 5]),
  },
  {
    need: 'Modernize business operations',
    serviceSlug: 'digital-transformation',
    heading: 'Build a practical roadmap for digital transformation.',
    description: 'Connect systems, modernize workflows, and plan changes around business priorities and adoption.',
    deliverables: serviceDeliverables(5, [0, 1, 2, 4]),
  },
]

const technologyStack = [
  { name: 'React.js', logo: '6a2ea986ff6ee0eb74eb9adb_react.svg' },
  { name: 'Next.js', logo: '65ef2477e53824fb010b5e60_next.js.png', monochrome: true },
  { name: 'Node.js', logo: '65ef246828f175600449f520_node.js.png' },
  { name: 'Python', logo: '6a2ea986810063a4339fc7c0_python.svg' },
  { name: 'FastAPI', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
  { name: 'TypeScript', logo: '6a2ea986de5c19bff7484388_typscript.svg' },
  { name: 'PHP', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
  { name: 'OpenAI', logo: 'https://cdn.simpleicons.org/openai' },
  { name: 'Anthropic', logo: 'https://cdn.simpleicons.org/anthropic' },
  { name: 'Google Gemini', logo: 'https://cdn.simpleicons.org/googlegemini' },
  { name: 'LangChain', logo: 'https://cdn.simpleicons.org/langchain' },
  { name: 'n8n', logo: 'https://cdn.simpleicons.org/n8n' },
  { name: 'MCP', logo: 'https://cdn.simpleicons.org/modelcontextprotocol' },
  { name: 'PostgreSQL', logo: '65ef24681c59e6d7d90713b3_postgresql.png' },
  { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'Redis', logo: 'https://cdn.simpleicons.org/redis' },
  { name: 'Supabase', logo: 'https://cdn.simpleicons.org/supabase' },
  { name: 'AWS', logo: '6a2ea98699f47e772c6cbd14_aws.svg' },
  { name: 'Microsoft Azure', logo: '6aebd38861b54d1d14f422d9_Microsoft%20Azure.png' },
  { name: 'Google Cloud', logo: '65ef24661cf6776bde7c92fa_google_cloud.png' },
  { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
  { name: 'Terraform', logo: '6aebd37de303ff7450eae083_Terraform.png' },
  { name: 'GitHub Actions', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg' },
  { name: 'Playwright', logo: '6aebd37d0925f4c93545a906_Playwright.png' },
  { name: 'Postman', logo: '6aebd37dd1b9373fbe6b1aec_Postman.png' },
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
    description: 'Our security engineers work with the development team to build security into applications, infrastructure, and delivery workflows.',
    featured: true,
  },
]
const differentiatorIcons = [Sparkles, Layers3, Workflow, Braces, Cloud, ShieldCheck]

function Brand() {
  return (
    <a className="brand" href="/" aria-label="ranfurly Systems, Inc. home">
      <img
        className="brand__logo"
        src="/brand/ranfurly-on-light.svg"
        alt="ranfurly"
        width="1723"
        height="420"
      />
    </a>
  )
}

function Header({ home = false }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const servicesRef = useRef(null)
  const servicesTriggerRef = useRef(null)

  const closeMenu = () => {
    setMenuOpen(false)
    setServicesOpen(false)
  }
  useEffect(() => {
    if (!servicesOpen) return undefined
    const handleOutsidePress = (event) => {
      if (!servicesRef.current?.contains(event.target)) setServicesOpen(false)
    }
    document.addEventListener('pointerdown', handleOutsidePress)
    return () => document.removeEventListener('pointerdown', handleOutsidePress)
  }, [servicesOpen])

  return (
    <header className={`site-header${home ? ' site-header--home' : ''}`}>
      {home && <a className="home-skip-link" href="#main-content">Skip to main content</a>}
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
            <a href="/" onClick={closeMenu}>Home</a>{' '}
            <div className={`nav-services${servicesOpen ? ' nav-services--open' : ''}`} ref={servicesRef} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false) }} onKeyDown={(event) => { if (event.key === 'Escape') { setServicesOpen(false); servicesTriggerRef.current?.focus() } }}>
              <button className="nav-services__trigger" ref={servicesTriggerRef} type="button" aria-controls="services-mega-menu" aria-expanded={servicesOpen} onClick={() => setServicesOpen((open) => !open)}>Services <ChevronDown size={15} aria-hidden="true" /></button>
              {servicesOpen && <div className="services-menu" id="services-mega-menu">
                <div className="services-menu__intro"><div><p>Explore our engineering capabilities, from the first product idea to production and ongoing support.</p></div><a href="/services" onClick={() => { setServicesOpen(false); closeMenu() }}>All services <ArrowUpRight size={15} aria-hidden="true" /></a></div>
                <div className="services-menu__grid">
                  {servicePillars.map((pillar) => <section className="services-menu__pillar" key={pillar.slug}>
                    <div className="services-menu__pillar-heading"><a href={servicePath(pillar.slug)} onClick={() => { setServicesOpen(false); closeMenu() }}>{pillar.title}<ArrowUpRight size={15} aria-hidden="true" /></a></div>
                    <p>{pillar.menuDescription}</p>
                    <a className="services-menu__explore" href={servicePath(pillar.slug)} onClick={() => { setServicesOpen(false); closeMenu() }}>Pillar overview <ArrowRight size={14} aria-hidden="true" /></a>
                  </section>)}
                </div>
                <div className="services-menu__footer"><p><strong>Not sure what you need?</strong> Tell us what you’re trying to build or improve. We’ll help identify the right approach.</p><a className="button button--small" href="/contact" onClick={() => { setServicesOpen(false); closeMenu() }}>Talk to an Expert <ArrowRight size={15} aria-hidden="true" /></a></div>
              </div>}
            </div>
            {' '}<a href="/contact" onClick={closeMenu}>Contact Us</a>{' '}
            <a className="button button--small" href="https://dashboard.ranfurly.us" onClick={closeMenu}>
              Login <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__content">
          <h1>Engineering the future of <em>business.</em></h1>
          <p className="hero__intro">
            We build custom software, AI workflows, and cloud infrastructure for growing businesses. Our engineering team helps you modernize operations and take products from idea to launch.
          </p>
          <div className="hero__actions">
            <a className="button" href="/contact">
              Discuss a Project <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="text-link" href="#services">Explore Services <ArrowRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
        <RanfurlyHeroSection embedded initialPillar={1} />
      </div>
    </section>
  )
}

function Engagements() {
  const [selected, setSelected] = useState(0)
  const engagement = engagements[selected]
  const relatedService = servicePillars.find((item) => item.slug === engagement.serviceSlug)

  return (
    <section className="engagements section" id="delivery" aria-labelledby="engagements-heading" data-reveal>
      <div className="container">
        <div className="engagements__heading">
          <h2 id="engagements-heading">What do you need to{' '}<br />move <em>forward?</em></h2>
        </div>
        <div className="engagement-console">
          <div className="engagement-console__body">
            <div className="engagement-picker" role="group" aria-label="Choose a project need" aria-describedby="engagement-picker-hint">
              <p className="engagement-picker__prompt">Choose your starting point</p>
              <p className="engagement-picker__hint" id="engagement-picker-hint">Select a need to see what ranfurly can deliver.</p>
              <select className="engagement-picker__select" aria-label="Choose a project need" aria-controls="engagement-detail" value={selected} onChange={(event) => setSelected(Number(event.target.value))}>
                {engagements.map((item, index) => <option key={item.need} value={index}>{item.need}</option>)}
              </select>
              <div className="engagement-picker__options">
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
                  <span className="engagement-option__indicator" aria-hidden="true"><ArrowRight size={16} /></span>
                </button>
              ))}
              </div>
            </div>
            <article className="engagement-detail" id="engagement-detail" key={selected} aria-live="polite">
              <h3>{engagement.heading}</h3>
              <p>{engagement.description}</p>
              <div className="engagement-detail__deliverables">
                <h4>What we deliver</h4>
                <ul>{engagement.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div className="engagement-detail__actions">
                {relatedService && <a href={servicePath(relatedService.slug)} className="engagement-detail__link engagement-detail__link--service">Explore {relatedService.short} <ArrowUpRight size={15} aria-hidden="true" /></a>}
                <a href="/contact" className="engagement-detail__link">Talk to an Expert <ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
            </article>
          </div>
        </div>
        <p className="technology-cloud__title">Technologies we work with</p>
        <ul className="technology-cloud" aria-label="Technologies">
          {technologyStack.map((technology) => (
            <li className="technology-badge" key={technology.name}>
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
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section services" id="services" data-reveal>
      <div className="container">
        <div className="section-heading">
          <div>
            <h2>Engineering for the <em>full product journey.</em></h2>
          </div>
          <p>From the first release to scaling, security, and ongoing improvement, bring the essential engineering together with one team.</p>
        </div>
        <div className="service-grid">
          {servicePillars.map((pillar, index) => {
            const Icon = servicePillarIcons[index]
            const card = homeServiceCards[index]
            return <article className="service-card" key={pillar.slug} data-reveal>
              <div className="service-card__top">
                <div className="service-card__icon"><Icon size={21} strokeWidth={1.7} aria-hidden="true" /></div>
              <h3>{card.title}</h3>
              </div>
              <p>{card.description}</p>
              <a className="service-card__link" href={servicePath(pillar.slug)}>Explore {pillar.title} <ArrowRight size={15} aria-hidden="true" /></a>
            </article>
          })}
        </div>
        <p className="services-footnote"><a href="/services">Explore All Services <ArrowRight size={14} aria-hidden="true" /></a></p>
      </div>
    </section>
  )
}

function WhyRanFurly() {
  return (
    <section className="why section" id="why-ranfurly" aria-labelledby="why-heading" data-reveal>
      <div className="container">
        <div className="why__heading">
          <div className="why__heading-row">
            <h2 id="why-heading">Why ranfurly</h2>
            <p>Clear ownership, practical engineering, and your business goals in view at every stage.</p>
          </div>
        </div>
        <div className="why-grid">
          {differentiators.map(({ title, description, featured }, index) => {
            const Icon = differentiatorIcons[index]
            return (
            <article className={`why-card${featured ? ' why-card--featured' : ''}`} key={title} data-reveal>
              <div className="why-card__heading">
                <span className="why-card__icon"><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></span>
                <h3>{title}</h3>
              </div>
              <p>{description}</p>
            </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Approach() {
  return (
    <section className="section approach" id="approach" data-reveal>
      <div className="container approach__grid">
        <div className="approach__intro">
          <h2>From idea{' '}<br />to <em>in use.</em></h2>
          <p>A dedicated engineering team works directly with you from discovery through launch. Clear milestones keep priorities and progress visible, with support as your product evolves.</p>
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
      <div className="container">
        <aside className="project-invitation" aria-labelledby="project-invitation-title">
          <div>
            <h2 id="project-invitation-title">Let’s Engineer the future of <em>your business.</em></h2>
            <p>Share your project type, goals and current stage. Our response SLA is one business day. You can request an NDA before sharing confidential details.</p>
          </div>
          <a className="button" href="/contact">Discuss your project <ArrowRight size={18} aria-hidden="true" /></a>
        </aside>
      </div>
    </section>
  )
}

function Footer({ home = false }) {
  return (
    <footer className={`footer${home ? ' footer--home' : ''}`}>
      <div className="container">
        <div className="footer__main">
          <div className="footer__bottom">
            <span>© {new Date().getFullYear()} ranfurly Systems, Inc.</span>
          </div>
          {' '}
          <nav className="footer__links" aria-label="Footer links">
            <a href="/about">About Us</a>
            {' '}<a href="/approach">Approach</a>
            {' '}<a href="/guides">Guides</a>
            {' '}<a href="/privacy">Privacy Policy</a>
          </nav>
        </div>
        <div className="footer__wordmark" aria-hidden="true">
          <img src="/brand/ranfurly-footer-wordmark.svg" alt="" width="1723" height="376" />
        </div>
      </div>
    </footer>
  )
}

function ContactDetails() {
  return (
    <div className="inquiry-contact-details">
      <p>Prefer to contact us directly?</p>
      <div>
        <a href={`mailto:${contactEmail}`}>{contactEmail} <ArrowUpRight size={14} aria-hidden="true" /></a>
        <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp +1 (408) 915-5585 <ArrowUpRight size={14} aria-hidden="true" /></a>
      </div>
      <a href="https://maps.google.com/?q=2880+Zanker+Road,+San+Jose,+California" target="_blank" rel="noreferrer"><MapPin size={15} aria-hidden="true" /> {address}</a>
    </div>
  )
}

function ContactForm() {
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')
  const [callDate, setCallDate] = useState('')
  const params = new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search)
  const service = params.get('service')
  const hiringEngineer = params.get('inquiry') === 'hire-engineer'
  const guide = guides.find(({ slug }) => slug === params.get('guide'))?.slug
  const projectTypes = {
    'software-development': 'Build a new product',
    'ai-automation': 'AI or workflow automation',
    'cloud-devops': 'Cloud, DevOps, or security',
    'security-engineering': 'Cloud, DevOps, or security',
    'product-quality-support': 'Improve an existing product',
    'digital-transformation': 'Digital transformation',
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus('sending')
    setFeedback('')

    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form).entries())
    if (values.nda) values.message = `NDA requested before sharing confidential details.\n\n${values.message}`
    delete values.nda

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'We could not send your message right now.')

      form.reset()
      setCallDate('')
      setStatus('success')
      setFeedback('received')
    } catch {
      setStatus('error')
      setFeedback(`We couldn’t send that just now. Email us directly at ${contactEmail}.`)
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} data-reveal>
      {guide && <input type="hidden" name="guide" value={guide} />}
      <div className="contact-form__heading">
        <div>
          <h1>Project inquiry</h1>
          <p>Tell us a little about your project to get started.</p>
        </div>
      </div>
      <p className="contact-form__expectations">We usually respond within one business day. You can request an NDA before sharing confidential details.</p>
      <p className="contact-form__expectations">Before submitting, read our <a className="privacy-link" href="/privacy#notice-at-collection">Notice at Collection</a> and <a className="privacy-link" href="/privacy">Privacy Policy</a>.</p>
      <div className="contact-form__grid">
        <label className="form-field">
          <span>Your name</span>
          <input name="name" type="text" autoComplete="name" placeholder="Jane Smith" maxLength="100" required />
        </label>
        <label className="form-field">
          <span>Work email</span>
          <input name="email" type="email" autoComplete="email" placeholder="jane@company.com" maxLength="254" required />
        </label>
      </div>
      <label className="form-field">
        <span>Company <small>(optional)</small></span>
        <input name="company" type="text" autoComplete="organization" placeholder="Your company" maxLength="120" />
      </label>
      <label className="form-field">
        <span>What do you need help with?</span>
        <select name="need" defaultValue={hiringEngineer ? 'Something else' : projectTypes[service] || ''} required>
          <option value="" disabled>Select a project type</option>
          <option>Build a new product</option>
          <option>Improve an existing product</option>
          <option>AI or workflow automation</option>
          <option>Digital transformation</option>
          <option>Cloud, DevOps, or security</option>
          <option>Something else</option>
        </select>
      </label>
      <div className="contact-form__grid">
        <label className="form-field">
          <span>Timeline <small>(optional)</small></span>
          <select name="timeline" defaultValue=""><option value="">Select a timeline</option>{timelineOptions.map((option) => <option key={option}>{option}</option>)}</select>
        </label>
      </div>
      <label className="form-field">
        <span>Tell us about your project</span>
        <textarea name="message" rows="6" defaultValue={hiringEngineer ? 'I’d like to discuss hiring an engineer for my project.\n\nSkills needed: ' : ''} placeholder="What are you hoping to build, improve, or solve? Share any useful context." maxLength="5000" required />
      </label>
      <details className="call-request" onInvalidCapture={(event) => { event.currentTarget.open = true }}>
        <summary>Request a call <small>(optional)</small></summary>
        <p>Choose a preferred date and time. We’ll confirm availability by email.{bookingUrl && <> You can also <a className="privacy-link" href={bookingUrl}>open the scheduling calendar</a>.</>}</p>
        <div className="contact-form__grid">
          <label className="form-field"><span>Preferred date</span><input type="date" name="callDate" value={callDate} onFocus={(event) => { const now = new Date(); event.currentTarget.min = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}` }} onChange={(event) => setCallDate(event.target.value)} /></label>
          <label className="form-field"><span>Preferred time</span><input type="time" name="callTime" required={Boolean(callDate)} /></label>
        </div>
        <label className="form-field"><span>Time zone</span><select name="callZone" defaultValue="" required={Boolean(callDate)}>
          <option value="">Select a time zone</option>
          <option>Pacific</option><option>Mountain</option><option>Central</option><option>Eastern</option><option>UTC</option><option>Other</option>
        </select></label>
        <label className="form-field"><span>Time zone details <small>(if other)</small></span><input name="callZoneDetails" placeholder="e.g. Europe/London" maxLength="80" /></label>
      </details>
      <label className="inquiry-nda"><input type="checkbox" name="nda" value="requested" /> Request an NDA before sharing confidential details</label>
      <div className="contact-form__trap" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex="-1" autoComplete="off" />
      </div>
      <div className="contact-form__submit-row">
        <p className="contact-form__privacy">We’ll only use your information to respond to your inquiry.</p>
        <button className="button" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send Project Inquiry'}
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
      <p className={`form-feedback${status === 'success' ? ' form-feedback--success' : ''}`} role="status" aria-live="polite">
        {feedback === 'received' ? <><strong>Thanks for reaching out.</strong>{' '}<br />We’ve received your inquiry. The ranfurly team will review the details and get back to you.</> : feedback}
      </p>
    </form>
  )
}

function ContactPage() {
  return (
    <main className="contact-page">
      <div className="container">
        <a className="contact-page__back" href="/"><ArrowLeft size={15} aria-hidden="true" /> Home</a>
        <div className="contact-page__inquiry" data-reveal>
          <ContactForm />
          <ContactDetails />
        </div>
      </div>
    </main>
  )
}

export default function App({ initialPath } = {}) {
  const pathname = initialPath || (typeof window !== 'undefined' ? window.location.pathname.replace(/\/$/, '') || '/' : '/')
  const isContactPage = pathname === '/contact'
  const isAboutPage = pathname === '/about'
  const isPrivacyPage = pathname === '/privacy'
  const isGuidesPage = pathname === '/guides'
  const guideSlug = pathname.startsWith('/guides/') ? pathname.slice('/guides/'.length) : null
  const isApproachPage = pathname === '/approach'
  const isServicesOverview = pathname === '/services'
  const serviceSlug = pathname.startsWith('/services/') ? pathname.slice('/services/'.length) : null

  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]')
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'))
      return undefined
    }
    document.documentElement.classList.add('motion-ready')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' })
    targets.forEach((target) => observer.observe(target))
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('motion-ready')
    }
  }, [])

  useEffect(() => {
    const { title, description, url } = getPageMetadata(pathname)
    const schema = document.getElementById('site-structured-data')
    if (schema) schema.textContent = serializeStructuredData(pathname)
    document.title = title
    for (const [selector, attribute, value] of [
      ['meta[name="description"]', 'content', description],
      ['meta[property="og:title"]', 'content', title],
      ['meta[property="og:description"]', 'content', description],
      ['meta[property="og:url"]', 'content', url],
      ['link[rel="canonical"]', 'href', url],
    ]) {
      document.querySelector(selector)?.setAttribute(attribute, value)
    }
  }, [pathname])

  return (
    <>
      <Header home={pathname === '/'} />
      <div className={pathname === '/' ? 'home-page' : 'inner-page'}>
      {isContactPage ? <ContactPage /> : isPrivacyPage ? <PrivacyPage /> : isGuidesPage ? <GuidesIndex /> : guideSlug ? <GuidePage slug={guideSlug} /> : isAboutPage ? <AboutPage /> : isApproachPage ? <ApproachPage /> : isServicesOverview ? <ServicesOverview /> : serviceSlug ? <ServicePage slug={serviceSlug} /> : pathname !== '/' ? <ServicePage slug="unknown" /> : (
        <main id="main-content" tabIndex={-1}>
          <Hero />
          <Engagements />
          <Services />
          <WhyRanFurly />
          <Approach />
        </main>
      )}
      <Footer home={pathname === '/'} />
      </div>
    </>
  )
}
