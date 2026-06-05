import { motion } from 'framer-motion'
import { TrendingUp, Users, DollarSign, BarChart3 } from 'lucide-react'
import { useState, useEffect } from 'react'

interface PumpFunTokenData {
  mint: string
  name: string
  symbol: string
  description: string
  image_uri?: string
  market_cap: number
  usd_market_cap: number
  bonding_curve_progress: number
  usd_reserve: number
  completed: boolean
}

interface TokenChartProps {
  address: string
}

export function TokenChart({ address }: TokenChartProps) {
  const [data, setData] = useState<PumpFunTokenData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // In production, fetch from Pump.fun API:
    // https://frontend-api.pump.fun/coins/{mint}
    const mockData: PumpFunTokenData = {
      mint: address,
      name: 'Token',
      symbol: 'TOKEN',
      description: 'A memecoin',
      market_cap: 1000000,
      usd_market_cap: 1000000,
      bonding_curve_progress: 50,
      usd_reserve: 500000,
      completed: false
    }
    setData(mockData)
    setLoading(false)
  }, [address])

  if (loading) return <div className="glass-card p-8"><div className="animate-pulse">Loading...</div></div>

  return (
    <div className="glass-card p-8 mb-12">
      <h3 className="text-xl font-bold mb-4 flex items-center">
        <BarChart3 className="h-5 w-5 mr-2 text-purple-400" />
        Live Stats
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <StatItem value={`$${data?.usd_market_cap?.toLocaleString() || '0'}`} label="Market Cap" />
        <StatItem value={`${data?.bonding_curve_progress || 0}%`} label="Bonded" />
        <StatItem value={`${data?.usd_reserve?.toLocaleString() || '0'}`} label="Reserve" />
        <StatItem value={data?.completed ? "Complete" : "Live"} label="Status" />
      </div>
    </div>
  )
}

function StatItem({ value, label }: { value: string, label: string }) {
  return (
    <div className="text-center">
      <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
        {value}
      </div>
      <div className="text-xs text-slate-400 mt-1">{label}</div>
    </div>
  )
}