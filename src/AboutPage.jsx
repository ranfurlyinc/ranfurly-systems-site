import { ArrowRight, ArrowUpRight, Braces, Cloud, Layers3, ShieldCheck, Sparkles, Workflow } from 'lucide-react'
import { servicePath, servicePillars } from './serviceCatalog.js'
import { RanfurlyHeroSection } from './components/RanfurlyHeroSection.jsx'
import LifecycleBand from './components/LifecycleBand.jsx'

const icons = [Braces, Sparkles, Cloud, ShieldCheck, Layers3, Workflow]
const serviceDescriptions = [
  'Web applications, SaaS platforms, business systems and custom digital products built around your requirements.',
  'AI features, assistants and connected workflows that solve practical product and operations needs.',
  'Cloud environments, containers and delivery pipelines prepared to run and evolve your applications.',
  'Security-conscious application and infrastructure engineering, with specialist collaboration when needed.',
  'Testing, modernization, troubleshooting and maintenance to keep products ready for what comes next.',
  'Digital strategy, process modernization, system integration and adoption planning.',
]
const principles = [
  ['Start with the requirement', 'Understand the business need, users and constraints before choosing a technical direction.'],
  ['Make practical decisions', 'Choose frameworks, platforms and infrastructure to fit the job and the team that will maintain it.'],
  ['Deliver in clear stages', 'Keep scope, milestones and technical decisions visible as work moves toward release.'],
  ['Stay involved after launch', 'Plan for operations, maintenance and future improvements as part of the product lifecycle.'],
]

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="container about-hero__inner">
          <div className="about-hero__copy" data-reveal>
            <p className="eyebrow"><span /> About ranfurly</p>
            <h1>A software engineering partner for <em>building what comes next.</em></h1>
            <p>ranfurly helps businesses design, develop and deliver digital products. We bring custom software, AI integration, cloud infrastructure and security-conscious engineering together to turn business requirements into dependable technology.</p>
            <div className="about-hero__actions">
              <a className="button" href="/contact">Discuss Your Project <ArrowRight size={17} aria-hidden="true" /></a>
              <a className="about-text-link" href="/services">Explore our services <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="about-hero__diagram" data-reveal>
            <RanfurlyHeroSection embedded initialPillar={1} />
          </div>
        </div>
      </section>

      <section className="about-services section" aria-labelledby="about-services-heading">
        <div className="container">
          <div className="section-heading"><div><p className="eyebrow"><span /> What we do</p><h2 id="about-services-heading">More than software development. <em>Connected engineering.</em></h2></div><p>A successful digital product needs the right architecture, infrastructure and plan for ongoing improvement. We bring those capabilities together across six service areas.</p></div>
          <div className="about-capability-grid">{servicePillars.map((pillar, index) => { const Icon = icons[index]; return <article className="about-capability" key={pillar.slug} data-reveal><div className="about-capability__top"><i><Icon size={20} strokeWidth={1.7} aria-hidden="true" /></i><h3>{pillar.short}</h3></div><p>{serviceDescriptions[index]}</p><a href={servicePath(pillar.slug)}>Explore {pillar.short} <ArrowUpRight size={15} aria-hidden="true" /></a></article> })}</div>
        </div>
      </section>

      <section className="about-why section" aria-labelledby="about-why-heading">
        <div className="container about-why__grid"><div className="about-why__intro"><p className="eyebrow"><span /> Why ranfurly</p><h2 id="about-why-heading">One engineering partner. <em>Connected capabilities.</em></h2><p>When development, deployment and ongoing improvements are disconnected, useful context gets lost. We connect the work across the product lifecycle, with clear communication and decisions shaped around your requirements.</p><a className="about-text-link" href="/approach">See how we work <ArrowRight size={16} aria-hidden="true" /></a></div><div className="about-principles">{principles.map(([title, text]) => <article key={title}><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div>
      </section>

      <section className="about-process section" aria-labelledby="about-process-heading"><div className="container"><div className="section-heading"><div><p className="eyebrow"><span /> Our engineering approach</p><h2 id="about-process-heading">From first idea to <em>production and beyond.</em></h2></div><p>Planning, architecture, development, testing, infrastructure and improvement work as connected parts of delivery.</p></div></div><LifecycleBand /><div className="container"><a className="about-process__link" href="/approach">Explore our approach <ArrowRight size={16} aria-hidden="true" /></a></div></section>

      <section className="about-cta"><div className="container about-cta__inner"><div><p className="eyebrow"><span /> Let’s build something</p><h2>Have a product or technical challenge in mind?</h2><p>Tell us what you’re trying to achieve. Let’s discuss an engineering approach that can move it forward.</p></div><a className="button button--lime" href="/contact">Discuss Your Project <ArrowRight size={17} aria-hidden="true" /></a></div></section>
    </main>
  )
}
