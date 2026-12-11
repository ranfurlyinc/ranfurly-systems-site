import { useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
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

const engagements = [
  {
    need: 'Launch an MVP or SaaS product',
    heading: 'Turn a clear idea into a working product.',
    description: 'We build custom full-stack applications, from the user interface and backend to databases, authentication, and integrations, with a practical route from MVP to launch.',
    capabilities: ['Full-stack web apps', 'SaaS MVPs', 'APIs & databases'],
  },
  {
    need: 'Add AI to a web product',
    heading: 'Make AI part of the product people use.',
    description: 'Build AI software and SaaS into a complete application, connecting intelligent features with the workflows, data, and services around them.',
    capabilities: ['AI applications', 'AI SaaS', 'Full-stack integration'],
  },
  {
    need: 'Containerize an existing application',
    heading: 'Make the app portable and predictable.',
    description: 'Create or repair Dockerfiles and Compose setups, resolve image and runtime issues, and prepare an application to run consistently across environments.',
    capabilities: ['Docker', 'Docker Compose', 'Troubleshooting'],
  },
  {
    need: 'Automate builds and deployments',
    heading: 'Ship changes through a repeatable pipeline.',
    description: 'Set up CI/CD so code changes can build, test, and deploy consistently. Get practical configuration and handover notes for your team.',
    capabilities: ['GitHub Actions', 'GitLab CI', 'Jenkins'],
  },
  {
    need: 'Deploy to cloud or Kubernetes',
    heading: 'Run your application on dependable infrastructure.',
    description: 'Set up cloud environments and container deployments across AWS, Azure, GCP, or VPS platforms, including Kubernetes when the project calls for it.',
    capabilities: ['AWS · Azure · GCP', 'Kubernetes', 'Terraform'],
  },
  {
    need: 'Resolve a delivery or infrastructure issue',
    heading: 'Find the blocker. Fix the right layer.',
    description: 'Diagnose problems across Docker, Kubernetes, Terraform, cloud configuration, CI/CD, SSL, and server setup, then make the next steps clear.',
    capabilities: ['DevOps consulting', 'Cloud troubleshooting', 'Linux systems'],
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
    description: 'A consistent team of engineers works around your goals, context, and delivery needs from kickoff through launch.',
  },
  {
    title: 'Direct communication with clients',
    description: 'Talk directly with the people shaping and building your product. Questions, decisions, and feedback stay close to the work.',
  },
  {
    title: 'Transparent milestones and delivery',
    description: 'See the scope, priorities, checkpoints, and progress clearly, with working reviews along the way.',
  },
  {
    title: 'Custom solutions, built for your business',
    description: 'We design around your users and processes instead of squeezing your needs into a generic template.',
  },
  {
    title: 'Support after launch',
    description: 'Keep the product dependable with technical support, maintenance, and a clear path for future improvements.',
  },
]

const differentiators = [
  {
    number: '01',
    title: 'AI-First Engineering',
    description: 'We use AI where it creates real value: intelligent applications, automated workflows, AI-assisted engineering, and smarter business operations.',
    Icon: Sparkles,
  },
  {
    number: '02',
    title: 'Systems That Scale',
    description: 'We build connected, maintainable systems designed to adapt as your business grows, not isolated apps that solve only today’s problems.',
    Icon: Network,
  },
  {
    number: '03',
    title: 'Faster, Smarter Delivery',
    description: 'Experienced engineering and AI-powered workflows reduce repetitive work, accelerate delivery, and keep quality in view.',
    Icon: Gauge,
  },
  {
    number: '04',
    title: 'Business-Driven Engineering',
    description: 'We start with your business goals, find the right technical approach, and build around outcomes that matter to customers and operations.',
    Icon: Target,
  },
  {
    number: '05',
    title: 'End-to-End Delivery',
    description: 'Architecture, development, integrations, security, cloud infrastructure, and deployment come together with one engineering partner.',
    Icon: Layers3,
  },
  {
    number: '06',
    title: 'Security-Conscious Development',
    description: 'Through our collaboration with SecurityWall, we bring security expertise into development to help identify risks and build more resilient applications.',
    Icon: ShieldCheck,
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
  const menuCloseTimer = useRef(null)

  const closeMenu = () => setMenuOpen(false)
  const cancelServicesClose = () => window.clearTimeout(menuCloseTimer.current)
  const scheduleServicesClose = () => {
    cancelServicesClose()
    menuCloseTimer.current = window.setTimeout(() => setServicesOpen(false), 250)
  }

  return (
    <header className="site-header" onMouseEnter={cancelServicesClose} onMouseLeave={scheduleServicesClose}>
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
            <a href="/#work" onClick={closeMenu}>Work</a>
            <a href="/#why-ranfurly" onClick={closeMenu}>About</a>
            <a className="button button--small" href="/contact" onClick={closeMenu}>
              Let’s talk <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}

function HeroArt() {
  return (
    <div className="hero-art" role="img" aria-label="RanFurly's delivery lifecycle: plan, design, build, integrate, secure, deploy, and maintain.">
      <div className="hero-art__glow" />
      <div className="delivery-card">
        <div className="delivery-card__top">
          <span className="delivery-card__mark"><span>R</span></span>
          <span className="delivery-card__eyebrow">End-to-end engineering</span>
          <span className="delivery-card__index">RF / 001</span>
        </div>
        <div className="delivery-card__title-row">
          <div>
            <span className="delivery-card__overline">One team across the lifecycle</span>
            <h2>From idea<br />to <em>in use.</em></h2>
          </div>
          <div className="delivery-card__orbit" aria-hidden="true">
            <span className="delivery-card__orbit-core">R</span>
            <i className="delivery-card__orbit-node delivery-card__orbit-node--one"><Braces /></i>
            <i className="delivery-card__orbit-node delivery-card__orbit-node--two"><Sparkles /></i>
            <i className="delivery-card__orbit-node delivery-card__orbit-node--three"><Network /></i>
          </div>
        </div>
        <div className="delivery-card__rule" />
        <div className="delivery-card__flow-label"><span>THE DELIVERY PATH</span><span>01 — 07</span></div>
        <div className="delivery-flow">
          {['Plan', 'Design', 'Build', 'Integrate', 'Secure', 'Deploy', 'Maintain'].map((item, index) => (
            <span className={index === 4 ? 'delivery-flow__item delivery-flow__item--secure' : 'delivery-flow__item'} key={item}>
              {item}
            </span>
          ))}
        </div>
        <div className="delivery-card__bottom">
          <span><Check size={14} aria-hidden="true" /> Product-minded</span>
          <span><Layers3 size={14} aria-hidden="true" /> Built to scale</span>
        </div>
      </div>
      <span className="hero-art__orbit-label hero-art__orbit-label--top">Software</span>
      <span className="hero-art__orbit-label hero-art__orbit-label--bottom">AI · Cloud · Security</span>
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
            RanFurly designs and develops custom software, SaaS platforms, AI-powered applications, and cloud infrastructure for startups and growing businesses. From your first MVP to complex business systems, we turn ideas into reliable products.
          </p>
          <div className="hero__actions">
            <a className="button" href="/contact">
              Discuss Your Project <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="text-link" href="#work">Explore Our Work <ArrowDown size={15} aria-hidden="true" /></a>
          </div>
          <p className="hero__note">Plan · Design · Build · Integrate · Secure · Deploy · Maintain</p>
        </div>
        <HeroArt />
      </div>
    </section>
  )
}

function ExpertiseStrip() {
  const items = ['Software engineering', 'AI & automation', 'Cloud & DevOps', 'Security-minded delivery']
  return (
    <div className="expertise-strip">
      <div className="container expertise-strip__inner">
        <span className="expertise-strip__label">Built around your next step</span>
        {items.map((item) => <span className="expertise-strip__item" key={item}>{item}</span>)}
      </div>
    </div>
  )
}

function Engagements() {
  const [selected, setSelected] = useState(0)
  const engagement = engagements[selected]

  return (
    <section className="engagements section" id="delivery" aria-labelledby="engagements-heading">
      <div className="container">
        <div className="engagements__heading">
          <p className="eyebrow"><span /> How we help</p>
          <h2 id="engagements-heading">Where we show up.<br /><em>And deliver.</em></h2>
        </div>
        <div className="engagement-console">
          <div className="engagement-console__bar">
            <span className="engagement-console__dots" aria-hidden="true"><i /><i /><i /></span>
            <span>RANFURLY / DELIVERY CAPABILITIES</span>
            <span className="engagement-console__code">01—06</span>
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
                  <span className="engagement-option__number">0{index + 1}</span>
                  <span>{item.need}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              ))}
            </div>
            <article className="engagement-detail" id="engagement-detail" aria-live="polite">
              <span className="engagement-detail__eyebrow">SELECTED ENGAGEMENT / 0{selected + 1}</span>
              <h3>{engagement.heading}</h3>
              <p>{engagement.description}</p>
              <ul className="engagement-tags">
                {engagement.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
              </ul>
              <a href="/contact" className="engagement-detail__link">Discuss your project <ArrowUpRight size={15} aria-hidden="true" /></a>
            </article>
          </div>
        </div>
        <div className="engagement-stack" aria-label="Technology stack">
          {technologyStack.map((technology) => (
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
          ))}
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
            <p className="eyebrow"><span /> How we can help</p>
            <h2>From the first idea to a <em>secure, production-ready product.</em></h2>
          </div>
          <p>Explore five connected capabilities, from software and AI to cloud infrastructure, secure engineering, and long-term product support.</p>
        </div>
        <div className="service-grid">
          {servicePillars.map((pillar, index) => {
            const Icon = servicePillarIcons[index]
            return <article className="service-card" key={pillar.slug}>
              <div className="service-card__top">
                <div className={`service-card__icon service-card__icon--${['sage', 'sky', 'sand'][index % 3]}`}><Icon size={22} strokeWidth={1.7} aria-hidden="true" /></div>
                <span className="service-card__number">{pillar.number} / 05</span>
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.intro}</p>
              <ul className="service-card__capabilities">
                {pillar.services.slice(0, 3).map(([name, slug]) => <li key={slug}>{name}</li>)}
              </ul>
              <a className="service-card__link" href={servicePath(pillar.slug)}>Explore this pillar <ArrowUpRight size={15} aria-hidden="true" /></a>
            </article>
          })}
        </div>
        <p className="services-footnote"><span>✳</span> <a href="/services">Browse all 35 service areas and find where to start.</a></p>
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
          <h2 id="why-heading">Why RanFurly</h2>
          <p>Engineering beyond the ordinary. Built to deliver, designed to scale.</p>
        </div>
        <div className="why-grid">
          {differentiators.map(({ number, title, description, Icon, featured }) => (
            <article className={`why-card${featured ? ' why-card--featured' : ''}`} key={number}>
              <div className="why-card__top">
                <span className="why-card__icon"><Icon size={20} strokeWidth={1.7} aria-hidden="true" /></span>
                <span className="why-card__number">{number}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="why-next">
          <span className="why-next__number">07</span>
          <div className="why-next__copy">
            <span className="why-next__kicker">BUILT FOR WHAT’S NEXT</span>
            <h3>Stay adaptable as technology moves.</h3>
            <p>We help businesses adopt modern architectures, AI capabilities, and automation to stay ready for what’s ahead.</p>
          </div>
          <a className="why-next__link" href="/contact">Build what’s next <ArrowUpRight size={16} aria-hidden="true" /></a>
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
          <p>Work with a dedicated engineering team from discovery through launch. You communicate directly with the people building your product, while priorities, decisions, and progress stay visible at every milestone.</p>
          <a className="text-link" href="/contact">Talk through a project <ArrowRight size={15} aria-hidden="true" /></a>
        </div>
        <div className="steps-list">
          {steps.map((step, index) => (
            <article className="step" key={step.title}>
              <span className="step__number">0{index + 1}</span>
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
              <ArrowUpRight className="step__arrow" size={18} aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section className="section work" id="work">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> Selected work</p>
            <h2>Thoughtful work,<br /><em>real outcomes.</em></h2>
          </div>
          <p>Every project story should be grounded in what was actually built and approved for sharing.</p>
        </div>
        <div className="work-panel">
          <div className="work-panel__symbol" aria-hidden="true"><Layers3 size={32} strokeWidth={1.2} /></div>
          <div>
            <span className="work-panel__eyebrow">Case studies in progress</span>
            <h3>Real projects.<br />Clear stories.</h3>
            <p>We’re preparing a small set of detailed case studies from real project records. Soon, you’ll be able to explore the challenge, the work, and the verified results behind each one.</p>
          </div>
          <div className="work-panel__stamp">Made with<br /><strong>intention</strong> ✳</div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container contact__inner">
        <div>
          <p className="eyebrow"><span /> Have a challenge in mind?</p>
          <h2>Let’s make the next<br />step <em>clear.</em></h2>
          <p>Tell us what you’re working on, what’s getting in the way, and what a useful outcome would look like.</p>
        </div>
        <a className="button button--lime" href="/contact">
          Contact RanFurly <ArrowRight size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__main">
          <Brand footer />
          <div className="footer__links">
            <a href="/services">Services</a>
            <a href="/#why-ranfurly">Why RanFurly</a>
            <a href="/#approach">Approach</a>
            <a href="/#work">Work</a>
            <a href="/contact">Contact</a>
            <a href={fiverrUrl} target="_blank" rel="noreferrer">Fiverr <ArrowUpRight size={13} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} RanFurly Systems</span>
          <span>Software for what’s next.</span>
        </div>
      </div>
    </footer>
  )
}

function ContactDetails() {
  return (
    <aside className="contact-details" aria-label="RanFurly contact details">
      <div className="contact-details__top">
        <span className="contact-details__label">Reach us directly</span>
        <span className="contact-details__spark" aria-hidden="true">✳</span>
      </div>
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
      <p className="contact-details__note">Share a little about what you’re building. We’ll take it from there.</p>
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
        <span className="contact-form__step">01 / PROJECT INQUIRY</span>
        <h2>Tell us what you have in mind.</h2>
        <p>Give us a little context and we’ll get back to you.</p>
      </div>
      <div className="contact-form__grid">
        <label className="form-field">
          <span>Your name</span>
          <input name="name" type="text" autoComplete="name" placeholder="Jane Smith" maxLength="100" required />
        </label>
        <label className="form-field">
          <span>Email address</span>
          <input name="email" type="email" autoComplete="email" placeholder="jane@company.com" maxLength="254" required />
        </label>
      </div>
      <label className="form-field">
        <span>Company <small>(optional)</small></span>
        <input name="company" type="text" autoComplete="organization" placeholder="Your company" maxLength="120" />
      </label>
      <label className="form-field">
        <span>What would you like to build?</span>
        <textarea name="message" rows="5" placeholder="A few details about your project, goals, or the challenge you’re solving…" maxLength="5000" required />
      </label>
      <div className="contact-form__trap" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex="-1" autoComplete="off" />
      </div>
      <div className="contact-form__submit-row">
        <p className="contact-form__privacy">Your details are only used to respond to your inquiry.</p>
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
          <h1>Good work starts<br />with a <em>conversation.</em></h1>
          <p>Tell us where you want to go. We’ll help you find a practical way to get there.</p>
        </div>
        <div className="contact-page__grid">
          <ContactDetails />
          <ContactForm />
        </div>
        <p className="contact-page__address-note">RanFurly Systems, Inc. · {address}</p>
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
          <ExpertiseStrip />
          <Engagements />
          <Services />
          <WhyRanFurly />
          <Approach />
          <Work />
          <Contact />
        </main>
      )}
      <Footer />
    </>
  )
}
