import assert from 'node:assert/strict'
import test from 'node:test'
import {
  adjustEtfGrade,
  alphaLetterFromScorePp,
  asEtfGrade,
  capitalLetterFromScorePp,
  etfGradeRank,
  provisionalEtfGrade,
} from '@/lib/etfEfficiencyGrade'
import { recentPerformanceGap } from '@/lib/etfEfficiencyGradesCompute'

test('B- is a distinct grade step between B and C', () => {
  assert.deepEqual([-2.01, -2, -0.94, -0.5, -0.49, 1].map(capitalLetterFromScorePp),
    ['C', 'B', 'B', 'B', 'B', 'B'])
  assert.deepEqual([3.99, 4, 5.99, 6, 7.99, 8].map(alphaLetterFromScorePp),
    ['C', 'B', 'B', 'B', 'B', 'A'])
  assert.equal(asEtfGrade('B-'), 'B-')
  assert.equal(asEtfGrade('N/A'), null)
  assert.ok(etfGradeRank('B') < etfGradeRank('B-'))
  assert.ok(etfGradeRank('B-') < etfGradeRank('C'))
  assert.equal(provisionalEtfGrade('B'), 'B-')
  assert.equal(provisionalEtfGrade('B-'), 'C')
  assert.equal(provisionalEtfGrade('A+'), 'B+')
})

test('recent performance is weighted by live history, with only the strongest period applied', () => {
  assert.equal(adjustEtfGrade('A+', -12.22, -21.12, 16.3), 'B-')
  assert.equal(adjustEtfGrade('B', -5.34, -13.38, 22.7), 'C')
  assert.equal(adjustEtfGrade('A', -11.75, -18.57, 60), 'B+')
  assert.equal(adjustEtfGrade('A', -5.73, -4.25, 60), 'A')
  assert.equal(adjustEtfGrade('B', 16, -4, 24), 'B+')
  assert.equal(adjustEtfGrade('B', 8, -4, 24), 'B-')
  assert.equal(adjustEtfGrade('B', -30, -50, 11), 'B')
  assert.equal(adjustEtfGrade('A+', 50, 50, 12), 'A+')
  assert.equal(adjustEtfGrade('D', -50, -50, 12), 'D')
})

test('recent gaps use actual returns and prorate cash and overlay costs', () => {
  const timestamps = Array.from({ length: 366 }, (_, i) => Date.UTC(2025, 0, 1 + i) / 1000)
  const etf = timestamps.map((_, i) => i === 365 ? 110 : 100)
  const market = timestamps.map((_, i) => i === 365 ? 104 : 100)
  const bench = timestamps.map((_, i) => i === 365 ? 106 : 100)
  const aligned = { timestamps, etf, market, bench }
  const rf = { symbol: '^IRX', timestamps, prices: timestamps.map(() => 4) }
  assert.ok(Math.abs(recentPerformanceGap(aligned, rf, 3, true, null) - 6) < 1e-8)
  assert.ok(Math.abs(recentPerformanceGap(aligned, rf, 6, false, null) - 8) < 1e-8)
  assert.ok(Math.abs(recentPerformanceGap(aligned, rf, 6, false, 0.5) - 4.125) < 1e-8)
})
