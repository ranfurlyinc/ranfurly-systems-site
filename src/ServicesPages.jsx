import { ArrowRight, ArrowUpRight, Braces, Check, ChevronRight, Cloud, Database, Globe, Layers3, PanelsTopLeft, PlugZap, ShieldCheck, Smartphone, Sparkles, Workflow, Wrench } from 'lucide-react'
import { servicePath, servicePillars } from './serviceCatalog.js'
import { ServiceTopics } from './ServiceTopics.jsx'

const icons = [Braces, Sparkles, Cloud, ShieldCheck, Layers3, Workflow]
const softwareStack = [
  { name: 'React', logo: '6a2ea986ff6ee0eb74eb9adb_react.svg' }, { name: 'TypeScript', logo: '6a2ea986de5c19bff7484388_typscript.svg' },
  { name: 'Next.js', logo: '65ef2477e53824fb010b5e60_next.js.png' }, { name: 'Tailwind CSS', logo: '6aebd1397860ffa7840237f3_Tailwind%20CSS.png' },
  { name: 'Angular', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' }, { name: 'Vite', logo: 'https://cdn.simpleicons.org/vite' },
  { name: 'React Native', logo: '6a2ea986ff6ee0eb74eb9adb_react.svg' }, { name: 'Expo', logo: 'https://cdn.simpleicons.org/expo' },
  { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' }, { name: 'Swift', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg' }, { name: 'Kotlin', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg' },
  { name: 'Node.js', logo: '65ef246828f175600449f520_node.js.png' }, { name: 'Python', logo: '6a2ea986810063a4339fc7c0_python.svg' },
  { name: 'Express.js', logo: 'https://cdn.simpleicons.org/express' }, { name: 'NestJS', logo: 'https://cdn.simpleicons.org/nestjs' },
  { name: 'FastAPI', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' }, { name: 'Django', logo: 'https://cdn.simpleicons.org/django' },
  { name: 'PostgreSQL', logo: '65ef24681c59e6d7d90713b3_postgresql.png' }, { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' }, { name: 'Redis', logo: 'https://cdn.simpleicons.org/redis' },
  { name: 'Prisma', logo: '6aebd2c83e0c9ab9cfd97809_Prisma.png' }, { name: 'Drizzle ORM', logo: 'https://cdn.simpleicons.org/drizzle' },
  { name: 'JWT', logo: '6aebd2c83515fb85c9b4e4e3_JWT.png' }, { name: 'Clerk', logo: 'https://cdn.simpleicons.org/clerk' }, { name: 'Auth0', logo: 'https://cdn.simpleicons.org/auth0' },
  { name: 'Stripe', logo: 'https://cdn.simpleicons.org/stripe' },
  { name: 'GraphQL', logo: 'https://cdn.simpleicons.org/graphql' }, { name: 'Postman', logo: '6aebd37dd1b9373fbe6b1aec_Postman.png' },
  { name: 'Playwright', logo: '6aebd37d0925f4c93545a906_Playwright.png' }, { name: 'Cypress', logo: 'https://cdn.simpleicons.org/cypress' },
  { name: 'Jest', logo: 'https://cdn.simpleicons.org/jest' }, { name: 'Vitest', logo: 'https://cdn.simpleicons.org/vitest' },
  { name: 'AWS', logo: '6a2ea98699f47e772c6cbd14_aws.svg' }, { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
  { name: 'GitHub', logo: '65ef2468c40fcc781bcdd7e8_github.png' }, { name: 'GitHub Actions', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg' },
]
const toolkitGroups = [
  { title: 'Frontend development', technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Angular', 'Vite'] },
  { title: 'Mobile applications', technologies: ['React Native', 'Expo', 'Flutter', 'Swift', 'Kotlin'] },
  { title: 'Backend & API development', technologies: ['Node.js', 'Python', 'Express.js', 'NestJS', 'FastAPI', 'Django', 'GraphQL', 'Postman'] },
  { title: 'Database design', technologies: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Prisma', 'Drizzle ORM'] },
  { title: 'Payments & subscriptions', technologies: ['Stripe'] },
  { title: 'Accounts & access control', technologies: ['JWT', 'Clerk', 'Auth0'] },
  { title: 'Quality assurance', technologies: ['Playwright', 'Cypress', 'Jest', 'Vitest'] },
  { title: 'Cloud & delivery', technologies: ['AWS', 'Docker', 'Kubernetes', 'GitHub', 'GitHub Actions'] },
]
const technologyLogoBase = 'https://cdn.prod.website-files.com/65d8a073ff21367ff62a8eba/'
const aiStack = [
  { title: 'Models & providers', tools: [['OpenAI','/openai-mark.svg'],['Anthropic Claude','https://cdn.simpleicons.org/anthropic'],['Google Gemini','https://cdn.simpleicons.org/googlegemini'],['Grok Bot','https://cdn.jsdelivr.net/gh/terravidhal/logoforge@main/logos/grok/official-icon.svg']] },
  { title: 'AI frameworks & protocols', tools: [['LangChain','https://cdn.simpleicons.org/langchain'],['Vercel AI SDK','https://cdn.simpleicons.org/vercel'],['Model Context Protocol','https://cdn.simpleicons.org/modelcontextprotocol'],['LlamaIndex','https://raw.githubusercontent.com/gilbarbara/logos/main/logos/llama-index-icon.svg']] },
  { title: 'Knowledge & retrieval', tools: [['Pinecone','https://www.pinecone.io/images/brand/pinecone-logomark-black.svg'],['pgvector','/pgvector-mark.svg'],['PostgreSQL','65ef24681c59e6d7d90713b3_postgresql.png']] },
  { title: 'Workflow automation', tools: [['n8n','https://cdn.simpleicons.org/n8n'],['Zapier','https://cdn.simpleicons.org/zapier'],['Playwright','6aebd37d0925f4c93545a906_Playwright.png']] },
]
const cloudTools = [
  { title: 'Cloud platforms', tools: [
    ['AWS','6a2ea98699f47e772c6cbd14_aws.svg'], ['Microsoft Azure','6aebd38861b54d1d14f422d9_Microsoft%20Azure.png'], ['Google Cloud','65ef24661cf6776bde7c92fa_google_cloud.png'], ['DigitalOcean','https://cdn.simpleicons.org/digitalocean'],
  ] },
  { title: 'Containers & infrastructure', tools: [
    ['Docker','https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg'], ['Kubernetes','https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg'], ['Terraform','6aebd37de303ff7450eae083_Terraform.png'], ['Linux','https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg'], ['Nginx','https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg'],
  ] },
  { title: 'CI/CD & source control', tools: [
    ['GitHub Actions','https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg'], ['GitLab CI/CD','https://cdn.simpleicons.org/gitlab'], ['GitHub','65ef2468c40fcc781bcdd7e8_github.png'],
  ] },
  { title: 'Monitoring & observability', tools: [
    ['Prometheus','https://cdn.simpleicons.org/prometheus'], ['Grafana','https://cdn.simpleicons.org/grafana'], ['Datadog','https://cdn.simpleicons.org/datadog'], ['AWS CloudWatch','https://awsfundamentals.com/assets/aws-icons/Arch_Amazon-CloudWatch_64.svg'], ['OpenTelemetry','https://cdn.simpleicons.org/opentelemetry'],
  ] },
]
const qualityTools = [
  { title: 'Testing & quality', tools: [['Playwright','6aebd37d0925f4c93545a906_Playwright.png'],['Cypress','https://cdn.simpleicons.org/cypress'],['Jest','https://cdn.simpleicons.org/jest'],['Vitest','https://cdn.simpleicons.org/vitest'],['QASE','6aebd37d773e9676cde9758c_QASE.png'],['Postman','6aebd37dd1b9373fbe6b1aec_Postman.png']] },
  { title: 'Performance & monitoring', tools: [['Sentry','6aebd37da2b02c7e5bbdbb83_Sentry.png'],['Datadog','https://cdn.simpleicons.org/datadog'],['Grafana','https://cdn.simpleicons.org/grafana'],['Prometheus','https://cdn.simpleicons.org/prometheus'],['LogRocket','https://cdn.simpleicons.org/logrocket']] },
  { title: 'Application & data', tools: [['GitHub','65ef2468c40fcc781bcdd7e8_github.png'],['Node.js','65ef246828f175600449f520_node.js.png'],['Python','6a2ea986810063a4339fc7c0_python.svg'],['PostgreSQL','65ef24681c59e6d7d90713b3_postgresql.png'],['MongoDB','https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg']] },
]


function ServiceCTA({ title = 'Have a project in mind?' }) {
  return (
    <section className="services-cta" data-reveal>
      <div>
        <p className="eyebrow"><span /> {title}</p>
        <h2>Let’s find the right{' '}<br /><em>way forward.</em></h2>
        <p>Tell us what you’re building or improving. We’ll help shape a practical next step.</p>
      </div>
      <a className="button button--lime" href="/contact">Discuss a Project <ArrowRight size={17} aria-hidden="true" /></a>
    </section>
  )
}

function PillarVisual({ pillar, Icon }) {
  return (
    <div className={`pillar-visual pillar-visual--${pillar.slug}`} aria-hidden="true">
      <div className="pillar-visual__orbit pillar-visual__orbit--one" />
      <div className="pillar-visual__orbit pillar-visual__orbit--two" />
      <div className="pillar-visual__core"><Icon size={34} strokeWidth={1.5} /></div>
      <span className="pillar-visual__node pillar-visual__node--one">{pillar.number} / ENGINEERING</span>{' '}
      <span className="pillar-visual__node pillar-visual__node--two"><strong className="brand-word">ranfurly</strong>{' '}Systems, Inc.</span>
    </div>
  )
}

function Breadcrumbs({ current, parent }) {
  return (
    <>
    <nav className="service-breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a><ChevronRight size={14} aria-hidden="true" />
      {current === 'Services' ? <span aria-current="page">Services</span> : <>
        <a href="/services">Services</a>
        {parent && <><ChevronRight size={14} aria-hidden="true" /><a href={servicePath(parent.slug)}>{parent.short}</a></>}
        <ChevronRight size={14} aria-hidden="true" /><span aria-current="page">{current}</span>
      </>}
    </nav>
    </>
  )
}

export function ServicesOverview() {
  return (
    <main className="services-page">
      <div className="container">
        <Breadcrumbs current="Services" />
        <header className="services-overview-heading" data-reveal>
          <h1>Engineering for every{' '}<br />stage of <em>your product.</em></h1>
        </header>
        <div className="services-pillar-grid">
          {servicePillars.map((pillar, index) => {
            const Icon = icons[index]
            return (
              <article className={`services-pillar-card services-pillar-card--${pillar.slug}`} key={pillar.slug} data-reveal>
                <h2><a href={servicePath(pillar.slug)}><span className="services-pillar-card__icon"><Icon size={20} aria-hidden="true" /></span><span className="services-pillar-card__title">{pillar.short}</span></a></h2>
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
  const isAiPillar = pillar.slug === 'ai-automation'
  const Icon = icons[pillarIndex]
  if (pillar.slug === 'software-development') return <SoftwareDevelopmentPage pillar={pillar} />
  if (isAiPillar) return <AiAutomationPage pillar={pillar} />
  if (pillar.slug === 'cloud-devops') return <CloudDevOpsPage pillar={pillar} />
  if (pillar.slug === 'security-engineering') return <SecurityEngineeringPage pillar={pillar} />
  if (pillar.slug === 'product-quality-support') return <ProductQualityPage pillar={pillar} />
  if (pillar.slug === 'digital-transformation') return <DigitalTransformationPage pillar={pillar} />
  return (
    <main className={`services-page service-detail-page service-detail-page--${pillar.slug}`}>
      <div className="container">
        <Breadcrumbs current={pillar.short} />
        <section className="service-detail-hero" data-reveal>
          <div>
            <p className="eyebrow"><span /> {pillar.number} / {pillar.short.toUpperCase()}</p>
            <h1>{pillar.headline}</h1>
            <p>{pillar.intro}</p>
          </div>
          <PillarVisual pillar={pillar} Icon={Icon} />
        </section>
        <section className="service-detail-intro" data-reveal>
          <p className="eyebrow"><span /> {isAiPillar ? 'A PRACTICAL AI APPROACH' : 'A complete engineering capability'}</p>
          <h2>{isAiPillar ? <>Choose AI for the task,{' '}<br /><em>not the trend.</em></> : <>Built to work together.{' '}<br /><em>Ready to grow with you.</em></>}</h2>
          <p>{pillar.detail}</p>
        </section>
        <section className="service-content-grid" data-reveal>
          <article className="service-content-card" data-reveal>
            <p className="eyebrow"><span /> WHAT WE DELIVER</p>
            <h2>Practical capabilities{' '}<br />for real projects.</h2>
            <ul className="service-check-list">{pillar.deliverables.map((item) => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul>
          </article>
          <article className="service-content-card service-content-card--process" data-reveal>
            <p className="eyebrow"><span /> HOW WE WORK</p>
            <h2>Clear stages.{' '}<br />Visible progress.</h2>
            <ol className="service-process-list">{pillar.process.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ol>
          </article>
        </section>
        {pillar.securityNote && <aside className="service-security-note"><ShieldCheck size={22} aria-hidden="true" /><p>{pillar.securityNote}</p></aside>}
        {!isAiPillar && (
          <section className="service-subservices" data-reveal>
            <div className="service-subservices__heading"><div><p className="eyebrow"><span /> CAPABILITIES IN THIS PILLAR</p><h2>One capability.{' '}<br /><em>Many ways to help.</em></h2></div><p>These are the services we bring together within {pillar.short.toLowerCase()}. We’ll shape the scope around your priorities.</p></div>
            <div className="service-subservice-grid">{pillar.services.map(([name], index) => <div className="service-subservice" key={name} data-reveal><span>{String(index + 1).padStart(2, '0')}</span><strong>{name}</strong></div>)}</div>
          </section>
        )}
        <ServiceCTA />
      </div>
    </main>
  )
}

function ProductQualityPage({ pillar }) {
  const capabilities = [
    ['Technical Discovery & Architecture', ['Existing application and codebase reviews', 'Technical architecture reviews', 'Identify technical debt and improvement areas', 'Practical recommendations and improvement planning']],
    ['Quality Assurance & Testing', ['Functional and regression testing', 'API and integration testing', 'Automated testing', 'Bug identification and reporting', 'Test important application workflows']],
    ['Application Modernization', ['Legacy application improvements', 'Code refactoring and cleanup', 'Framework and dependency updates', 'Backend, frontend, database and API improvements']],
    ['Performance & Reliability', ['Application performance analysis', 'Slow query and API troubleshooting', 'Frontend and backend optimization', 'Error monitoring and troubleshooting', 'Reliability improvements']],
    ['Bug Fixing & Technical Support', ['Application bug fixing', 'Production issue investigation', 'API and integration troubleshooting', 'Compatibility and dependency issues', 'Technical problem resolution']],
    ['Ongoing Maintenance & Development', ['Regular application updates', 'Feature improvements and enhancements', 'Dependency and framework maintenance', 'Documentation and technical handover', 'Continued development support']],
  ]
  const stages = [
    ['Understand', 'Review the application, codebase, architecture and reported issues.'], ['Assess', 'Identify defects, technical debt, performance concerns and opportunities.'],
    ['Prioritize', 'Agree on the fixes and improvements that matter most.'], ['Improve', 'Implement the agreed changes, fixes and enhancements.'],
    ['Test', 'Verify changes and check important existing functionality.'], ['Maintain', 'Release improvements, document the work and support next steps.'],
  ]
  const services = ['Technical Discovery & Planning', 'Software Architecture Review', 'Quality Assurance & Testing', 'Application Modernization', 'Performance & Reliability Improvements', 'Ongoing Maintenance & Support']
  return (
    <main className="services-page service-detail-page service-quality-page">
      <div className="container">
        <Breadcrumbs current={pillar.short} />
        <section className="quality-hero" data-reveal><h1>Keep your software reliable and <em>ready to evolve.</em></h1><p>We help businesses test, maintain and improve their software. From resolving technical issues and improving performance to modernizing existing applications, we help keep products useful as requirements change.</p></section>
        <section className="cloud-section quality-deliver" data-reveal><div className="software-section-heading"><p className="eyebrow"><span /> WHAT WE DELIVER</p></div>
          <div className="cloud-capabilities">{capabilities.map(([title, items]) => <article key={title} data-reveal><h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
        </section>
        <section className="cloud-section quality-process" data-reveal><div className="security-process__heading"><div><p className="eyebrow"><span /> HOW WE WORK</p><h2>From technical review to continuous improvement.</h2></div><p>We assess the current product, agree priorities, then make and verify improvements in practical steps.</p></div>
          <div className="quality-process__grid">{stages.map(([title, description]) => <article key={title} data-reveal><h3>{title}</h3><p>{description}</p></article>)}</div>
        </section>
        <section className="cloud-section quality-services" data-reveal><div className="software-section-heading"><p className="eyebrow"><span /> CHOOSE WHERE TO START</p><h2>Focused support for your product.</h2></div>
          <div className="cloud-services-grid">{services.map((name) => <article key={name} data-reveal><h3>{name}</h3></article>)}</div>
        </section>
        <section className="software-stack-visual quality-toolkit" data-reveal><h2 className="cloud-toolkit__title">Tools for quality and ongoing improvement.</h2>
          <div className="cloud-toolkit-groups">{qualityTools.map((group) => <div className="cloud-toolkit-group" key={group.title} data-reveal><h3>{group.title}</h3><div className="cloud-toolkit-tools">{group.tools.map(([name, logo]) => <div className="cloud-toolkit-tool" key={name}><img src={logo.startsWith('http') ? logo : `${technologyLogoBase}${logo}`} alt="" loading="lazy" onError={(event) => { event.currentTarget.hidden = true }} /><span>{name}</span></div>)}</div></div>)}</div>
        </section>
        <section className="cloud-cta quality-cta" data-reveal><div><p className="eyebrow"><span /> IMPROVE YOUR EXISTING SOFTWARE</p><h2>Let’s make your software{' '}<br /><em>work better.</em></h2><p>Whether you need to resolve technical issues, improve an existing application or keep your product evolving, let’s discuss what needs attention.</p></div><a className="button" href="/contact">Discuss a Project <ArrowRight size={17} aria-hidden="true" /></a></section>
      </div>
    </main>
  )
}

function SecurityEngineeringPage({ pillar }) {
  const capabilities = [
    ['Secure Application Development', ['Security-conscious application architecture', 'Secure coding practices', 'Authentication and authorization', 'Input validation and data protection', 'Secure API development and integrations']],
    ['Application & Infrastructure Security', ['Application configuration and access controls', 'Server and environment security configuration', 'Dependency and package security improvements', 'Secrets and credential management', 'Security improvements across development and deployment']],
    ['DevSecOps Engineering', ['Security checks within CI/CD workflows', 'Automated dependency and vulnerability checks', 'Secure build and deployment practices', 'Environment and configuration validation', 'Security-conscious development workflows']],
    ['Security Assessment & Remediation', ['Application and infrastructure security reviews', 'Vulnerability identification and prioritization', 'Implementation of application and configuration fixes', 'Verification of completed remediation']],
  ]
  const stages = [
    ['Understand the environment', 'Review your application, infrastructure, data and integrations.'],
    ['Assess security needs', 'Identify risks, security requirements and the right level of review.'],
    ['Engineer improvements', 'Apply secure development practices and address agreed findings.'],
    ['Verify and hand over', 'Review completed changes and document the work delivered.'],
  ]
  return (
    <main className="services-page service-detail-page service-security-page">
      <div className="container">
        <Breadcrumbs current={pillar.short} />
        <section className="security-hero" data-reveal><h1>Make <em>security</em> part of the engineering process.</h1>
          <p>Our security engineers work alongside the development team to build security into applications, infrastructure and deployment, and to assess and address risks as products evolve.</p>
        </section>
        <section className="cloud-section security-deliver" data-reveal><div className="software-section-heading"><p className="eyebrow"><span /> WHAT WE DELIVER</p><h2>Security-conscious engineering.</h2></div>
          <div className="cloud-capabilities">{capabilities.map(([title, items]) => <article key={title} data-reveal><h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
        </section>
        <section className="cloud-section security-process" data-reveal><div className="security-process__heading"><div><p className="eyebrow"><span /> HOW WE WORK</p><h2>Security built into every step.</h2></div><p>Our security engineers work with the product and development team to understand your environment, identify project needs, implement improvements, and verify the work.</p></div>
          <div className="security-process__grid">{stages.map(([title, description]) => <article key={title} data-reveal><h3>{title}</h3><p>{description}</p></article>)}</div>
        </section>
        <section className="cloud-cta security-cta" data-reveal><div><p className="eyebrow"><span /> BUILD WITH SECURITY IN MIND</p><h2>Let’s make your software{' '}<br /><em>more secure.</em></h2><p>Whether you’re developing a new application, improving existing infrastructure or addressing security findings, let’s discuss how we can help.</p></div><a className="button" href="/contact">Discuss a Project <ArrowRight size={17} aria-hidden="true" /></a></section>
      </div>
    </main>
  )
}

function CloudDevOpsPage({ pillar }) {
  const capabilities = [
    ['Cloud Architecture & Infrastructure', ['Cloud infrastructure planning and setup', 'AWS, Azure and Google Cloud', 'VPS and Linux server configuration', 'Hosting environments and networking']],
    ['Cloud Deployment & Migration', ['Application deployment', 'Cloud and VPS migration', 'Server and production environment setup', 'Domain, DNS and SSL configuration']],
    ['Docker & Kubernetes', ['Application containerization', 'Docker and Docker Compose', 'Kubernetes deployment and configuration', 'Container management']],
    ['CI/CD & Deployment Automation', ['CI/CD pipeline development', 'GitHub Actions and GitLab CI/CD', 'Automated build, testing and deployment', 'Release and deployment workflows']],
    ['Infrastructure as Code', ['Infrastructure provisioning with Terraform', 'Infrastructure configuration and automation', 'Environment setup and management']],
    ['Monitoring & Maintenance', ['Server and application monitoring', 'Logging and performance monitoring', 'Infrastructure troubleshooting', 'Updates, maintenance and optimization']],
  ]
  return (
    <main className="services-page service-detail-page service-cloud-page">
      <div className="container">
        <Breadcrumbs current={pillar.short} />
        <section className="cloud-hero" data-reveal>
          <div className="cloud-hero__copy"><h1>Take your application from development to <em>production.</em></h1>
            <p>We set up dependable cloud environments, automate deployments, and maintain production infrastructure so your application is easier to release, operate, and scale.</p>
          </div>
          <div className="cloud-pipeline" role="group" aria-label="Delivery workflow from application code to monitoring">
            <p className="eyebrow"><span /> FROM CODE TO PRODUCTION</p>
            <ol className="cloud-pipeline__steps">{[['Application','Source code'],['Container','Docker'],['Pipeline','Build, test & release'],['Infrastructure','Cloud or VPS'],['Deployment','Production'],['Operations','Monitor & maintain']].map(([title, detail]) => <li className="cloud-pipeline__step" key={title}><span className="cloud-pipeline__node" /><div><strong>{title}</strong><small>{detail}</small></div></li>)}</ol>
          </div>
        </section>
        <section className="cloud-section" data-reveal><div className="software-section-heading"><p className="eyebrow"><span /> WHAT WE DELIVER</p><h2>Infrastructure that keeps delivery moving.</h2></div>
          <div className="cloud-capabilities">{capabilities.map(([title, items]) => <article key={title} data-reveal><h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
        </section>
        <ServiceTopics group="cloud" />
        <section className="software-stack-visual cloud-toolkit" aria-label="Cloud and DevOps technologies" data-reveal><h2 className="cloud-toolkit__title">Technologies behind reliable infrastructure.</h2>
          <div className="cloud-toolkit-groups">{cloudTools.map((group) => <div className="cloud-toolkit-group" key={group.title} data-reveal><h3>{group.title}</h3><div className="cloud-toolkit-tools">{group.tools.map(([name, logo]) => <div className="cloud-toolkit-tool" key={name}><img src={logo.startsWith('http') ? logo : `${technologyLogoBase}${logo}`} alt="" loading="lazy" onError={(event) => { event.currentTarget.hidden = true }} /><span>{name}</span></div>)}</div></div>)}</div>
        </section>
        <section className="cloud-cta" data-reveal>
          <div><p className="eyebrow"><span /> READY TO DEPLOY?</p><h2>Let’s build your{' '}<br /><em>cloud foundation.</em></h2>
            <p>Whether you’re deploying a new application, improving your infrastructure, or automating your delivery process, let’s find the right Cloud &amp; DevOps approach.</p>
          </div>
          <a className="button" href="/contact">Talk to an Expert <ArrowRight size={17} aria-hidden="true" /></a>
        </section>
      </div>
    </main>
  )
}

function AiAutomationPage({ pillar }) {
  const capabilities = [
    ['Generative AI Application Development', ['AI-powered features for web and business applications', 'Conversational experiences, content generation and summarization', 'Integrate model outputs into useful product workflows']],
    ['AI Agent Development', ['Agents that use approved tools and business data', 'Multi-step task execution with clear boundaries', 'Human approval and exception handling where needed']],
    ['AI Integration & LLM Solutions', ['Connect OpenAI, Claude, Gemini, Grok and other model APIs', 'Model selection, routing and structured outputs', 'Integrate AI with existing applications, APIs and databases']],
    ['Intelligent Document Processing', ['Extract and classify information from forms and files', 'Validate and route structured data into business systems', 'Flag uncertain results for human review']],
    ['Business Process Automation', ['Automate repetitive work across connected business systems', 'Coordinate API and application workflows', 'Add approvals, exception handling and monitoring']],
    ['n8n Workflow Automation', ['Design and implement n8n workflows', 'Connect triggers, APIs, AI models and business data', 'Configure retries, monitoring and error handling']],
    ['MCP Integrations', ['Connect AI assistants to approved tools and information', 'Build MCP servers and tool integrations', 'Manage permissions and validate actions']],
  ]
  return (
    <main className="services-page service-detail-page service-software-page service-ai-page">
      <div className="container">
        <Breadcrumbs current={pillar.short} />
        <section className="ai-hero" data-reveal>
          <div className="ai-hero__copy"><p className="eyebrow"><span /> AI &amp; AUTOMATION</p><h1>Put AI to work on <em>real business problems.</em></h1>
            <p>We design and build AI-powered applications, intelligent agents and automated workflows that connect your systems, simplify complex processes and make information more useful.</p>
            <div className="ai-hero__actions"><a className="button" href="/contact">Discuss an AI Project <ArrowRight size={17} aria-hidden="true" /></a><a className="ai-hero__secondary" href="#ai-capabilities">Explore capabilities <ArrowRight size={15} aria-hidden="true" /></a></div>
          </div>
        </section>
        <section className="software-outcomes" id="ai-capabilities" data-reveal>
          <div className="software-section-heading ai-services-heading"><p className="eyebrow"><span /> WHAT WE DELIVER</p><h2>Practical AI for everyday work.</h2></div>
          <div className="software-outcome-grid">{capabilities.map(([title, items]) => <article className="software-outcome" key={title} data-reveal><h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
        </section>
        <ServiceTopics group="automation" />
        <section className="software-stack-visual" aria-label="AI and automation technologies" data-reveal>
          <h2 className="ai-toolkit-title">Technologies we work with.</h2>
          <div className="ai-toolkit-groups">{aiStack.map((group) => <div className="ai-toolkit-group" key={group.title} data-reveal>
            <h3>{group.title}</h3><div className="ai-toolkit-logos">{group.tools.map(([name, logo]) => <div className="ai-toolkit-logo" key={name}><img src={logo.startsWith('http') || logo.startsWith('/') ? logo : `${technologyLogoBase}${logo}`} alt="" loading="lazy" onError={(event) => { event.currentTarget.hidden = true }} /><span>{name}</span></div>)}</div>
          </div>)}</div>
        </section>
        <section className="services-cta ai-final-cta" data-reveal>
          <div><h2>Turn complex workflows{' '}<br /><em>into intelligent systems.</em></h2>
            <p>We build AI-powered applications, intelligent agents and business automations that reduce manual work, connect your systems and help your business operate more efficiently.</p>
            <p>Start with one practical use case. We’ll help define the right solution and a clear next step.</p>
          </div>
          <a className="button" href="/contact">Discuss Your Project <ArrowRight size={17} aria-hidden="true" /></a>
        </section>
      </div>
    </main>
  )
}

function SoftwareDevelopmentPage({ pillar }) {
  const outcomeIcons = [Braces, Globe, Smartphone, Layers3, PanelsTopLeft, Braces, Database, PlugZap, Wrench]
  const outcomes = [
    ['Custom Software Development', ['Business-specific applications', 'Internal business tools', 'Custom management systems', 'Workflow-driven software']],
    ['Web Application Development', ['Customer portals', 'Business dashboards', 'Responsive web applications', 'Interactive web platforms']],
    ['Mobile App Development', ['iOS applications', 'Android applications', 'Cross-platform mobile apps', 'Mobile app and backend integration']],
    ['SaaS & MVP Development', ['SaaS platforms', 'MVP development', 'Subscription management systems', 'User accounts and billing functionality']],
    ['Frontend Development', ['Responsive user interfaces', 'Component-based development', 'Design system implementation', 'Frontend performance optimization']],
    ['Backend & API Development', ['Backend application logic', 'REST API development', 'Authentication and authorization', 'Microservices and business logic']],
    ['Database Design & Development', ['Database architecture and schema design', 'Relational and NoSQL databases', 'Data modeling', 'Query optimization']],
    ['Third-Party & Payment Integrations', ['Third-party API integrations', 'Payment gateway integration', 'Stripe and subscription billing', 'External platform and business system integrations']],
    ['Quality Assurance & Software Maintenance', ['Functional and integration testing', 'Automated testing', 'Bug fixing and troubleshooting', 'Code improvements and refactoring', 'Ongoing maintenance and support']],
  ]
  return (
    <main className="services-page service-detail-page service-detail-page--software-development service-software-page">
      <div className="container">
        <Breadcrumbs current={pillar.short} />
        <section className="software-intro" data-reveal>
          <div className="software-intro__copy">
            <p className="eyebrow"><span /> SOFTWARE DEVELOPMENT</p>
            <h1>From first idea to <em>real product.</em></h1>
            <p>We turn your goals into dependable software, from an initial release to a platform ready to scale.</p>
            <div className="software-intro__actions">
              <a className="button" href="/contact">Discuss Your Project <ArrowRight size={17} aria-hidden="true" /></a>
              <a className="software-intro__secondary" href="#software-outcomes-heading">Explore what we build <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="software-hero-art" role="img" aria-label="Illustration of a product dashboard with messaging, a delivery checklist, and product analytics">
            <div className="software-hero-art__scene" aria-hidden="true">
              <div className="software-product-window">
                <div className="software-product-window__bar"><span className="software-product-window__brand"><i /> NORTHSTAR</span><span className="software-product-window__profile">AM</span></div>
                <div className="software-product-window__body">
                  <div className="software-product-window__rail"><i /><i /><i /><i /></div>
                  <div className="software-product-window__content">
                    <div className="software-product-window__heading"><div><small>YOUR WORKSPACE</small><strong>Project overview</strong></div><span>•••</span></div>
                    <div className="software-product-window__stats"><div><small>Active projects</small><strong>12</strong><i>+2 this month</i></div><div><small>Release health</small><strong>98<span>%</span></strong><i>On track</i></div></div>
                    <div className="software-product-window__chart"><div><small>Product activity</small><span>Last 7 days</span></div><svg viewBox="0 0 300 74" preserveAspectRatio="none"><path className="software-product-window__chart-fill" d="M0 61 C25 56 30 45 55 50 S90 39 112 45 S146 24 171 34 S205 19 230 27 S267 9 300 13 V74 H0Z" /><path className="software-product-window__chart-line" d="M0 61 C25 56 30 45 55 50 S90 39 112 45 S146 24 171 34 S205 19 230 27 S267 9 300 13" /></svg><div className="software-product-window__chart-days"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div></div>
                  </div>
                </div>
              </div>
              <div className="software-product-float software-product-float--message"><div className="software-product-float__title"><span className="software-product-float__avatar">J</span><span><strong>Team chat</strong><small>Jordan · just now</small></span></div><p>That new flow feels much clearer.</p><div className="software-product-float__reply">Thanks! It’s ready for review <span>✓</span></div></div>
              <div className="software-product-float software-product-float--tasks"><strong>Release checklist</strong><span><i>✓</i> Design approved</span><span><i>✓</i> API connected</span><span><b /> Ready to deploy</span></div>
              <div className="software-product-float software-product-float--progress"><span className="software-product-float__progress-ring">85%</span><span><strong>Project progress</strong><small>Moving right along</small></span></div>
            </div>
          </div>
        </section>
        <section className="software-outcomes" aria-labelledby="software-outcomes-heading" data-reveal>
          <div className="software-section-heading"><p className="eyebrow"><span /> WHAT WE BUILD</p><h2 id="software-outcomes-heading">Software for every stage of your product.</h2></div>
          <div className="software-outcome-grid">{outcomes.map(([title, items], index) => {
            const Icon = outcomeIcons[index]
            return <article className="software-outcome" key={title} data-reveal>
              <div className="software-outcome__top"><span className="software-outcome__icon"><Icon size={19} strokeWidth={1.8} aria-hidden="true" /></span><span className="software-outcome__number">0{index + 1}</span></div>
              <h3>{title}</h3>
              <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          })}</div>
        </section>
        <section className="software-stack-visual" aria-label="Software engineering technologies" data-reveal>
            <div className="software-stack-visual__heading"><span className="software-stack-visual__dot" /> THE ENGINEERING TOOLKIT</div>
            <div className="software-toolkit-groups">{toolkitGroups.map((group) => <div className="software-toolkit-group" key={group.title} data-reveal>
              <h3>{group.title}</h3><div className="software-stack-visual__grid">
                {group.technologies.map((name) => { const technology = softwareStack.find((item) => item.name === name); return <div className="software-tech" key={name}>
                  <img src={technology.logo.startsWith('http') ? technology.logo : `${technologyLogoBase}${technology.logo}`} alt="" loading="lazy" onError={(event) => { event.currentTarget.hidden = true }} />
                  <span>{technology.name}</span>
                </div> })}
              </div>
            </div>)}</div>
        </section>
        <section className="software-idea-cta" data-reveal>
          <div><p className="eyebrow"><span /> BRING YOUR SOFTWARE IDEA TO LIFE</p><h2>Let’s build something that{' '}<br /><em>moves your business forward.</em></h2>
            <p>Whether you’re starting a new product, building a custom business application or expanding an existing platform, let’s discuss what you want to create.</p>
          </div>
          <a className="button" href="/contact">Discuss a Project <ArrowRight size={17} aria-hidden="true" /></a>
        </section>
      </div>
    </main>
  )
}

function NotFoundService() {
  return <main className="services-page"><div className="container service-not-found" data-reveal><p className="eyebrow"><span /> PAGE NOT FOUND</p><h1>Let’s get you{' '}<br /><em>back on track.</em></h1><a className="button" href="/services">Explore our service pillars <ArrowRight size={17} aria-hidden="true" /></a></div></main>
}

function DigitalTransformationPage({ pillar }) {
  const capabilities = [
    ['Transformation Strategy', ['Business goals and current state assessment', 'Opportunity mapping', 'Prioritized investment roadmap', 'Success measures and milestones']],
    ['Process Modernization', ['Workflow discovery and mapping', 'Bottleneck identification', 'Future state process design', 'Operational improvement planning']],
    ['Workflow Automation', ['Manual task automation', 'Approval workflows', 'Document processing', 'Integration with existing tools']],
    ['Legacy System Modernization', ['Application and platform assessment', 'Modernization options', 'Phased migration planning', 'Continuity during transitions']],
    ['Systems Integration', ['Connected business applications', 'API and data integration', 'Cross system workflows', 'Integration delivery planning']],
    ['Data & Reporting', ['Business data mapping', 'Reporting dashboards', 'Shared performance measures', 'Data quality improvement planning']],
    ['Digital Customer Experiences', ['Customer journey mapping', 'Self service portals', 'Digital service workflows', 'Experience improvement planning']],
    ['Technology Roadmaps', ['Platform and architecture planning', 'Delivery sequencing', 'Dependency mapping', 'Phased implementation plans']],
    ['Adoption & Outcomes', ['Stakeholder engagement', 'Rollout and training planning', 'Outcome tracking', 'Continuous improvement reviews']],
  ]
  const capabilityIcons = [Layers3, Workflow, PlugZap, PanelsTopLeft, Braces, Database, Globe, Wrench, Check]
  const toolkit = [
    ['Discovery, Process Mining & Architecture', [
      ['Process mining', ['Celonis', 'UiPath Process Mining']],
      ['Architecture & diagramming', ['SAP LeanIX', 'Miro', 'Lucidchart']],
      ['Strategy & readiness', ['SIRI', 'TOGAF', 'RACI']],
    ]],
    ['Core Business Systems', [
      ['ERP', ['SAP S/4HANA', 'Microsoft Dynamics 365', 'Odoo']],
      ['CRM', ['Salesforce', 'HubSpot']],
    ]],
    ['Workflow Automation & Integration', [
      ['App integration', ['Workato', 'Make', 'n8n']],
      ['Robotic process automation', ['UiPath', 'Microsoft Power Automate']],
    ]],
    ['Data Engineering & Analytics', [
      ['Warehouses & lakehouses', ['Snowflake', 'Databricks', 'Google BigQuery']],
      ['Data pipelines', ['Airbyte', 'Fivetran']],
      ['Business intelligence', ['Microsoft Power BI', 'Tableau']],
    ]],
    ['AI & Document Processing', [
      ['AI orchestration', ['LangChain', 'LlamaIndex', 'Microsoft Copilot Studio']],
      ['Document extraction', ['AWS Textract', 'Azure AI Document Intelligence']],
    ]],
    ['Cloud Infrastructure & Delivery', [
      ['Cloud platforms', ['AWS', 'Microsoft Azure', 'Google Cloud']],
      ['Delivery & infrastructure', ['GitHub Actions', 'Terraform', 'Docker']],
    ]],
    ['Digital Adoption & Change', [
      ['In-app guidance', ['WalkMe', 'Pendo']],
      ['Knowledge hubs', ['Notion', 'Confluence']],
    ]],
    ['Agile Delivery & Governance', [
      ['Portfolio & sprint tracking', ['Jira', 'Linear']],
      ['Change & outcome frameworks', ['Prosci ADKAR', 'OKRs']],
    ]],
  ]
  const brandIcons = {
    'Microsoft Copilot Studio': 'remaining/copilot-studio.svg', 'AWS Textract': 'remaining/textract.svg',
    'Azure AI Document Intelligence': 'remaining/document-intelligence.svg', 'Pendo': 'remaining/pendo.svg',
    'Prosci ADKAR': 'remaining/prosci.svg', 'Fivetran': 'remaining/fivetran.svg',
    'Workato': 'erp/workato.svg',
    'Microsoft Power Automate': 'erp/power-automate.svg',
    'SAP S/4HANA': 'erp/sap.svg', 'Microsoft Dynamics 365': 'erp/dynamics-365.png', 'Odoo': 'erp/odoo.svg',
    'Celonis': 'discovery/celonis.svg', 'Lucidchart': 'discovery/lucidchart.svg', 'SIRI': 'discovery/siri.png',
    'UiPath Process Mining': 'official/uipath.svg', 'UiPath': 'official/uipath.svg', 'SAP LeanIX': 'official/leanix.svg',
    'Make': 'official/make.svg', 'Google BigQuery': 'official/bigquery.svg', 'Google Cloud': 'official/google-cloud.webp',
    'LlamaIndex': 'official/llamaindex.svg',
    'Miro': 'catalog/miro.svg', 'HubSpot': 'catalog/hubspot.svg', 'Salesforce': 'catalog/salesforce.svg',
    'n8n': 'catalog/n8n.svg', 'Airbyte': 'catalog/airbyte.svg', 'Databricks': 'catalog/databricks.svg',
    'Snowflake': 'catalog/snowflake.svg', 'Microsoft Power BI': 'catalog/microsoft-power-bi.svg',
    'Tableau': 'catalog/tableau.svg', 'LangChain': 'catalog/langchain.svg', 'AWS': 'catalog/aws.svg',
    'Microsoft Azure': 'catalog/microsoft-azure.svg', 'GitHub Actions': 'catalog/github-actions.svg',
    'Terraform': 'catalog/terraform.svg', 'Docker': 'catalog/docker.svg', 'WalkMe': 'catalog/walkme.svg',
    'Notion': 'catalog/notion.svg', 'Confluence': 'catalog/confluence.svg', 'Jira': 'catalog/jira.svg', 'Linear': 'catalog/linear.svg',
  }
  const wordmarkOnly = new Set(['Linear', 'Terraform', 'Docker', 'AWS', 'Tableau', 'Airbyte', 'Snowflake', 'Databricks', 'n8n', 'UiPath', 'UiPath Process Mining', 'LangChain', 'LlamaIndex', 'SAP LeanIX', 'WalkMe', 'Notion', 'HubSpot', 'Odoo', 'Fivetran'])
  return (
    <main className="services-page service-detail-page service-detail-page--digital-transformation service-software-page service-digital-page">
      <div className="container">
        <Breadcrumbs current={pillar.short} />
        <section className="software-intro" data-reveal>
          <div className="software-intro__copy">
            <p className="eyebrow"><span /> DIGITAL TRANSFORMATION</p>
            <h1>Modernize how your <em>business works.</em></h1>
            <p>Connect people, processes, data, and technology with a practical roadmap from discovery to adoption.</p>
            <div className="software-intro__actions">
              <a className="button" href="/contact?service=digital-transformation">Discuss Your Project <ArrowRight size={17} aria-hidden="true" /></a>
              <a className="software-intro__secondary" href="#transformation-capabilities">Explore capabilities <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="software-hero-art" role="img" aria-label="Illustration of a transformation roadmap and business progress dashboard">
            <div className="software-hero-art__scene" aria-hidden="true">
              <div className="software-product-window">
                <div className="software-product-window__bar"><span className="software-product-window__brand"><i /> ROADMAP</span><span className="software-product-window__profile">DT</span></div>
                <div className="software-product-window__body">
                  <div className="software-product-window__rail"><i /><i /><i /><i /></div>
                  <div className="software-product-window__content">
                    <div className="software-product-window__heading"><div><small>TRANSFORMATION</small><strong>Delivery overview</strong></div><span>•••</span></div>
                    <div className="software-product-window__stats"><div><small>Workstreams</small><strong>8</strong><i>Connected</i></div><div><small>Milestones</small><strong>75<span>%</span></strong><i>On track</i></div></div>
                    <div className="software-product-window__chart"><div><small>Adoption progress</small><span>By phase</span></div><svg viewBox="0 0 300 74" preserveAspectRatio="none"><path className="software-product-window__chart-fill" d="M0 61 C25 56 30 45 55 50 S90 39 112 45 S146 24 171 34 S205 19 230 27 S267 9 300 13 V74 H0Z" /><path className="software-product-window__chart-line" d="M0 61 C25 56 30 45 55 50 S90 39 112 45 S146 24 171 34 S205 19 230 27 S267 9 300 13" /></svg><div className="software-product-window__chart-days"><span>MAP</span><span>PLAN</span><span>BUILD</span><span>ROLL OUT</span></div></div>
                  </div>
                </div>
              </div>
              <div className="software-product-float software-product-float--message"><div className="software-product-float__title"><span className="software-product-float__avatar">R</span><span><strong>Roadmap review</strong><small>Project team</small></span></div><p>Next phase is ready to review.</p><div className="software-product-float__reply">Goals aligned <span>✓</span></div></div>
              <div className="software-product-float software-product-float--tasks"><strong>Roadmap checklist</strong><span><i>✓</i> Goals aligned</span><span><i>✓</i> Processes mapped</span><span><b /> Rollout planned</span></div>
              <div className="software-product-float software-product-float--progress"><span className="software-product-float__progress-ring">75%</span><span><strong>Adoption progress</strong><small>Illustrative roadmap</small></span></div>
            </div>
          </div>
        </section>
        <section className="software-outcomes" aria-labelledby="transformation-capabilities" data-reveal>
          <div className="software-section-heading"><p className="eyebrow"><span /> WHAT WE DELIVER</p><h2 id="transformation-capabilities">Transformation across your business.</h2></div>
          <div className="software-outcome-grid">{capabilities.map(([title, items], index) => {
            const Icon = capabilityIcons[index]
            return <article className="software-outcome" key={title} data-reveal>
              <div className="software-outcome__top"><span className="software-outcome__icon"><Icon size={19} strokeWidth={1.8} aria-hidden="true" /></span><h3>{title}</h3></div>
              <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          })}</div>
        </section>
        <section className="software-stack-visual" aria-labelledby="transformation-toolkit-heading" data-reveal>
          <h2 className="software-stack-visual__heading digital-toolkit__heading" id="transformation-toolkit-heading"><span className="software-stack-visual__dot" aria-hidden="true" /> THE TRANSFORMATION TOOLKIT</h2>
          <p className="digital-toolkit__intro">Examples of tools and frameworks used to plan, deliver, and measure transformation.<br />The right mix depends on your existing systems and goals.</p>
          <div className="digital-toolkit-grid">{toolkit.map(([title, areas]) => <section className="digital-toolkit-category" key={title}>
            <h3 className="digital-toolkit-category__title">{title}</h3>
            {areas.map(([area, names]) => <div className="digital-toolkit-category__area" key={area}>
              <h4>{area}</h4><div className="software-stack-visual__grid">{names.map((name) => {
                const showWordmark = wordmarkOnly.has(name) && Boolean(brandIcons[name])
                return <div className="software-tech" key={name}>
                  {brandIcons[name] && <img className={`digital-toolkit-logo${name === 'Fivetran' ? ' digital-toolkit-logo--fivetran' : ''}`} src={`/brand-logos/${brandIcons[name]}`} alt={showWordmark ? name : ''} loading="lazy" />}
                  {!showWordmark && name}
                </div>
              })}</div>
            </div>)}
          </section>)}</div>
        </section>
        <section className="software-idea-cta" data-reveal>
          <div><p className="eyebrow"><span /> PLAN YOUR NEXT STEP</p><h2>Make your next change <em>count.</em></h2>
            <p>Whether you’re improving one workflow or modernizing across your business, let’s shape a roadmap around your goals.</p>
          </div>
          <a className="button" href="/contact?service=digital-transformation">Discuss a Project <ArrowRight size={17} aria-hidden="true" /></a>
        </section>
      </div>
    </main>
  )
}
