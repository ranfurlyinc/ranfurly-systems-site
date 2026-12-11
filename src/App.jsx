import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  Cloud,
  Layers3,
  Menu,
  Network,
  Sparkles,
  X,
} from 'lucide-react'

const fiverrUrl = 'https://www.fiverr.com/dexecutioner'

const services = [
  {
    number: '01',
    title: 'Web products & custom software',
    description:
      'From focused MVPs to established platforms, build the tools and experiences your customers and team need.',
    Icon: Braces,
    tone: 'sage',
  },
  {
    number: '02',
    title: 'AI & intelligent workflows',
    description:
      'Make repetitive, document-heavy work easier with thoughtful automation and AI that fits your process.',
    Icon: Sparkles,
    tone: 'sky',
  },
  {
    number: '03',
    title: 'Cloud & delivery engineering',
    description:
      'Deploy with confidence, improve the foundations behind your product, and make handover clear and maintainable.',
    Icon: Cloud,
    tone: 'sand',
  },
]

const steps = [
  {
    title: 'Understand the opportunity',
    description: 'We learn what you’re trying to change, who it affects, and what constraints matter.',
  },
  {
    title: 'Shape a practical plan',
    description: 'Agree on scope, milestones, responsibilities, and how we’ll know the work is ready.',
  },
  {
    title: 'Build in visible steps',
    description: 'Review working progress together, adjust early, and keep decisions documented.',
  },
  {
    title: 'Launch with confidence',
    description: 'Deploy, document, and hand over the work with a clear next step for your team.',
  },
]

function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? ' brand--footer' : ''}`} href="#top" aria-label="RanFurly Systems home">
      <span className="brand__mark" aria-hidden="true">R</span>
      <span>RanFurly Systems</span>
    </a>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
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
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#approach" onClick={closeMenu}>Approach</a>
            <a href="#work" onClick={closeMenu}>Work</a>
            <a className="button button--small" href={fiverrUrl} target="_blank" rel="noreferrer">
              Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}

function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-art__orbit hero-art__orbit--one" />
      <div className="hero-art__orbit hero-art__orbit--two" />
      <div className="hero-art__halo"><span /><span /></div>
      <div className="hero-art__core"><span>R</span></div>
      <div className="hero-art__node hero-art__node--one"><Sparkles /></div>
      <div className="hero-art__node hero-art__node--two"><Layers3 /></div>
      <div className="hero-art__node hero-art__node--three"><Network /></div>
      <div className="hero-art__node hero-art__node--four"><Check /></div>
      <span className="hero-art__caption">Ideas, engineered</span>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="eyebrow"><span /> Software for what’s next</p>
          <h1>Make your next<br />move <em>work.</em></h1>
          <p className="hero__intro">
            We help growing businesses turn ambitious ideas and everyday bottlenecks into useful software,
            intelligent workflows, and dependable digital foundations.
          </p>
          <div className="hero__actions">
            <a className="button" href={fiverrUrl} target="_blank" rel="noreferrer">
              Let’s talk <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="text-link" href="#services">What we do <ArrowDown size={15} aria-hidden="true" /></a>
          </div>
          <p className="hero__note">A thoughtful engineering partner, from first sketch to reliable release.</p>
        </div>
        <HeroArt />
      </div>
    </section>
  )
}

function ExpertiseStrip() {
  const items = ['Custom software', 'AI workflows', 'Cloud engineering', 'Product delivery']
  return (
    <div className="expertise-strip">
      <div className="container expertise-strip__inner">
        <span className="expertise-strip__label">Built around your next step</span>
        {items.map((item) => <span className="expertise-strip__item" key={item}>{item}</span>)}
      </div>
    </div>
  )
}

function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> How we can help</p>
            <h2>Good technology starts with the <em>right problem.</em></h2>
          </div>
          <p>Practical engineering for the work you need to get done, with a clear path from first conversation to a working release.</p>
        </div>
        <div className="service-grid">
          {services.map(({ number, title, description, Icon, tone }) => (
            <article className="service-card" key={number}>
              <div className={`service-card__icon service-card__icon--${tone}`}><Icon size={22} strokeWidth={1.7} aria-hidden="true" /></div>
              <span className="service-card__number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <ArrowUpRight className="service-card__arrow" size={18} aria-hidden="true" />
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
          <p>Great delivery is a series of understandable decisions. We keep the goal visible, make progress easy to review, and leave you with a result your team can own.</p>
          <a className="text-link" href={fiverrUrl} target="_blank" rel="noreferrer">Talk through a project <ArrowRight size={15} aria-hidden="true" /></a>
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
        <a className="button button--lime" href={fiverrUrl} target="_blank" rel="noreferrer">
          Start a conversation <ArrowUpRight size={17} aria-hidden="true" />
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
            <a href="#services">Services</a>
            <a href="#approach">Approach</a>
            <a href="#work">Work</a>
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

export default function App() {
  return (
    <>
      <div className="topline" />
      <Header />
      <main>
        <Hero />
        <ExpertiseStrip />
        <Services />
        <Approach />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
