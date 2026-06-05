import { motion } from 'framer-motion'

interface TokenFeature {
  icon: React.ReactNode
  title: string
  description: string
}

export function FeaturesGrid({ features }: { features: TokenFeature[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20"
    >
      {features.map((feature, i) => (
        <motion.div
          key={i}
          whileHover={{ y: -10, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="glass-card p-8 flex items-start space-x-4 group"
        >
          <div className="h-14 w-14 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 flex items-center justify-center flex-shrink-0">
            {feature.icon}
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-2 group-hover:text-purple-300 transition-colors">
              {feature.title}
            </h3>
            <p className="text-slate-400 leading-relaxed">{feature.description}</p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}