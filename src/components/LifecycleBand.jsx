import { CalendarDays, CloudUpload, CreditCard, Folder, Palette, Workflow, Wrench } from 'lucide-react'

const lifecycleStages = [
  { label: 'Plan', Icon: CalendarDays },
  { label: 'Design', Icon: Palette },
  { label: 'Build', Icon: Folder },
  { label: 'Integrate', Icon: Workflow },
  { label: 'Secure', Icon: CreditCard },
  { label: 'Deploy', Icon: CloudUpload },
  { label: 'Maintain', Icon: Wrench },
]

export default function LifecycleBand() {
  return (
    <div className="lifecycle-band" role="group" aria-label="RanFurly's seven-stage delivery lifecycle" data-reveal>
      <div className="container lifecycle-band__inner">
        <p className="lifecycle-band__eyebrow">The delivery lifecycle</p>
        <div className="lifecycle-band__flow">
          <div className="lifecycle-band__track" aria-hidden="true"><span /></div>
          <ol className="lifecycle-band__stages">
            {lifecycleStages.map(({ label, Icon }) => (
              <li key={label}>
                <span className="lifecycle-band__icon" aria-hidden="true"><Icon size={16} strokeWidth={1.8} /></span>
                <span className="lifecycle-band__label">{label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
