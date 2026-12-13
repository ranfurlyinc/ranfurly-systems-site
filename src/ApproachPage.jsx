import { Activity, ArrowRight, ArrowUpRight, Check, ChevronDown, Cloud, Code2, DraftingCompass, GitBranch, RefreshCw, Search, ShieldCheck } from 'lucide-react'

const stages = [
  { title: 'Discovery & Planning', detail: 'Agree what to build, why it matters, and what comes first.', description: 'We learn about your business and users, then agree what needs to be built, why it matters, what is in scope, and what comes first.', Icon: Search },
  { title: 'Architecture & Design', detail: 'Plan how the product should work and fit together.', description: 'We plan how the product will work, including its user experience, system structure, data, and the tools and services it needs.', Icon: DraftingCompass },
  { title: 'Software Engineering', detail: 'Build the product, its core features, and integrations.', description: 'We build the product interface, application logic, database, and integrations in reviewable steps, keeping decisions and progress visible.', Icon: Code2 },
  { title: 'Quality Assurance & Security', detail: 'Check key user journeys and address security needs.', description: 'We test important user journeys, fix defects, and address security needs throughout development to prepare the application for release.', Icon: ShieldCheck },
  { title: 'Cloud & Infrastructure', detail: 'Prepare the environment that will run your software.', description: 'We configure the cloud or server environment the application needs, including deployment settings, access, and supporting infrastructure.', Icon: Cloud },
  { title: 'CI/CD & Deployment', detail: 'Automate checks and release approved changes.', description: 'We automate build and test checks, then deploy approved changes to production through a clear, repeatable release process.', Icon: GitBranch },
  { title: 'Operations & Continuous Improvement', detail: 'Support the product and improve it after launch.', description: 'After launch, we can help monitor, troubleshoot, maintain, and improve the product as user needs and business priorities change.', Icon: Activity },
]

const practices = [
  { title: 'Security & DevSecOps', description: 'Security-conscious architecture, development, and delivery, with SecurityWall.co collaboration when specialist expertise is needed.' },
  { title: 'Quality assurance', description: 'Code reviews, functional and integration testing, and automated validation.' },
  { title: 'Software architecture', description: 'Technical decisions that support maintainability, integration, and future development.' },
  { title: 'Automation & integration', description: 'Automated workflows, CI/CD pipelines, APIs, and connected business systems.' },
  { title: 'Documentation & handover', description: 'Clear technical documentation and knowledge transfer throughout delivery.' },
  { title: 'Project coordination', description: 'Planning, communication, progress tracking, and delivery coordination.' },
  { title: 'AI engineering', description: 'AI applications, intelligent agents, and workflow automation where they provide practical value.' },
]

export default function ApproachPage() {
  return (
    <main className="approach-page">
      <div className="container">
        <nav className="service-breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><ArrowRight size={14} aria-hidden="true" /><span aria-current="page">Approach</span>
        </nav>

        <header className="approach-page__intro" data-reveal>
          <div>
            <p className="eyebrow"><span /> END-TO-END ENGINEERING</p>
            <h1>From business idea<br />to <em>production.</em></h1>
          </div>
          <div className="approach-page__intro-aside">
            <p>We bring product strategy, software engineering, AI integration, quality assurance, security, and cloud infrastructure together to deliver software from initial concept through production and ongoing improvement.</p>
            <a className="button" href="/contact">Talk to an Expert <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </header>

        <section className="lifecycle-section" aria-label="Product delivery lifecycle" data-reveal>
          <div className="lifecycle-flow" aria-label="Seven delivery stages">
            {stages.map(({ title, detail, Icon }) => (
              <article className="lifecycle-stage" key={title} data-reveal>
                <div className="lifecycle-stage__top"><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
          <section className="continuous-engineering" aria-labelledby="continuous-heading" data-reveal>
            <span className="continuous-engineering__icon"><RefreshCw size={21} aria-hidden="true" /></span>
            <div>
              <p className="eyebrow"><span /> CONTINUOUS ENGINEERING</p>
              <h2 id="continuous-heading">The process doesn't stop at deployment.</h2>
              <p>New requirements, user feedback, and operational insights inform future planning, development, testing, and releases. The result is ongoing engineering—not a one-time handover.</p>
            </div>
            <span className="lifecycle-feedback__return" aria-hidden="true"><ArrowUpRight size={18} /> BACK TO DISCOVERY</span>
          </section>
        </section>

        <section className="lifecycle-details" aria-labelledby="lifecycle-details-heading" data-reveal>
          <div className="lifecycle-details__heading">
            <p className="eyebrow"><span /> FROM REQUIREMENTS TO OPERATIONS</p>
            <h2 id="lifecycle-details-heading">What happens at each stage?</h2>
            <p>Open a stage to see how the work moves from planning into production.</p>
          </div>
          <div className="lifecycle-details__list">
            {stages.map(({ title, description }) => (
              <details className="lifecycle-detail" key={title} data-reveal>
                <summary><strong>{title}</strong><ChevronDown size={18} aria-hidden="true" /></summary>
                <p>{description}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="lifecycle-practices" aria-labelledby="practices-heading" data-reveal>
          <div className="lifecycle-practices__copy">
            <p className="eyebrow"><span /> BUILT INTO THE WORK</p>
            <h2 id="practices-heading">Disciplines that span<br /><em>the full lifecycle.</em></h2>
            <p>These capabilities support the entire process, maintaining consistency from initial planning through production. They are applied according to the project’s requirements.</p>
          </div>
          <div className="lifecycle-practices__list">
            {practices.map(({ title, description }) => <article className="lifecycle-practice" key={title} data-reveal><Check size={16} aria-hidden="true" /><div><strong>{title}</strong><p>{description}</p></div></article>)}
          </div>
        </section>

        <section className="approach-page__contact" data-reveal>
          <div><p className="eyebrow"><span /> HAVE A PRODUCT IN MIND?</p><h2>Let's define the right engineering approach.</h2><p>Starting with an idea, improving an application, or planning cloud infrastructure? We’ll help shape the right next step.</p></div>
          <a className="button" href="/contact">Discuss a Project <ArrowRight size={17} aria-hidden="true" /></a>
        </section>

      </div>
    </main>
  )
}
