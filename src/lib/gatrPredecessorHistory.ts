import { clipSeriesFromTime, fetchDailySeries, type YahooRange } from '@/lib/yahooFinance'

export const GATR_PREDECESSOR_SYMBOL = 'GATRX'
export const GATR_PREDECESSOR_START_SEC = Date.UTC(1992, 7, 24, 4) / 1000
export const GATR_LISTING_SEC = Date.UTC(2026, 11, 14) / 1000

/** Use the predecessor's reported adjusted prices only through the last mutual-fund session. */
export async function fetchGatrPredecessorHistory(range: YahooRange) {
  const history = await fetchDailySeries(GATR_PREDECESSOR_SYMBOL, range, {
    fromSec: GATR_PREDECESSOR_START_SEC,
    toSec: GATR_LISTING_SEC,
  })
  const inFundLifetime = clipSeriesFromTime(history, GATR_PREDECESSOR_START_SEC)
  const firstEtfSession = inFundLifetime.timestamps.findIndex((ts) => ts >= GATR_LISTING_SEC)
  if (firstEtfSession === -1) return inFundLifetime
  return {
    ...inFundLifetime,
    timestamps: inFundLifetime.timestamps.slice(0, firstEtfSession),
    prices: inFundLifetime.prices.slice(0, firstEtfSession),
  }
}
