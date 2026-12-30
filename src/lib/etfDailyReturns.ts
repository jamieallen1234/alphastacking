import { seriesToNyDayPriceMap } from '@/lib/portfolioMath'
import type { PriceSeries } from '@/lib/yahooFinance'

/** Match both ends of each return interval so a missing close cannot shift a comparison. */
export function dailyReturns(series: PriceSeries): Map<string, number> {
  const returns = new Map<string, number>()
  let previous: { day: string; price: number } | undefined
  for (const [day, price] of seriesToNyDayPriceMap(series)) {
    if (previous) returns.set(`${previous.day}/${day}`, price / previous.price - 1)
    previous = { day, price }
  }
  return returns
}

export function dailyReturnStats(
  primary: Map<string, number>,
  peer: Map<string, number>,
  minimum = 20
) {
  const pairs: [number, number][] = []
  for (const [interval, x] of primary) {
    const y = peer.get(interval)
    if (y != null && Number.isFinite(x) && Number.isFinite(y)) pairs.push([x, y])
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
