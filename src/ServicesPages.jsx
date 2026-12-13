import { useEffect } from 'react'
import { ArrowRight, ArrowUpRight, Braces, Check, ChevronRight, Cloud, Layers3, ShieldCheck, Sparkles } from 'lucide-react'
import { servicePath, servicePillars } from './serviceCatalog.js'

const icons = [Braces, Sparkles, Cloud, ShieldCheck, Layers3]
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
  { title: 'AI Models & Providers', tools: ['OpenAI', 'Anthropic Claude', 'Google Gemini', 'Mistral', 'Cohere', 'Groq', 'Hugging Face', 'Together AI', 'Replicate'] },
  { title: 'Model Hosting, Routing & Local Inference', tools: ['Ollama', 'LM Studio', 'vLLM', 'llama.cpp', 'OpenRouter', 'LiteLLM', 'Portkey', 'Cloudflare AI Gateway'] },
  { title: 'AI Agents & Application Frameworks', tools: ['LangGraph', 'LangChain', 'CrewAI', 'Microsoft AutoGen', 'LlamaIndex', 'PydanticAI', 'Mastra', 'Vercel AI SDK', 'MCP', 'Function Calling', 'Composio'] },
  { title: 'Vector Databases, RAG & Knowledge Systems', tools: ['Pinecone', 'Qdrant', 'Weaviate', 'Chroma', 'Milvus', 'pgvector', 'Mem0', 'Zep', 'Neo4j', 'Graphiti', 'Unstructured', 'Docling', 'LlamaParse', 'Firecrawl', 'Crawl4AI', 'Jina Reader'] },
  { title: 'Workflow & Browser Automation', tools: ['n8n', 'Make', 'Zapier', 'Activepieces', 'Pipedream', 'Dify', 'Flowise', 'Playwright', 'Browserbase', 'Stagehand', 'Skyvern', 'Puppeteer', 'Selenium', 'UiPath', 'Automation Anywhere', 'Microsoft Power Automate'] },
  { title: 'Voice, Audio & Speech AI', tools: ['ElevenLabs', 'Deepgram', 'Whisper', 'LiveKit', 'Vapi', 'Cartesia'] },
  { title: 'Image & Video AI', tools: ['Flux', 'Midjourney', 'OpenAI Image', 'Stability AI', 'ComfyUI', 'Fal.ai', 'Runway', 'Kling', 'Sora', 'HeyGen', 'Luma Dream Machine'] },
  { title: 'Fine-Tuning & Model Operations', tools: ['Unsloth', 'Axolotl', 'Modal', 'RunPod', 'Weights & Biases', 'MLflow', 'Hugging Face Hub', 'Google Vertex AI', 'AWS Bedrock'] },
  { title: 'AI Observability, Evaluation & Guardrails', tools: ['LangSmith', 'Langfuse', 'Helicone', 'Arize Phoenix', 'Braintrust', 'Promptfoo', 'Ragas', 'DeepEval', 'Inspect AI', 'NeMo Guardrails', 'Guardrails AI', 'Lakera Guard', 'Llama Guard'] },
  { title: 'AI Coding & Development Tools', tools: ['Cursor', 'Windsurf', 'Zed', 'GitHub Copilot', 'Amazon Q Developer', 'Claude Code', 'OpenAI Codex CLI', 'Aider', 'Cline', 'Roo Code', 'OpenHands', 'Devin', 'v0', 'Bolt.new', 'Lovable', 'Replit Agent'] },
]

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
      <span className="pillar-visual__node pillar-visual__node--one">{pillar.number} / ENGINEERING</span>
      <span className="pillar-visual__node pillar-visual__node--two"><strong className="brand-word">ranfurly</strong> SYSTEMS</span>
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
      <PageMeta title="Software, AI, Cloud & Engineering Services | ranfurly" description="Explore ranfurly's software development, AI automation, cloud DevOps, secure engineering, and product support services." />
      <div className="container">
        <Breadcrumbs current="Services" />
        <header className="services-overview-heading" data-reveal>
          <h1>Engineering for every<br />stage of <em>your product.</em></h1>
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
  return (
    <main className={`services-page service-detail-page service-detail-page--${pillar.slug}`}>
      <PageMeta title={`${pillar.title} | ranfurly Systems`} description={pillar.intro} />
      <div className="container">
        <Breadcrumbs current={pillar.short} />
        <section className="service-detail-hero" data-reveal>
          <div>
            <p className="eyebrow"><span /> {pillar.number} / {pillar.short.toUpperCase()}</p>
            <h1>{pillar.headline}</h1>
            <p>{pillar.intro}</p>
            <a className="button" href="/contact">Talk to an Expert <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
          <PillarVisual pillar={pillar} Icon={Icon} />
        </section>
        <section className="service-detail-intro" data-reveal>
          <p className="eyebrow"><span /> {isAiPillar ? 'A PRACTICAL AI APPROACH' : 'A complete engineering capability'}</p>
          <h2>{isAiPillar ? <>Choose AI for the task,<br /><em>not the trend.</em></> : <>Built to work together.<br /><em>Ready to grow with you.</em></>}</h2>
          <p>{pillar.detail}</p>
        </section>
        <section className="service-content-grid" data-reveal>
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
        {!isAiPillar && (
          <section className="service-subservices" data-reveal>
            <div className="service-subservices__heading"><div><p className="eyebrow"><span /> CAPABILITIES IN THIS PILLAR</p><h2>One capability.<br /><em>Many ways to help.</em></h2></div><p>These are the services we bring together within {pillar.short.toLowerCase()}. We’ll shape the scope around your priorities.</p></div>
            <div className="service-subservice-grid">{pillar.services.map(([name], index) => <div className="service-subservice" key={name}><span>{String(index + 1).padStart(2, '0')}</span><strong>{name}</strong></div>)}</div>
          </section>
        )}
        <ServiceCTA />
      </div>
    </main>
  )
}

function AiAutomationPage({ pillar }) {
  const capabilities = [
    ['AI Assistants & Copilots', ['Chat grounded in approved business information', 'Summaries, answers, and task support inside your product', 'Tool access with permissions and human review']],
    ['AI Agents & Workflow Automation', ['Automate multi-step work across business systems', 'Coordinate tasks with APIs, n8n, and agent frameworks', 'Add review, exception handling, and escalation']],
    ['Knowledge Search & RAG', ['Search internal documents and data in natural language', 'Build retrieval pipelines with vector databases', 'Ground answers in relevant source information']],
    ['Intelligent Document Processing', ['Extract and classify information from forms and files', 'Route captured data into business systems', 'Flag uncertain results for human review']],
    ['AI Integrations & Model Setup', ['Connect OpenAI, Claude, Gemini, and other model APIs', 'Choose hosted models, local inference, or model routing', 'Integrate AI with products, APIs, and databases']],
    ['Voice & Multimodal AI', ['Build voice agents for support, intake, and scheduling', 'Add image, audio, and video understanding or generation', 'Connect media workflows to your application']],
    ['AI Prototypes & MVPs', ['Validate an AI product idea with a focused prototype', 'Build an MVP around a real customer workflow', 'Develop promising experiments into production software']],
    ['AI Quality, Monitoring & Guardrails', ['Evaluate answer quality and task success', 'Trace prompts, model behavior, and failures', 'Add safety checks, access controls, and usage monitoring']],
    ['AI Development Workflow Setup', ['Configure coding assistants and agent workflows', 'Set team guidance, repository context, and review practices', 'Support secure adoption across the software lifecycle']],
  ]
  return (
    <main className="services-page service-detail-page service-software-page service-ai-page">
      <PageMeta title={`${pillar.title} | ranfurly Systems`} description={pillar.intro} />
      <div className="container">
        <Breadcrumbs current={pillar.short} />
        <section className="ai-hero" data-reveal>
          <div className="ai-hero__copy"><p className="eyebrow"><span /> AI SOLUTIONS &amp; ENGINEERING</p><h1>Put AI to work on <em>real business problems.</em></h1>
            <p>We design and build AI-powered applications, intelligent agents and automated workflows that connect your systems, simplify complex processes and make information more useful.</p>
          </div>
          <div className="ai-flow" aria-label="AI workflow: application inputs connect to knowledge retrieval, model processing, tools, and useful outputs">
            <div className="ai-flow__label">FROM BUSINESS INPUT TO USEFUL OUTPUT</div>
            <div className="ai-flow__row"><span>Inputs</span><i>→</i><span>Knowledge</span><i>→</i><span>AI model</span></div>
            <div className="ai-flow__branch"><span>Business tools &amp; workflows</span><span>Human review</span></div>
            <div className="ai-flow__result">Useful, grounded results</div>
          </div>
        </section>
        <section className="software-outcomes" data-reveal>
          <div className="software-outcome-grid">{capabilities.map(([title, items]) => <article className="software-outcome" key={title}><h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
        </section>
        <section className="software-stack-visual" aria-label="AI and automation technologies" data-reveal>
          <div className="software-stack-visual__heading"><span className="software-stack-visual__dot" /> THE AI TOOLKIT</div>
          <h2 className="ai-toolkit-title">Technologies we work with.</h2>
          <p className="ai-toolkit-intro">We select models, frameworks and platforms around the application, data, infrastructure, cost and level of human oversight.</p>
          <div className="ai-toolkit-groups">{aiStack.map((group) => <div className="ai-toolkit-group" key={group.title}>
            <details><summary>{group.title}<span>{String(group.tools.length).padStart(2, '0')} tools</span></summary><ul>{group.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></details>
          </div>)}</div>
        </section>
        <section className="ai-approach"><div><p className="eyebrow"><span /> OUR APPROACH</p><h2>The right tools for the problem.<br /><em>The right level of automation.</em></h2></div><p>We choose technologies around your requirements, systems, data, constraints and expected outcomes. The focus is reliable integration, measurable usefulness and appropriate human oversight.</p></section>
        <ServiceCTA title="Have an AI project in mind?" />
      </div>
    </main>
  )
}

function SoftwareDevelopmentPage({ pillar }) {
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
      <PageMeta title={`${pillar.title} | ranfurly Systems`} description="Build web, mobile, SaaS, and API products around your users and business workflows." />
      <div className="container">
        <Breadcrumbs current={pillar.short} />
        <section className="software-intro" data-reveal>
          <h1>From first idea to <em>real product.</em></h1>
          <div className="software-intro__support">
            <p>We turn your goals into dependable software, from an initial release to a platform ready to scale.</p>
          </div>
        </section>
        <section className="software-outcomes" data-reveal>
          <div className="software-outcome-grid">{outcomes.map(([title, items]) => <article className="software-outcome" key={title}><h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
        </section>
        <section className="software-stack-visual" aria-label="Software engineering technologies" data-reveal>
            <div className="software-stack-visual__heading"><span className="software-stack-visual__dot" /> THE ENGINEERING TOOLKIT</div>
            <div className="software-toolkit-groups">{toolkitGroups.map((group) => <div className="software-toolkit-group" key={group.title}>
              <h3>{group.title}</h3><div className="software-stack-visual__grid">
                {group.technologies.map((name) => { const technology = softwareStack.find((item) => item.name === name); return <div className="software-tech" key={name}>
                  <img src={technology.logo.startsWith('http') ? technology.logo : `${technologyLogoBase}${technology.logo}`} alt="" loading="lazy" />
                  <span>{technology.name}</span>
                </div> })}
              </div>
            </div>)}</div>
            <p>Selected for the product, your team, and the job to be done.</p>
        </section>
      </div>
    </main>
  )
}

function NotFoundService() {
  return <main className="services-page"><div className="container service-not-found"><p className="eyebrow"><span /> PAGE NOT FOUND</p><h1>Let’s get you<br /><em>back on track.</em></h1><a className="button" href="/services">Explore our service pillars <ArrowRight size={17} aria-hidden="true" /></a></div></main>
}
