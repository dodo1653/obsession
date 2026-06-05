#!/usr/bin/env node

import { execSync } from 'child_process'
import fs from 'fs'
import path from 'path'

const args = process.argv.slice(2)

if (args.length === 0 || !args[0]) {
  console.error('Usage: npm run new -- <output-dir> --name <name> --symbol <symbol> --address <address>')
  process.exit(1)
}

const outputDir = args[0].replace('--name', '').replace('--symbol', '').replace('--address', '').trim().split('--')[0]?.trim() || './token-site'
const nameArg = args.indexOf('--name')
const symbolArg = args.indexOf('--symbol')
const addressArg = args.indexOf('--address')

const name = nameArg !== -1 ? args[nameArg + 1] : '$TOKEN'
const symbol = symbolArg !== -1 ? args[symbolArg + 1] : 'TOKEN'
const address = addressArg !== -1 ? args[addressArg + 1] : 'TOKEN_ADDRESS'

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true })
}

console.log(`Creating ${name} (${symbol}) site at ${outputDir}...`)
console.log(`Token address: ${address}`)

// Create basic index.html
fs.writeFileSync(path.join(outputDir, 'index.html'), `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${name} - Official Website</title>
    <script type="module" crossorigin src="/assets/index.js"></script>
    <link rel="stylesheet" crossorigin href="/assets/index.css">
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`)

console.log('Site boilerplate created!')
console.log(`Next steps:
1. cp -r src/* ${outputDir}/src/
2. cp package.json ${outputDir}/
3. npm run build --prefix ${outputDir}
4. npm run deploy --prefix ${outputDir}`)