/**
 * Lists registry ETFs with no one-year beta on their ETF page.
 *
 * Usage: npx tsx scripts/list-etfs-missing-beta.ts
 */
import { CA_ETF_DYNAMIC_REGISTRY, US_ETF_DYNAMIC_REGISTRY } from '../src/lib/etfDynamicRegistry'
import { getListingBeta } from '../src/lib/getListingBeta'

type Universe = 'us' | 'ca'

async function missingForUniverse(universe: Universe) {
  const registry = universe === 'us' ? US_ETF_DYNAMIC_REGISTRY : CA_ETF_DYNAMIC_REGISTRY
  const out: { universe: Universe; slug: string; yahoo: string; ticker: string; reason: string }[] = []

  for (const [slug, def] of Object.entries(registry)) {
    const beta = await getListingBeta(def.yahooSymbol)
    if (beta != null) continue
    out.push({
      universe,
      slug,
      yahoo: def.yahooSymbol,
      ticker: def.displayTicker,
      reason: 'Missing price history or insufficient matched returns against SPY',
    })
  }
  return out.sort((a, b) => a.ticker.localeCompare(b.ticker))
}

async function main() {
  const us = await missingForUniverse('us')
  const ca = await missingForUniverse('ca')
  const all = [...us, ...ca]

  console.log('=== US registry (missing beta) ===')
  if (us.length === 0) console.log('(none)')
  else for (const r of us) console.log(`${r.ticker.padEnd(8)} ${r.yahoo.padEnd(12)} slug=${r.slug} — ${r.reason}`)

  console.log('\n=== CA registry (missing beta) ===')
  if (ca.length === 0) console.log('(none)')
  else for (const r of ca) console.log(`${r.ticker.padEnd(8)} ${r.yahoo.padEnd(12)} slug=${r.slug} — ${r.reason}`)

  console.log(`\nTotal: ${all.length} (US ${us.length}, CA ${ca.length})`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
