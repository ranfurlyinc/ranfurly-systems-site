import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { guides } from './guides.js'

export function GuidesIndex() {
  return (
    <main className="guides-page container">
      <p className="eyebrow"><span /> Engineering resources</p>
      <h1>Technical guides</h1>
      <p>Practical planning guides for workflow automation and AI integrations.</p>
      <div className="guides-grid">{guides.map((guide) => <article key={guide.slug}>
        <p className="eyebrow"><span /> {guide.category}</p>
        <h2><a href={`/guides/${guide.slug}`}>{guide.title}</a></h2>
        <p>{guide.description}</p>
        <a className="guides-link" href={`/guides/${guide.slug}`}>Read guide <ArrowRight size={16} aria-hidden="true" /></a>
      </article>)}</div>
    </main>
  )
}

export function GuidePage({ slug }) {
  const guide = guides.find((item) => item.slug === slug)
  if (!guide) return <main className="guides-page container"><h1>Guide not found</h1><a href="/guides">Browse guides</a></main>
  const related = guides.filter((item) => item.category === guide.category && item.slug !== slug)
  return (
    <main className="guides-page container">
      <nav className="service-breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/guides">Guides</a> / <span aria-current="page">{guide.category}</span></nav>
      <article className="guide-article">
        <p className="eyebrow"><span /> {guide.category}</p>
        <h1>{guide.title}</h1>
        <p className="guide-article__intro">{guide.description}</p>
        {guide.sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
        {guide.flow && <section><h2>Example workflow</h2><pre>{guide.flow}</pre></section>}
        {guide.example && <section><h2>Example data</h2><pre><code>{guide.example}</code></pre><p>{guide.exampleNote}</p></section>}
        <section><h2>Further reading</h2><ul>{guide.sources.map(([label, url]) => <li key={url}><a href={url}>{label} <ArrowUpRight size={14} aria-hidden="true" /></a></li>)}</ul></section>
        <aside className="guide-cta"><h2>Discuss your integration</h2><p>Tell us about your workflow, systems and goals.</p>
          <a className="button" href={`/contact?service=ai-automation&guide=${encodeURIComponent(slug)}`}>Discuss a project <ArrowRight size={16} aria-hidden="true" /></a>
        </aside>
      </article>
      <section className="guide-related"><h2>Related guides</h2>{related.map((item) => <p key={item.slug}><a href={`/guides/${item.slug}`}>{item.title}</a></p>)}<a href="/guides">All guides</a></section>
    </main>
  )
}
