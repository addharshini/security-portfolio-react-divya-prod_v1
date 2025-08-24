import { motion, useMotionValue, useTransform } from 'framer-motion'
import { useEffect } from 'react'

export default function Background() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-300, 300], [15, -15])
  const rotateY = useTransform(x, [-300, 300], [-15, 15])

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const { innerWidth, innerHeight } = window
      x.set(event.clientX - innerWidth / 2)
      y.set(event.clientY - innerHeight / 2)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [x, y])

  return (
    <motion.div
      style={{ rotateX, rotateY }}
      className="fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute w-[120%] h-[120%] bg-gradient-to-br from-primary/10 via-transparent to-primary/5 blur-3xl" />
    </motion.div>
  )
}
