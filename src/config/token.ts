interface TokenConfig {
  name: string
  symbol: string
  address: string
  description: string
  socials: {
    twitter?: string
    telegram?: string
    discord?: string
  }
  stats: {
    holders?: string
    marketCap?: string
    liquidity?: string
  }
}

export const tokenConfig: TokenConfig = {
  name: '$MEMECOIN',
  symbol: 'MEME',
  address: 'YourTokenAddressHere',
  description: 'The next big meme coin on Solana. Join the revolution!',
  socials: {
    twitter: 'https://twitter.com',
    telegram: 'https://t.me',
    discord: 'https://discord.gg'
  },
  stats: {
    holders: '100K+',
    marketCap: '$5M+',
    liquidity: '$1M+'
  }
}