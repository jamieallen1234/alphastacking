import type { EtfChartPayload } from '@/lib/getCachedEtfChart'
import { isCadListedSymbol } from '@/lib/cadUsdConversion'

/** Canadian listings keep their exchange suffix and use dots for unit classes. */
export function etfListingTicker(symbol: string, displayTicker: string): string {
  return isCadListedSymbol(symbol) ? symbol.replaceAll('-', '.') : displayTicker.split('/')[0]!.trim()
}

/** Formatted beta from cached chart payload (1y, listing benchmark). */
export function chartBetaDisplay(chart: EtfChartPayload): string {
  return chart.beta1y != null ? formatEtfMetric(chart.beta1y) : '—'
}

export function etfDisplayName(title: string): string {
  const m = title.match(/^[A-Z0-9.+-]+\s[\u2014-]\s(.+)$/)
  return m?.[1] ?? title
}

export function formatEtfMetric(value: number, digits = 2): string {
  return value.toFixed(digits).replace(/^-0\.0+$/, (zero) => zero.slice(1))
}
