import { serviceTopics } from './serviceTopics.js'
import { guides } from './guides.js'

export function ServiceTopics({ group }) {
  return (
    <section className="service-topics" aria-labelledby={`${group}-topics-heading`}>
      <p className="eyebrow"><span /> SERVICE DETAILS</p>
      <h2 id={`${group}-topics-heading`}>Explore project options.</h2>
      <div className="service-topics__grid">
        {serviceTopics[group].map(({ id, title, description, scope }) => (
          <article id={id} key={id}>
            <h3>{title}</h3><p>{description}</p><p>{scope}</p>
          </article>
        ))}
      </div>
      {group === 'automation' && <div className="guide-related"><h3>Technical guides</h3>
        {guides.map((guide) => <p key={guide.slug}><a href={`/guides/${guide.slug}`}>{guide.title}</a></p>)}
      </div>}
    </section>
  )
}
