/** First paragraphs for ETF efficiency tooltips — align with `.cursor/skills/beta-efficiency-grades/SKILL.md` §7. */

const RECENT_PERFORMANCE =
  'After one year, the grade can move up or down with recent performance. The site weights each three- or six-month return gap by its share of the fund’s live history, up to five years. It uses the larger impact once and rounds to one grade step per two points.'

export const CAPITAL_EFFICIENCY_FRAME_P1 =
  'Equity Efficiency compares annualized returns over the same dates, using up to five years of live prices. The usual benchmarks are SPY in the U.S. and XSP.TO in Canada. The grade uses returns after fund costs.'

export const ALPHA_EFFICIENCY_UNSTACKED_FRAME_P1 =
  'Alpha Efficiency measures annualized return above the average U.S. Treasury bill yield. A positive excess return earns a bonus for low equity beta. The score uses up to five years of live prices.'

export const ALPHA_EFFICIENCY_STACKED_FRAME_P1 =
  'Alpha Efficiency estimates the overlay return by subtracting the equity benchmark contribution from the fund return. The hurdle is the average U.S. Treasury bill yield plus 1.75 percentage points.'

export const INSUFFICIENT_HISTORY_P1 =
  'Not enough live history to assign a grade yet. The minimum is 4 months of price history.'

export const EFFICIENCY_PROVISIONAL_FOOTNOTE =
  'Provisional grades use 4–11 months of live returns. The short history may miss parts of the market cycle.'

export function capitalEfficiencyTooltip(sleeveParagraph2: string): string {
  return `${CAPITAL_EFFICIENCY_FRAME_P1}\n\n${sleeveParagraph2}\n\n${RECENT_PERFORMANCE}`
}

export function alphaEfficiencyUnstackedTooltip(sleeveParagraph2: string): string {
  return `${ALPHA_EFFICIENCY_UNSTACKED_FRAME_P1}\n\n${sleeveParagraph2}\n\n${RECENT_PERFORMANCE}`
}

export function alphaEfficiencyStackedTooltip(sleeveParagraph2: string): string {
  return `${ALPHA_EFFICIENCY_STACKED_FRAME_P1}\n\n${sleeveParagraph2}\n\n${RECENT_PERFORMANCE}`
}

export function insufficientHistoryTooltip(contextParagraph2: string): string {
  return `${INSUFFICIENT_HISTORY_P1}\n\n${contextParagraph2}`
}
