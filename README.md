# Solana Memecoin Website Builder

Premier landing page generator for Pump.fun tokens - high-converting, visually stunning websites.

## Quick Start

```bash
# Development
npm run dev

# Build for production
npm run build

# Deploy to GitHub Pages
npm run deploy
```

## Token Integration

Edit `src/config/token.ts` to update your token:

```typescript
export const tokenConfig = {
  name: '$TOKEN',
  symbol: 'TOKEN', 
  address: 'YOUR_CONTRACT_ADDRESS',
  description: 'Your token description',
  socials: {
    twitter: 'https://twitter.com',
    telegram: 'https://t.me'
  }
}
```

## Features

- **3D Animated Background** - react-three-fiber icosahedron with auto-rotation
- **Smooth Animations** - Framer Motion + GSAP + spring physics
- **Glass Morphism UI** - Modern translucent cards with backdrop blur
- **Pump.fun Integration** - Direct links to coin pages
- **Real-time Stats** - On-chain data display
- **Copy Contract** - One-click address copying
- **Responsive Design** - Mobile-first Tailwind CSS

## Components

- `TokenHero` - Main hero section (in App.tsx)
- `AnimatedStat` - Animated statistics cards
- `FeatureCard` - Feature highlights with hover effects
- `TokenPrice` - Live price display
- `TokenChart` - Pump.fun trading stats
- `AnimatedBackground` - 3D canvas background

## Deployment

1. Push to GitHub
2. Enable GitHub Pages in repo settings
3. Run `npm run deploy`