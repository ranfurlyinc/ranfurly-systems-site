import { ArrowRight } from 'lucide-react'

export function InquiryPreview({ service }) {
  const href = service ? `/contact?service=${encodeURIComponent(service)}` : '/contact'
  return (
    <aside className="inquiry-preview" aria-label="What to expect from an inquiry">
      <div>
        <strong>Discuss your project</strong>
        <p>Share your project type, goals and current stage. Our response SLA is one business day. You can request an NDA before sharing confidential details.</p>
      </div>
      <a href={href}>Start an inquiry <ArrowRight size={16} aria-hidden="true" /></a>
    </aside>
  )
}
