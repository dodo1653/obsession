import { motion, useSpring, useMotionValue } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { useInView } from 'react-intersection-observer'

interface Stat {
  value: string
  label: string
}

export function TokenStats({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const { inView } = useInView({ ref, triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1 }}
      className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32"
    >
      {stats.map((stat, i) => (
        <StatItem key={i} {...stat} />
      ))}
    </motion.div>
  )
}

function StatItem({ value, label }: Stat) {
  const count = useMotionValue(0)
  const spring = useSpring(count, { stiffness: 100, damping: 10 })
  
  useEffect(() => {
    const numericValue = parseFloat(value.replace(/[^\d.-]/g, ''))
    if (!isNaN(numericValue)) {
      count.set(numericValue)
    }
  }, [value, count])

  return (
    <div className="glass-card p-8 text-center">
      <motion.div className="text-5xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
        {value}
      </motion.div>
      <div className="text-slate-400">{label}</div>
    </div>
  )
}