import type { PresetHolding } from '@/lib/presets'

/**
 * Portfolio scorecard exposure (model portfolios + builder). “Gross longs” / “Gross shorts” are
 * **listed equity** notionals only. “Gross alpha & alts” is everything else in the model — including
 * stacked non-equity sleeves. Example: ~100% bitcoin + ~100% gold and **no** equity sleeve →
 * **0%** gross long equity, **200%** gross alpha & alts (both macro legs roll into that line).
 */
export type ExposureSummary = {
  grossLongEquityPct: number
  grossShortEquityPct: number
  grossAlphaExposurePct: number
}

type ExposureModel = {
  longEquityPct: number
  shortEquityPct: number
  /** Non-equity / diversifying notional in the scorecard sense (incl. full dual-macro stacks). */
  alphaPct: number
}

const EXPOSURE_BY_TICKER: Record<string, ExposureModel> = {
  // Levered equity sleeves
  SSO: { longEquityPct: 200, shortEquityPct: 0, alphaPct: 0 },
  UPRO: { longEquityPct: 300, shortEquityPct: 0, alphaPct: 0 },
  QLD: { longEquityPct: 200, shortEquityPct: 0, alphaPct: 0 },
  TQQQ: { longEquityPct: 300, shortEquityPct: 0, alphaPct: 0 },
  WX: { longEquityPct: 200, shortEquityPct: 0, alphaPct: 0 },
  'SPXU.TO': { longEquityPct: 200, shortEquityPct: 0, alphaPct: 0 },
  'QQU.TO': { longEquityPct: 200, shortEquityPct: 0, alphaPct: 0 },
  'USSL.TO': { longEquityPct: 125, shortEquityPct: 0, alphaPct: 0 },
  'QQQL.TO': { longEquityPct: 125, shortEquityPct: 0, alphaPct: 0 },
  'HEQL.TO': { longEquityPct: 125, shortEquityPct: 0, alphaPct: 0 },

  // Long-only equity sleeves
  VIRT: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  SPY: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  XLE: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  'ZXLE.TO': { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  DFIV: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  ENFR: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  QQQ: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  SPMO: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  VFLO: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  RNIN: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  SMRI: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  COPY: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  AVUV: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  AVDV: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  COWZ: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  PTF: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  'ZLB.TO': { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  'FCMO.NE': { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  'FCCM.NE': { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  'FINN.NE': { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  'TEC.TO': { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },
  'EIT-UN.TO': { longEquityPct: 100, shortEquityPct: 0, alphaPct: 0 },

  // Stacked / capital-efficient
  NTSD: { longEquityPct: 150, shortEquityPct: 0, alphaPct: 0 },
  NTSX: { longEquityPct: 90, shortEquityPct: 0, alphaPct: 60 },
  NTSI: { longEquityPct: 90, shortEquityPct: 0, alphaPct: 60 },
  NTSE: { longEquityPct: 90, shortEquityPct: 0, alphaPct: 60 },
  GDE: { longEquityPct: 80, shortEquityPct: 0, alphaPct: 80 },
  GDMN: { longEquityPct: 90, shortEquityPct: 0, alphaPct: 90 },
  GDT: { longEquityPct: 0, shortEquityPct: 0, alphaPct: 180 },
  MATE: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 100 },
  RSST: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 100 },
  RSSY: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 100 },
  RSSB: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 100 },
  HOLD: { longEquityPct: 75, shortEquityPct: 0, alphaPct: 75 },
  RSSX: { longEquityPct: 100, shortEquityPct: 0, alphaPct: 100 },
  // Dual non-equity stacks (no listed equity sleeve): 0% equity, 100% + 100% → 200% gross alpha & alts.
  BTGD: { longEquityPct: 0, shortEquityPct: 0, alphaPct: 200 },
  BEGS: { longEquityPct: 0, shortEquityPct: 0, alphaPct: 200 },
  'RGBM.TO': { longEquityPct: 50, shortEquityPct: 0, alphaPct: 150 },

  // Long/short style assumptions
  // ORR requested baseline by user in chat context.
  ORR: { longEquityPct: 150, shortEquityPct: 100, alphaPct: 0 },
  CLSE: { longEquityPct: 110, shortEquityPct: 50, alphaPct: 0 },
  // Rounded common-stock exposure in the predecessor's October 31, 2026 shareholder report.
  GATR: { longEquityPct: 81, shortEquityPct: 19, alphaPct: 0 },
  'HDGE.TO': { longEquityPct: 110, shortEquityPct: 50, alphaPct: 0 },
  'PFLS.TO': { longEquityPct: 160, shortEquityPct: 100, alphaPct: 0 },
  'PFMN.TO': { longEquityPct: 100, shortEquityPct: 100, alphaPct: 0 },
  'ATSX.TO': { longEquityPct: 150, shortEquityPct: 50, alphaPct: 0 },
  'PFAE.TO': { longEquityPct: 130, shortEquityPct: 30, alphaPct: 0 },
  'TGAF.TO': { longEquityPct: 100, shortEquityPct: 40, alphaPct: 0 },

  // Duration / fixed-income diversifiers
  ZROZ: { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  EDV: { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },

  // Alternatives / macro / arb
  DBMF: { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  BNO: { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  GLD: { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  UUP: { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  KMLM: { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  FLSP: { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  IALT: { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  ILS: { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  CLOA: { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  ASGM: { longEquityPct: 50, shortEquityPct: 0, alphaPct: 100 },
  HFGM: { longEquityPct: 50, shortEquityPct: 0, alphaPct: 100 },
  HARD: { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  'DGLM.TO': { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  'ONEC.TO': { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  'PFAA.TO': { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  'HPR.TO': { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  'CVD.TO': { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  'HFR.TO': { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  MRGR: { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  'ARB.TO': { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
  'BAAA.TO': { longEquityPct: 0, shortEquityPct: 0, alphaPct: 100 },
}

function modelForTicker(ticker: string): ExposureModel | null {
  return EXPOSURE_BY_TICKER[ticker.toUpperCase()] ?? null
}

/** Net listed equity notional (long equity − short equity), portfolio-builder filter helper. */
export function netListedEquityPctForTicker(ticker: string): number | null {
  const m = modelForTicker(ticker)
  if (!m) return null
  return m.longEquityPct - m.shortEquityPct
}

export function buildExposureSummaryFromPresetHoldings(
  holdings: PresetHolding[]
): ExposureSummary | null {
  let longEq = 0
  let shortEq = 0
  let alpha = 0
  let usedAny = false

  for (const h of holdings) {
    const m = modelForTicker(h.ticker)
    if (!m) continue
    usedAny = true
    const w = h.weightPct / 100
    longEq += w * m.longEquityPct
    shortEq += w * m.shortEquityPct
    alpha += w * m.alphaPct
  }
  if (!usedAny) return null
  return { grossLongEquityPct: longEq, grossShortEquityPct: shortEq, grossAlphaExposurePct: alpha }
}

export function buildExposureSummaryFromWeightedTickers(
  rows: Array<{ ticker: string; weightPct: number }>
): ExposureSummary | null {
  let longEq = 0
  let shortEq = 0
  let alpha = 0
  let usedAny = false

  for (const r of rows) {
    const m = modelForTicker(r.ticker)
    if (!m) continue
    if (!(r.weightPct > 0)) continue
    usedAny = true
    const w = r.weightPct / 100
    longEq += w * m.longEquityPct
    shortEq += w * m.shortEquityPct
    alpha += w * m.alphaPct
  }
  if (!usedAny) return null
  return { grossLongEquityPct: longEq, grossShortEquityPct: shortEq, grossAlphaExposurePct: alpha }
}
