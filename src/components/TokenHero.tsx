import { motion } from 'framer-motion'
import { useState } from 'react'

interface TokenHeroProps {
  name: string
  symbol: string
  description: string
  address: string
}

export function TokenHero({ name, symbol, description, address }: TokenHeroProps) {
  const [copied, setCopied] = useState(false)

  return (
    <div className="text-center mb-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-7xl md:text-8xl font-extrabold mb-6 tracking-tight"
      >
        <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
          {name}
        </span>
      </motion.div>
      <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
        {description}
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <motion.button 
          whileHover={{ scale: 1.05, boxShadow: "0 25px 50px -12px rgba(168, 85, 247, 0.4)" }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 font-bold text-lg transition-all duration-300"
        >
          Buy ${symbol}
        </motion.button>
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          className="glass-card px-8 py-4 font-semibold"
        >
          Chart
        </motion.button>
        
        <div className="glass-card px-4 py-2 font-mono text-sm">
          {address.slice(0, 8)}...{address.slice(-8)}
        </div>
      </div>
    </div>
  )
}