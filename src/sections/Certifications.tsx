import Section from '@components/Section'
import { certifications } from '@content/certifications'

export default function CertificationsSection() {
  return (
    <Section title="Certifications" id="certifications" subtitle="Formal recognition of skills">
      <div className="grid md:grid-cols-2 gap-4">
        {certifications.map((c) => (
          <div key={c.name} className="card p-5 flex items-center justify-between">
            <div>
              <div className="font-semibold">{c.name}</div>
              <div className="text-sm text-muted">{c.issuer}</div>
            </div>
            <div className="text-sm text-muted">{c.year}</div>
          </div>
        ))}
      </div>
    </Section>
  )
}
