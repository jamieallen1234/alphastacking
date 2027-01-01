import { matchedReturnStats } from '@/lib/etfDailyReturns'
import { etfGradeRank, type EtfEfficiencyGrade } from '@/lib/etfEfficiencyGrade'

export type PairingFund = {
  symbol: string
  ticker: string
  name: string
  slug: string
  universe: 'us' | 'ca'
  grade: EtfEfficiencyGrade | null
  beta: number
  closes: Map<string, number>
}

export function rankEtfPairings(subject: PairingFund, funds: PairingFund[]) {
  const candidates = []
  for (const fund of funds) {
    if (fund.symbol === subject.symbol || !fund.grade || etfGradeRank(fund.grade) > etfGradeRank('B')) continue
    // A mix can reach beta 1 only when the two betas bracket it.
    if ((subject.beta - 1) * (fund.beta - 1) > 0) continue

    const correlation = matchedReturnStats(subject.closes, fund.closes)?.correlation
    if (correlation == null) continue

    // When the subject is already at 1.0, prefer partners that keep it there.
    const betaGap = subject.beta === 1 ? Math.abs(1 - fund.beta) : 0
    const cost = Math.abs(correlation) + betaGap + 0.05 * etfGradeRank(fund.grade)
    const { symbol, ticker, name, slug, universe, grade, beta } = fund
    const partner = { symbol, ticker, name, slug, universe, grade, beta, correlation }
    candidates.push({ cost, partner })
  }
  // Select the five best fits first, then display them by efficiency grade.
  return candidates
    .sort((a, b) => a.cost - b.cost || a.partner.ticker.localeCompare(b.partner.ticker))
    .slice(0, 5)
    .map(({ partner }) => partner)
    .sort((a, b) => etfGradeRank(a.grade) - etfGradeRank(b.grade) ||
      Math.abs(a.correlation) - Math.abs(b.correlation))
}
