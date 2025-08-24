import Section from '@components/Section'
import { experience } from '@content/experience'

export default function ExperienceSection() {
  return (
    <Section title="Work Experience" id="experience">
      {experience.map((ex) => (
        <div key={ex.company} className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold">{ex.role}</div>
              <div className="text-sm text-muted">{ex.company}</div>
            </div>
            <div className="text-sm text-muted">{ex.period}</div>
          </div>
          <ul className="list-disc pl-5 mt-3 space-y-1 text-sm">
            {ex.bullets.map(b => <li key={b}>{b}</li>)}
          </ul>
        </div>
      ))}
    </Section>
  )
}
