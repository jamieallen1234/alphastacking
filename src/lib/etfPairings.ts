import { dailyReturnStats } from '@/lib/etfDailyReturns'
import { etfGradeRank, type EtfEfficiencyGrade } from '@/lib/etfEfficiencyGrade'

export type PairingFund = {
  symbol: string
  ticker: string
  name: string
  slug: string
  universe: 'us' | 'ca'
  grade: EtfEfficiencyGrade | null
  beta: number
  returns: Map<string, number>
}

export function rankEtfPairings(subject: PairingFund, funds: PairingFund[]) {
  const candidates = []
  for (const fund of funds) {
    if (fund.symbol === subject.symbol || !fund.grade || etfGradeRank(fund.grade) > etfGradeRank('B')) continue
    if (subject.beta !== 1 && (1 - subject.beta) * (fund.beta - subject.beta) <= 0) continue

    const correlation = dailyReturnStats(subject.returns, fund.returns)?.correlation
    if (correlation == null) continue

    // When the subject is already at 1.0, prefer partners that keep it there.
    const betaGap = subject.beta === 1 ? Math.abs(1 - fund.beta) : 0
    const cost = Math.abs(correlation) + betaGap + 0.05 * etfGradeRank(fund.grade)
    const { ticker, name, slug, universe, grade, beta } = fund
    candidates.push({ cost, partner: { ticker, name, slug, universe, grade, beta, correlation } })
  }
  // Select the five best fits first, then display them by efficiency grade.
  return candidates
    .sort((a, b) => a.cost - b.cost || a.partner.ticker.localeCompare(b.partner.ticker))
    .slice(0, 5)
    .map(({ partner }) => partner)
    .sort((a, b) => etfGradeRank(a.grade) - etfGradeRank(b.grade) ||
      Math.abs(a.correlation) - Math.abs(b.correlation))
}
