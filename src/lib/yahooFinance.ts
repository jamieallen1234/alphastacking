export type YahooRange =
  | '1d'
  | '5d'
  | '1mo'
  | '3mo'
  | '6mo'
  | '1y'
  | '2y'
  | '3y'
  | '5y'
  | 'ytd'
  | 'max'

export interface PriceSeries {
  symbol: string
  timestamps: number[]
  /**
   * Prefer Yahoo **adjusted** close: industry-standard **total return** proxy on each day
   * (splits + cash distributions reflected backward through the series). Falls back to unadjusted
   * `close` only when adj. is missing (rare for liquid listings).
   */
  prices: number[]
  /** Reported share volume aligned with prices, when supplied by Yahoo. */
  volumes?: (number | null)[]
}

const YAHOO_UA =
  'Mozilla/5.0 (compatible; Alphastacking/1.0; +https://github.com/) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'

/** Yahoo `range=` often omits `3y`; use explicit daily bounds (calendar years, NY-style horizon). */
const THREE_CALENDAR_YEAR_SEC = Math.floor(3 * 365.25 * 86400)

/**
 * Retry a Yahoo fetch a few times with backoff. Yahoo's public chart endpoint intermittently
 * returns empty/errored responses under load (e.g. from datacenter IPs during a Vercel build),
 * so a single failed attempt should not be treated as "symbol has no data."
 */
async function withYahooRetry<T>(fn: () => Promise<T>, attempts = 3): Promise<T> {
  let lastErr: unknown
  for (let i = 0; i < attempts; i++) {
    if (i > 0) await new Promise<void>((resolve) => setTimeout(resolve, 500 * i))
    try {
      return await fn()
    } catch (e) {
      lastErr = e
    }
  }
  throw lastErr
}

/** Drop bars before `minSec` (unix seconds, inclusive). */
export function clipSeriesFromTime(s: PriceSeries, minSec: number): PriceSeries {
  const timestamps: number[] = []
  const prices: number[] = []
  for (let i = 0; i < s.timestamps.length; i++) {
    if (s.timestamps[i]! >= minSec) {
      timestamps.push(s.timestamps[i]!)
      prices.push(s.prices[i]!)
    }
  }
  return { ...s, timestamps, prices }
}

export async function fetchFirstTradeDateSec(symbol: string): Promise<number> {
  return withYahooRetry(async () => {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
      symbol.trim()
    )}?interval=1d&range=5d`

    const res = await fetch(url, {
      headers: { 'User-Agent': YAHOO_UA, Accept: 'application/json' },
      next: { revalidate: 86400 },
    })

    if (!res.ok) {
      throw new Error(`Yahoo Finance HTTP ${res.status} for ${symbol}`)
    }

    const data: unknown = await res.json()
    const chart = data as {
      chart?: {
        error?: { description?: string }
        result?: Array<{ meta?: { firstTradeDate?: number } }>
      }
    }

    const err = chart.chart?.error?.description
    if (err) throw new Error(err)

    const ft = chart.chart?.result?.[0]?.meta?.firstTradeDate
    if (ft == null || !Number.isFinite(ft)) {
      throw new Error(`No first trade date for ${symbol}`)
    }
    return ft
  })
}

/**
 * Daily bars. For `range=max`, pass `maxWindow` so Yahoo returns full `interval=1d` history from
 * basket overlap through now (`range=max` alone is often sparse or truncated vs period bounds).
 */
export async function fetchDailySeries(
  symbol: string,
  range: YahooRange,
  maxWindow?: { fromSec: number; toSec: number }
): Promise<PriceSeries> {
  return withYahooRetry(async () => {
    const sym = symbol.trim()
    const nowSec = Math.floor(Date.now() / 1000)
    const maxPeriod =
      range === 'max' && maxWindow != null && maxWindow.toSec > maxWindow.fromSec
    const threeYearPeriod = range === '3y'
    const url =
      maxPeriod
        ? `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
            sym
          )}?interval=1d&period1=${Math.floor(maxWindow.fromSec)}&period2=${Math.floor(maxWindow.toSec)}`
        : threeYearPeriod
          ? `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
              sym
            )}?interval=1d&period1=${nowSec - THREE_CALENDAR_YEAR_SEC}&period2=${nowSec}`
          : `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
              sym
            )}?interval=1d&range=${range}`

    const res = await fetch(url, {
      headers: { 'User-Agent': YAHOO_UA, Accept: 'application/json' },
      next: { revalidate: 3600 },
    })

    if (!res.ok) {
      throw new Error(`Yahoo Finance HTTP ${res.status} for ${symbol}`)
    }

    const data: unknown = await res.json()
    const chart = data as {
      chart?: {
        error?: { description?: string }
        result?: Array<{
          timestamp: number[]
          indicators?: {
            adjclose?: Array<{ adjclose?: Array<number | null> }>
            quote?: Array<{ close?: Array<number | null>; volume?: Array<number | null> }>
          }
        }>
      }
    }

    const err = chart.chart?.error?.description
    if (err) throw new Error(err)

    const result = chart.chart?.result?.[0]
    if (!result?.timestamp?.length) {
      throw new Error(`No price data for ${symbol}`)
    }

    const ts = result.timestamp
    const adj = result.indicators?.adjclose?.[0]?.adjclose
    const close = result.indicators?.quote?.[0]?.close
    const volume = result.indicators?.quote?.[0]?.volume
    const volumes: (number | null)[] = []

    const prices: number[] = []
    const timestamps: number[] = []

    for (let i = 0; i < ts.length; i++) {
      const p =
        adj?.[i] != null && !Number.isNaN(adj[i]!)
          ? adj[i]!
          : close?.[i] != null && !Number.isNaN(close[i]!)
            ? close[i]!
            : null
      if (p != null && p > 0) {
        timestamps.push(ts[i]!)
        prices.push(p)
        if (volume) volumes.push(volume[i] ?? null)
      }
    }

    if (!timestamps.length) {
      throw new Error(`No usable closes for ${symbol}`)
    }

    return { symbol, timestamps, prices, ...(volume ? { volumes } : {}) }
  })
}

/**
 * Pause between Yahoo chart requests to reduce 429 / throttling when many symbols load in one SSR job.
 * Override with `ALPHASTACKING_YAHOO_GAP_MS` (milliseconds, ≥ 0).
 */
export function getYahooRequestGapMs(): number {
  const raw = process.env.ALPHASTACKING_YAHOO_GAP_MS
  if (raw == null || raw === '') return 400
  const n = Number(raw)
  return Number.isFinite(n) && n >= 0 ? n : 400
}

export async function yahooRequestGap(): Promise<void> {
  const ms = getYahooRequestGapMs()
  if (ms <= 0) return
  await new Promise<void>((resolve) => {
    setTimeout(resolve, ms)
  })
}

/** Run async tasks strictly one after another, waiting `yahooRequestGap()` between each (not before the first). */
export async function runWithYahooGaps<T>(tasks: Array<() => Promise<T>>): Promise<T[]> {
  const out: T[] = []
  for (let i = 0; i < tasks.length; i++) {
    if (i > 0) await yahooRequestGap()
    out.push(await tasks[i]!())
  }
  return out
}

/**
 * Run tasks in parallel batches of `batchSize`, with `yahooRequestGap()` between batches.
 * Reduces total gap overhead from N×400 ms to ceil(N/batchSize)×400 ms while preserving
 * rate-limit headroom between bursts.
 */
export async function runWithBatchedParallel<T>(
  tasks: Array<() => Promise<T>>,
  batchSize = 3
): Promise<T[]> {
  const out: T[] = []
  for (let i = 0; i < tasks.length; i += batchSize) {
    if (i > 0) await yahooRequestGap()
    const batch = tasks.slice(i, i + batchSize)
    const results = await Promise.all(batch.map((fn) => fn()))
    out.push(...results)
  }
  return out
}
