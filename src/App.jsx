import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Braces,
  CalendarDays,
  Cloud,
  CloudUpload,
  CreditCard,
  Folder,
  Layers3,
  LockKeyhole,
  MapPin,
  Menu,
  Palette,
  ShieldCheck,
  Sparkles,
  Workflow,
  Wrench,
  X,
  ChevronDown,
} from 'lucide-react'
import { servicePath, servicePillars } from './serviceCatalog.js'
import { ServicesOverview, ServicePage } from './ServicesPages.jsx'
import ApproachPage from './ApproachPage.jsx'
import { RanfurlyHeroSection } from './components/RanfurlyHeroSection.jsx'

const fiverrUrl = 'https://www.fiverr.com/dexecutioner'
const contactEmail = 'hello@ranfurly.us'
const whatsappUrl = 'https://wa.me/14089155585'
const address = '2880 Zanker Rd, San Jose, CA 95134, USA'
const servicePillarIcons = [Braces, Sparkles, Cloud, ShieldCheck, Layers3]
const heroLifecycleStages = [
  { label: 'Plan', Icon: CalendarDays },
  { label: 'Design', Icon: Palette },
  { label: 'Build', Icon: Folder },
  { label: 'Integrate', Icon: Workflow },
  { label: 'Secure', Icon: CreditCard },
  { label: 'Deploy', Icon: CloudUpload },
  { label: 'Maintain', Icon: Wrench },
]
const homeServiceCards = [
  { title: 'Software Engineering', description: 'Design and build web, mobile, SaaS, and API products around your users and business workflows.' },
  { title: 'AI & Automation', description: 'Add useful AI features, document workflows, and automation to products and daily operations.' },
  { title: 'Cloud & DevOps', description: 'Prepare cloud infrastructure, containers, and delivery pipelines to run and evolve your software.' },
  { title: 'Secure Engineering', description: 'Build with security in mind, with specialist SecurityWall collaboration where a project calls for it.' },
  { title: 'Product Quality & Support', description: 'Evaluate, improve, troubleshoot, and support applications as your users and requirements change.' },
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
    description: 'We build with security in mind and coordinate with SecurityWall.co when a project calls for specialist security expertise.',
    featured: true,
  },
]

function Brand() {
  return (
    <a className="brand" href="/" aria-label="ranfurly Systems, Inc. home">
      <img
        className="brand__logo"
        src="/ranfurly-logo-dark.png"
        alt="ranfurly"
        width="1534"
        height="353"
      />
    </a>
  )
}

function Header({ home = false }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const menuCloseTimer = useRef(null)

  const closeMenu = () => {
    setMenuOpen(false)
    setServicesOpen(false)
  }
  const cancelServicesClose = () => window.clearTimeout(menuCloseTimer.current)
  const scheduleServicesClose = () => {
    cancelServicesClose()
    menuCloseTimer.current = window.setTimeout(() => setServicesOpen(false), 250)
  }

  return (
    <header className={`site-header${home ? ' site-header--home' : ''}`} onMouseEnter={cancelServicesClose} onMouseLeave={scheduleServicesClose}>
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
            <div className={`nav-services${servicesOpen ? ' nav-services--open' : ''}`} onPointerEnter={(event) => { if (event.pointerType === 'mouse') { cancelServicesClose(); setServicesOpen(true) } }} onKeyDown={(event) => { if (event.key === 'Escape') setServicesOpen(false) }}>
              <button className="nav-services__trigger" type="button" aria-expanded={servicesOpen} onClick={() => setServicesOpen((open) => !open)}>Services <ChevronDown size={15} aria-hidden="true" /></button>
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
            <a href="/approach" onClick={closeMenu}>Approach</a>
            <a className="button button--small" href="/contact" onClick={closeMenu}>
              Discuss a Project <ArrowUpRight size={16} aria-hidden="true" />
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
          <p className="eyebrow"><span /> Your end-to-end engineering partner</p>
          <h1>We build software that moves businesses <em>forward.</em></h1>
          <p className="hero__intro">
            ranfurly designs and builds custom software, SaaS platforms, AI-powered applications and cloud infrastructure. From your first MVP to complex business systems, we bring the engineering together to build, deploy and maintain reliable products.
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

function LifecycleBand() {
  return (
    <div className="lifecycle-band" role="group" aria-label="Ranfurly's seven-stage delivery lifecycle" data-reveal>
      <div className="container lifecycle-band__inner">
        <p className="lifecycle-band__eyebrow">The delivery lifecycle</p>
        <div className="lifecycle-band__flow">
          <div className="lifecycle-band__track" aria-hidden="true"><span /></div>
          <ol className="lifecycle-band__stages">
            {heroLifecycleStages.map(({ label, Icon }) => (
              <li key={label}>
                <span className="lifecycle-band__icon" aria-hidden="true"><Icon size={16} strokeWidth={1.8} /></span>
                <span className="lifecycle-band__label">{label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

function MetricsBand() {
  const metrics = [
    { value: '500', label: 'Projects delivered' },
    { value: '400', label: 'Happy customers' },
    { value: '10', label: 'Engineers' },
    { value: '5', label: 'Years of experience' },
  ]

  return (
    <section className="metrics-band" aria-label="ranfurly at a glance">
      <div className="container">
        <ul className="metrics-band__grid">
          {metrics.map(({ value, label }) => (
            <li className="metrics-band__item" key={label} data-reveal>
              <span className="metrics-band__value" aria-label={`${value}+`}>{value}<span className="metrics-band__suffix" aria-hidden="true">+</span></span>
              <span className="metrics-band__label">{label}</span>
            </li>
          ))}
        </ul>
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
          <p className="eyebrow"><span /> How we help</p>
          <h2 id="engagements-heading">What do you need to<br />move <em>forward?</em></h2>
        </div>
        <div className="engagement-console">
          <div className="engagement-console__bar">
            <span className="engagement-console__dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="engagement-console__address"><LockKeyhole size={13} aria-hidden="true" /> https://ranfurly.us</span>
            <span aria-hidden="true" />
          </div>
          <div className="engagement-console__body">
            <div className="engagement-picker" role="group" aria-label="Choose a project need" aria-describedby="engagement-picker-hint">
              <p className="engagement-picker__prompt">Choose your starting point</p>
              <p className="engagement-picker__hint" id="engagement-picker-hint">Select a need to see what ranfurly can deliver.</p>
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
            <p className="eyebrow"><span /> Engineering capabilities</p>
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
    <section className="why section" id="why-ranfurly" aria-labelledby="why-heading" data-reveal>
      <div className="container">
        <div className="why__heading">
          <div className="why__heading-row">
            <h2 id="why-heading">Why ranfurly</h2>
            <p>Clear ownership, practical engineering, and your business goals in view at every stage.</p>
          </div>
        </div>
        <div className="why-grid">
          {differentiators.map(({ title, description, featured }) => (
            <article className={`why-card${featured ? ' why-card--featured' : ''}`} key={title} data-reveal>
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
    <section className="section approach" id="approach" data-reveal>
      <div className="container approach__grid">
        <div className="approach__intro">
          <p className="eyebrow"><span /> A clear way forward</p>
          <h2>From idea<br />to <em>in use.</em></h2>
          <p>A dedicated engineering team works directly with you from discovery through launch. Clear milestones keep priorities and progress visible, with support as your product evolves.</p>
          <a className="button" href="/contact">Discuss a Project <ArrowRight size={17} aria-hidden="true" /></a>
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
      <LifecycleBand />
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__main">
          <div className="footer__bottom">
            <span>© {new Date().getFullYear()} ranfurly Systems, Inc.</span>
          </div>
          <nav className="footer__links" aria-label="Footer links">
            <a href={fiverrUrl} target="_blank" rel="noreferrer">Fiverr <ArrowUpRight size={13} aria-hidden="true" /></a>
          </nav>
        </div>
      </div>
    </footer>
  )
}

function ContactDetails() {
  return (
    <aside className="contact-details" aria-label="ranfurly contact details" data-reveal>
      <div className="contact-details__top">
        <span className="contact-details__label">GET IN TOUCH</span>
        <span className="contact-details__spark" aria-hidden="true">✳</span>
      </div>
      <a className="contact-detail" href={`mailto:${contactEmail}`} aria-label={`Email ${contactEmail}`}>
        <span className="contact-detail__icon contact-detail__icon--email" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></svg></span>
        <span><strong>{contactEmail}</strong></span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <a className="contact-detail" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Message us on WhatsApp at +1 (408) 915-5585">
        <span className="contact-detail__icon contact-detail__icon--whatsapp" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L4 20l1.1-4A8.2 8.2 0 1 1 20.2 11.7Z" /><path d="M8.3 8.1c.2-.4.4-.4.7-.4h.4c.2 0 .3.1.4.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .6.5.8 1.2 1.5 2.1 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .5-.3 1.2-.8 1.5-.5.4-1.2.6-2 .4-1-.2-2.3-.8-3.5-1.9-1-.9-1.8-2.1-2.1-3.1-.3-.9-.1-1.7.3-2.2Z" /></svg></span>
        <span><strong>+1 (408) 915-5585</strong></span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <a
        className="contact-detail contact-detail--address"
        href="https://maps.google.com/?q=2880+Zanker+Road,+San+Jose,+California"
        target="_blank"
        rel="noreferrer"
        aria-label={`View ${address} on a map`}
      >
        <span className="contact-detail__icon contact-detail__icon--location" aria-hidden="true"><MapPin size={19} /></span>
        <span><strong>{address}</strong></span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <p className="contact-details__note">Whether you’re exploring an early idea or ready to start development, you’re welcome to get in touch.</p>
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
      setFeedback('received')
    } catch {
      setStatus('error')
      setFeedback(`We couldn’t send that just now. Email us directly at ${contactEmail}.`)
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} data-reveal>
      <div className="contact-form__heading">
        <span className="contact-form__step">PROJECT INQUIRY</span>
      </div>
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
        <select name="need" defaultValue="" required>
          <option value="" disabled>Select a project type</option>
          <option>Build a new product</option>
          <option>Improve an existing product</option>
          <option>AI or workflow automation</option>
          <option>Cloud, DevOps, or security</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="form-field">
        <span>Tell us about your project</span>
        <textarea name="message" rows="6" placeholder="What are you hoping to build, improve, or solve? Share any useful context." maxLength="5000" required />
      </label>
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
        {feedback === 'received' ? <><strong>Thanks for reaching out.</strong><br />We’ve received your inquiry. The RanFurly team will review the details and get back to you.</> : feedback}
      </p>
    </form>
  )
}

function ContactPage() {
  return (
    <main className="contact-page">
      <div className="container">
        <a className="contact-page__back" href="/"><ArrowLeft size={15} aria-hidden="true" /> Home</a>
        <div className="contact-page__intro" data-reveal>
          <p className="eyebrow"><span /> Contact</p>
          <h1>Let’s talk about<br /><em>what you’re building.</em></h1>
          <p>Have a software idea, a project to improve, or a technical challenge to solve? Tell us what you have in mind. We’ll review your requirements and discuss a practical way forward.</p>
        </div>
        <div className="contact-page__grid" data-reveal>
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

  if (isContactPage) {
    document.title = 'Contact ranfurly Systems — Start a conversation'
  } else if (isApproachPage) {
    document.title = 'Our Approach | ranfurly Systems'
    const description = document.querySelector('meta[name="description"]')
    if (description) description.content = 'Explore ranfurly’s software delivery process, from discovery and architecture through engineering, security, deployment, and ongoing operations.'
  } else if (pathname === '/') {
    document.title = 'ranfurly Systems'
  }

  return (
    <>
      <Header home={pathname === '/'} />
      {isContactPage ? <ContactPage /> : isApproachPage ? <ApproachPage /> : isServicesOverview ? <ServicesOverview /> : serviceSlug ? <ServicePage slug={serviceSlug} /> : pathname !== '/' ? <ServicePage slug="unknown" /> : (
        <main>
          <Hero />
          <MetricsBand />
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
