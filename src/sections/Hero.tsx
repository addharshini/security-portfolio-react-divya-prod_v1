import { motion, useScroll, useTransform } from 'framer-motion'
import { site } from '@content/site'
import { useRef } from 'react'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [0, -50])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.98])

  return (
    <section ref={ref} className="h-[60vh] flex items-center justify-center bg-gradient-to-b from-background to-card relative overflow-hidden">
      <motion.div
        style={{ y, scale }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center flex flex-col items-center gap-6 relative z-10 max-w-3xl px-4"
      >
        <div className="relative w-44 h-44 flex items-center justify-center mx-auto">
          <motion.img
            src="/security-hero.gif"
            alt="Security animation"
            className="absolute inset-0 w-full h-full object-cover rounded-full opacity-60 blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1.2 }}
          />
          <img
            src="/profile.jpg"
            alt={site.name}
            className="w-36 h-36 rounded-full border shadow-soft object-cover relative z-10"
          />
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl font-semibold">{site.name}</h1>
          <p className="text-lg md:text-xl text-muted mt-2">{site.role}</p>
          <p className="text-md md:text-lg mt-2 italic text-primary">Securing the cloud, empowering innovation.</p>
          <p className="mt-4 max-w-2xl text-muted text-sm md:text-base">{site.summary}</p>
        </div>
      </motion.div>
    </section>
  )
}
