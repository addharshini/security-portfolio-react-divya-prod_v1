import { motion } from 'framer-motion'
import { PropsWithChildren } from 'react'

export default function Section(props: PropsWithChildren<{ title: string; subtitle?: string; id?: string }>) {
  return (
    <section id={props.id} className="mx-auto max-w-5xl px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mt-6"
      >
        <div className="flex items-end justify-between">
          <div>
            <h2 className="section-title">{props.title}</h2>
            {props.subtitle && <p className="section-subtitle mt-1">{props.subtitle}</p>}
          </div>
        </div>
        <div className="mt-6 grid gap-4">{props.children}</div>
      </motion.div>
    </section>
  )
}
