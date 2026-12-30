import type { EtfChartPayload } from '@/lib/getCachedEtfChart'

/** Formatted beta from cached chart payload (1y, listing benchmark). */
export function chartBetaDisplay(chart: EtfChartPayload): string {
  return chart.beta1y != null ? chart.beta1y.toFixed(2) : '—'
}

export function etfDisplayName(title: string): string {
  const m = title.match(/^[A-Z0-9.+-]+\s[\u2014-]\s(.+)$/)
  return m?.[1] ?? title
}

export function formatEtfMetric(value: number): string {
  return value.toFixed(2).replace('-0.00', '0.00')
}
