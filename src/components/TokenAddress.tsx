import { motion } from 'framer-motion'
import { Copy, Check } from 'lucide-react'
import { useState } from 'react'

interface TokenAddressProps {
  address: string
}

export function TokenAddress({ address }: TokenAddressProps) {
  const [copied, setCopied] = useState(false)

  const copyAddress = () => {
    navigator.clipboard.writeText(address)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="glass-card px-4 py-2 flex items-center space-x-2 font-mono text-sm">
      <span>{address.slice(0, 8)}...{address.slice(-8)}</span>
      <button onClick={copyAddress} className="p-1 hover:text-purple-400 transition-colors">
        {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
      </button>
    </div>
  )
}