import { ArrowRight } from 'lucide-react'
import { teamGroups } from './team.js'

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="container about-hero__inner">
          <div className="about-hero__copy" data-reveal>
            <h1 className="eyebrow about-story-heading"><span /> Our story</h1>
            <p>Ranfurly was founded by B. A. Khan and co-founded by Tariq Khan. Their backgrounds in software architecture and infrastructure engineering bring a practical perspective to our work. Today, our team connects product design, development and delivery to help clients build and maintain digital products.</p>
            <a className="button about-approach-button" href="/approach">Explore our approach <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="about-team section" id="team" aria-labelledby="team-heading">
        <div className="container">
          <div className="section-heading"><h2 id="team-heading">Meet the team</h2></div>
          {teamGroups.map(group => (
            <div className={`team-group${group.title === 'Leadership' ? ' team-group--leadership' : ''}`} key={group.title}>
              <h3>{group.title}</h3>
              <div className="team-grid">
                {group.members.map(member => (
                  <article className="team-card" key={member.name}>
                    {member.photo
                      ? <div className="team-card__portrait"><img src={member.photo} alt={`Portrait of ${member.name}`} width="112" height="112" /></div>
                      : <div className="team-card__initials" aria-hidden="true">{member.initials}</div>}
                    <h4>{member.name}</h4>
                    <p className="team-card__role">{member.role}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="about-cta">
        <div className="container about-cta__inner">
          <div><p className="eyebrow"><span /> Work with us</p><h2>Need engineering expertise?</h2><p>Tell us which skills you need and what you’re working on. We’ll discuss the right fit for your project.</p></div>
          <a className="button button--lime" href="/contact?inquiry=hire-engineer">Hire an Engineer <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </section>
    </main>
  )
}
