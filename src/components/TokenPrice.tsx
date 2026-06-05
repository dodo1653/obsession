import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { useState } from 'react'

interface TokenPriceProps {
  address: string
  symbol: string
}

export function TokenPrice({ address, symbol }: TokenPriceProps) {
  const [price, setPrice] = useState('0.000123') // Mock price

  return (
    <div className="glass-card px-6 py-3 inline-flex items-center space-x-3">
      <span className="text-sm text-slate-400">Price:</span>
      <span className="text-xl font-bold">${price}</span>
      <span className="text-xs text-green-400">+123%</span>
    </div>
  )
}