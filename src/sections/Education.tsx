import Section from '@components/Section'
import { education } from '@content/education'

export default function EducationSection() {
  return (
    <Section title="Education" id="education">
      {education.map((e) => (
        <div key={e.school} className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold">{e.school}</div>
              <div className="text-sm text-muted">{e.degree}</div>
            </div>
            <div className="text-sm text-muted">{e.period}</div>
          </div>
          {e.details?.length ? (
            <ul className="list-disc pl-5 mt-3 space-y-1 text-sm">
              {e.details.map(d => <li key={d}>{d}</li>)}
            </ul>
          ) : null}
        </div>
      ))}
    </Section>
  )
}
