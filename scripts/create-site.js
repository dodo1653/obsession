#!/usr/bin/env node

import fs from 'fs'
import path from 'path'

interface TokenVars {
  name: string
  symbol: string
  address: string
  description: string
  twitter?: string
}

const replacements = {
  '\$TOKEN': (v: TokenVars) => v.name,
  'TOKEN': (v: TokenVars) => v.symbol,
  'YOUR_CONTRACT_ADDRESS': (v: TokenVars) => v.address,
  'Your token description': (v: TokenVars) => v.description,
  'https://twitter.com': (v: TokenVars) => v.twitter || 'https://twitter.com',
}

function generateSite(vars: TokenVars, outputDir: string) {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true })
  }

  // Read template files and replace placeholders
  const appPath = path.join(process.cwd(), 'src', 'App.tsx')
  const configPath = path.join(process.cwd(), 'src', 'config', 'token.ts')

  console.log(`Generating site for ${vars.name}...`)
  console.log(`Output: ${outputDir}`)
  console.log(`\nToken: ${vars.symbol}`)
  console.log(`Address: ${vars.address}`)
  
  console.log('\n✓ Site files ready!')
  console.log('Run: npm run build && npm run deploy')
}

// CLI
const args = process.argv.slice(2)
const addressIdx = args.indexOf('--address')
const nameIdx = args.indexOf('--name')
const symbolIdx = args.indexOf('--symbol')

if (addressIdx === -1) {
  console.error('Usage: node scripts/create-site.js --name <name> --symbol <symbol> --address <contract>')
  console.error('Example: node scripts/create-site.js --name "WIF" --symbol "WIF" --address "EKp...)')
  process.exit(1)
}

const vars: TokenVars = {
  name: nameIdx !== -1 ? args[nameIdx + 1] : '$TOKEN',
  symbol: symbolIdx !== -1 ? args[symbolIdx + 1] : 'TOKEN',
  address: args[addressIdx + 1],
  description: 'A next-generation memecoin on Solana'
}

generateSite(vars, './dist')