import { motion } from 'framer-motion'
import { projects } from '@content/projects'

export default function ProjectsSection() {
  return (
    <section className="py-16 px-6 bg-background" id="projects">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-10">Projects</h2>
        <div className="space-y-6">
          {projects.map((p, idx) => (
            <motion.div
              key={idx}
              className="rounded-2xl shadow-soft p-6 bg-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="max-w-[70%]">
                  <div className="font-semibold text-lg">{p.name}</div>
                  <div className="text-sm text-muted mt-1">{p.date}</div>
                  <p className="mt-3 text-muted">{p.description}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  {p.repo ? (
                    <a href={p.repo} target="_blank" rel="noreferrer" className="text-primary hover:underline">View Repo</a>
                  ) : (
                    <span className="text-sm text-muted"></span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
