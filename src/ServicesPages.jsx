import { useEffect } from 'react'
import { ArrowRight, ArrowUpRight, Braces, Check, ChevronRight, Cloud, Layers3, ShieldCheck, Sparkles } from 'lucide-react'
import { servicePath, servicePillars } from './serviceCatalog.js'

const icons = [Braces, Sparkles, Cloud, ShieldCheck, Layers3]

function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = title
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.append(meta)
    }
    meta.content = description
  }, [title, description])
  return null
}

function ServiceCTA({ title = 'Have a project in mind?' }) {
  return (
    <section className="services-cta">
      <div>
        <p className="eyebrow"><span /> {title}</p>
        <h2>Let’s find the right<br /><em>way forward.</em></h2>
        <p>Tell us what you’re building or improving. We’ll help shape a practical next step.</p>
      </div>
      <a className="button button--lime" href="/contact">Discuss your project <ArrowRight size={17} aria-hidden="true" /></a>
    </section>
  )
}

function PillarVisual({ pillar, Icon }) {
  return (
    <div className={`pillar-visual pillar-visual--${pillar.slug}`} aria-hidden="true">
      <div className="pillar-visual__orbit pillar-visual__orbit--one" />
      <div className="pillar-visual__orbit pillar-visual__orbit--two" />
      <div className="pillar-visual__core"><Icon size={34} strokeWidth={1.5} /></div>
      <span className="pillar-visual__node pillar-visual__node--one">{pillar.number} / ENGINEERING</span>
      <span className="pillar-visual__node pillar-visual__node--two">RANFURLY SYSTEMS</span>
    </div>
  )
}

function Breadcrumbs({ current, parent }) {
  return (
    <nav className="service-breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a><ChevronRight size={14} aria-hidden="true" />
      <a href="/services">Services</a>
      {parent && <><ChevronRight size={14} aria-hidden="true" /><a href={servicePath(parent.slug)}>{parent.short}</a></>}
      <ChevronRight size={14} aria-hidden="true" /><span aria-current="page">{current}</span>
    </nav>
  )
}

export function ServicesOverview() {
  return (
    <main className="services-page">
      <PageMeta title="Software, AI, Cloud & Engineering Services | RanFurly" description="Explore RanFurly's software development, AI automation, cloud DevOps, secure engineering, and product support services." />
      <div className="container">
        <Breadcrumbs current="Services" />
        <section className="services-overview-hero">
          <div>
            <p className="eyebrow"><span /> RANFURLY / SERVICES</p>
            <h1>Engineering for every<br />stage of <em>your product.</em></h1>
            <p>From the first product idea to production and ongoing improvement, find the engineering support that fits what you need to do next.</p>
            <a className="button" href="/contact">Discuss your project <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
          <div className="services-overview-hero__note"><span>ONE ENGINEERING PARTNER</span><strong>Plan → Build → Launch → Improve</strong><span>Direct communication · Clear milestones · Ongoing support</span></div>
        </section>
        <div className="services-pillar-grid">
          {servicePillars.map((pillar, index) => {
            const Icon = icons[index]
            return (
              <article className={`services-pillar-card services-pillar-card--${pillar.slug}`} key={pillar.slug}>
                <span className="services-pillar-card__number">{pillar.number} / 05</span>
                <span className="services-pillar-card__icon"><Icon size={23} aria-hidden="true" /></span>
                <h2><a href={servicePath(pillar.slug)}>{pillar.title}<ArrowUpRight size={18} aria-hidden="true" /></a></h2>
                <p>{pillar.intro}</p>
                <ul>{pillar.services.map(([name, slug]) => <li key={slug}><span>{name}</span></li>)}</ul>
                <a className="services-pillar-card__more" href={servicePath(pillar.slug)}>Explore {pillar.short} <ArrowRight size={15} aria-hidden="true" /></a>
              </article>
            )
          })}
        </div>
        <ServiceCTA title="Not sure what you need?" />
      </div>
    </main>
  )
}

export function ServicePage({ slug }) {
  const pillar = servicePillars.find((item) => item.slug === slug)
  if (!pillar) return <NotFoundService />

  const pillarIndex = servicePillars.indexOf(pillar)
  const Icon = icons[pillarIndex]
  return (
    <main className={`services-page service-detail-page service-detail-page--${pillar.slug}`}>
      <PageMeta title={`${pillar.title} | RanFurly Systems`} description={pillar.intro} />
      <div className="container">
        <Breadcrumbs current={pillar.short} />
        <section className="service-detail-hero">
          <div>
            <p className="eyebrow"><span /> {pillar.number} / {pillar.short.toUpperCase()}</p>
            <h1>{pillar.headline}</h1>
            <p>{pillar.intro}</p>
            <a className="button" href="/contact">Discuss your project <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
          <PillarVisual pillar={pillar} Icon={Icon} />
        </section>
        <section className="service-detail-intro">
          <p className="eyebrow"><span /> A complete engineering capability</p>
          <h2>Built to work together.<br /><em>Ready to grow with you.</em></h2>
          <p>{pillar.detail}</p>
        </section>
        <section className="service-content-grid">
          <article className="service-content-card">
            <p className="eyebrow"><span /> WHAT WE DELIVER</p>
            <h2>Practical capabilities<br />for real projects.</h2>
            <ul className="service-check-list">{pillar.deliverables.map((item) => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul>
          </article>
          <article className="service-content-card service-content-card--process">
            <p className="eyebrow"><span /> HOW WE WORK</p>
            <h2>Clear stages.<br />Visible progress.</h2>
            <ol className="service-process-list">{pillar.process.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ol>
          </article>
        </section>
        {pillar.securityNote && <aside className="service-security-note"><ShieldCheck size={22} aria-hidden="true" /><p>{pillar.securityNote}</p></aside>}
        <section className="service-subservices">
          <div className="service-subservices__heading"><div><p className="eyebrow"><span /> CAPABILITIES IN THIS PILLAR</p><h2>One capability.<br /><em>Many ways to help.</em></h2></div><p>These are the services we bring together within {pillar.short.toLowerCase()}. We’ll shape the scope around your priorities.</p></div>
          <div className="service-subservice-grid">{pillar.services.map(([name], index) => <div className="service-subservice" key={name}><span>{String(index + 1).padStart(2, '0')}</span><strong>{name}</strong></div>)}</div>
        </section>
        <ServiceCTA />
      </div>
    </main>
  )
}

function NotFoundService() {
  return <main className="services-page"><div className="container service-not-found"><p className="eyebrow"><span /> PAGE NOT FOUND</p><h1>Let’s get you<br /><em>back on track.</em></h1><a className="button" href="/services">Explore our service pillars <ArrowRight size={17} aria-hidden="true" /></a></div></main>
}
