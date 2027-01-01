import { nyTradingDayKey } from '@/lib/portfolioMath'
import type { PriceSeries } from '@/lib/yahooFinance'

/** A carried quote on a session with no trades is not a new observation. */
export function comparisonCloses(series: PriceSeries): Map<string, number> {
  const closes = new Map<string, number>()
  const hasVolume = series.volumes?.some(volume => volume != null && volume > 0)
  for (const [i, price] of series.prices.entries()) {
    if (hasVolume && series.volumes?.[i] === 0) continue
    if (Number.isFinite(price) && price > 0) closes.set(nyTradingDayKey(series.timestamps[i]!), price)
  }
  return closes
}

/** Use the same start and end dates for both returns, including gaps between trades. */
export function matchedReturnStats(
  primary: Map<string, number>,
  peer: Map<string, number>,
  minimum = 20
) {
  const pairs: [number, number][] = []
  let previous: [number, number] | undefined
  for (const [day, price] of primary) {
    const other = peer.get(day)
    if (other == null) continue
    if (previous) pairs.push([price / previous[0] - 1, other / previous[1] - 1])
    previous = [price, other]
  }
  if (pairs.length < minimum) return null
  const [firstX, firstY] = pairs[0]!
  if (pairs.every(([, y]) => y === firstY)) return null
  if (pairs.every(([x]) => x === firstX)) return { beta: 0, correlation: null }

  const meanX = pairs.reduce((sum, [x]) => sum + x, 0) / pairs.length
  const meanY = pairs.reduce((sum, [, y]) => sum + y, 0) / pairs.length
  let covariance = 0
  let varianceX = 0
  let varianceY = 0
  for (const [x, y] of pairs) {
    covariance += (x - meanX) * (y - meanY)
    varianceX += (x - meanX) ** 2
    varianceY += (y - meanY) ** 2
  }
  const correlation = covariance / Math.sqrt(varianceX * varianceY)
  return {
    beta: covariance / varianceY,
    correlation: Number.isFinite(correlation) ? Math.max(-1, Math.min(1, correlation)) : null,
  }
}
