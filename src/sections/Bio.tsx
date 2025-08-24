import Section from '@components/Section'
import { bio } from '@content/bio'
import { site } from '@content/site'

export default function BioSection() {
  return (
    <Section title="Bio" subtitle={bio.headline} id="bio">
      <div className="card p-6">
        <div className="flex flex-col gap-4">
          <div>
            <h3 className="text-xl font-semibold">{site.name}</h3>
            <p className="text-muted mt-1">{site.role} • {site.location}</p>
          </div>
          <p className="mt-2 leading-relaxed">{bio.about}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {bio.interests.map(i => <span key={i} className="badge">{i}</span>)}
          </div>
        </div>
      </div>
    </Section>
  )
}
