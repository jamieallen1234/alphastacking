export const ETF_GRADE_ORDER = ['A+', 'A', 'B+', 'B', 'B-', 'C', 'D'] as const
export type EtfEfficiencyGrade = (typeof ETF_GRADE_ORDER)[number]

export function asEtfGrade(value: string | undefined): EtfEfficiencyGrade | null {
  return ETF_GRADE_ORDER.find(grade => grade === value) ?? null
}

export function etfGradeRank(grade: EtfEfficiencyGrade | null): number {
  return grade == null ? ETF_GRADE_ORDER.length : ETF_GRADE_ORDER.indexOf(grade)
}

export function capitalLetterFromScorePp(scorePp: number): EtfEfficiencyGrade {
  if (scorePp >= 6) return 'A+'
  if (scorePp > 1) return 'A'
  if (scorePp >= -2) return 'B'
  if (scorePp >= -6) return 'C'
  return 'D'
}

export function alphaLetterFromScorePp(scorePp: number): EtfEfficiencyGrade {
  if (scorePp >= 15) return 'A+'
  if (scorePp >= 8) return 'A'
  if (scorePp >= 4) return 'B'
  if (scorePp >= -2) return 'C'
  return 'D'
}

export function provisionalEtfGrade(grade: EtfEfficiencyGrade): EtfEfficiencyGrade {
  const index = Math.max(etfGradeRank('B+'), etfGradeRank(grade) + 1)
  return ETF_GRADE_ORDER[index] ?? 'D'
}

/** Use the larger absolute impact once. At a tie the longer period wins. */
export function adjustEtfGrade(
  grade: EtfEfficiencyGrade,
  threeMonthGap: number,
  sixMonthGap: number,
  historyMonths: number
): EtfEfficiencyGrade {
  if (historyMonths < 12) return grade
  const three = threeMonthGap * 3 / historyMonths
  const six = sixMonthGap * 6 / historyMonths
  const impact = Math.abs(three) > Math.abs(six) ? three : six
  const steps = Math.sign(impact) * Math.round(Math.abs(impact) / 2)
  const index = Math.max(0, Math.min(ETF_GRADE_ORDER.length - 1, etfGradeRank(grade) - steps))
  return ETF_GRADE_ORDER[index]!
}
