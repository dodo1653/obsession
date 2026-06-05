import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface Stat {
  value: string
  label: string
}

export function AnimatedStat({ value, label }: Stat) {
  const { ref, inView } = useInView({ triggerOnce: true })
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ type: "spring", stiffness: 100 }}
      className="text-center glass-card p-8"
    >
      <div className="text-5xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
        {value}
      </div>
      <div className="text-slate-400 font-medium">{label}</div>
    </motion.div>
  )
}