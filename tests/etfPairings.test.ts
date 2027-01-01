import assert from 'node:assert/strict'
import test from 'node:test'
import { comparisonCloses, matchedReturnStats } from '@/lib/etfDailyReturns'
import { rankEtfPairings, type PairingFund } from '@/lib/etfPairings'

function fund(symbol: string, beta: number, grade: PairingFund['grade'] = 'A'): PairingFund {
  const closes = new Map([['0', 1]])
  let price = 1
  for (let i = 1; i <= 80; i++) {
    const change = symbol === 'BASE' ? i % 2 : Math.floor(i / 2) % 2
    price *= 1 + change
    closes.set(String(i), price)
  }
  return { symbol, name: symbol, ticker: symbol, slug: symbol.toLowerCase(), universe: 'us', grade, beta, closes }
}

test('zero-volume sessions span the same interval for both funds and genuine flat trades count', () => {
  const timestamps = [2, 3, 4, 5, 6].map(day => Date.UTC(2025, 0, day, 17) / 1000)
  const fund = comparisonCloses({
    symbol: 'TEST.TO', timestamps, prices: [100, 100, 125, 125, 125], volumes: [1, 0, 2, 1, 1],
  })
  const market = comparisonCloses({ symbol: 'SPY', timestamps, prices: [100, 110, 120, 120, 120] })
  assert.equal(fund.size, 4)
  assert.equal(matchedReturnStats(fund, market, 4), null)
  const stats = matchedReturnStats(fund, market, 3)
  assert.ok(stats && Math.abs(stats.beta - 1.25) < 1e-10)
  assert.equal(stats.correlation, 1)
})

test('pairings move beta toward one in either direction', () => {
  const funds = [fund('HIGH', 2), fund('LOW', 0.5)]
  assert.deepEqual(rankEtfPairings(fund('BASE', 1.5), funds).map(pair => pair.ticker), ['LOW'])
  assert.deepEqual(rankEtfPairings(fund('BASE', 0.8), funds).map(pair => pair.ticker), ['HIGH'])
})

test('a partner must let the pair reach beta one, even when a same-side fund has a better grade', () => {
  const high = fund('HIGH', 1.25)
  const low = fund('LOW', 0.75)
  const candidates = [fund('ABOVE', 1.06, 'A+'), fund('BELOW', 0.96, 'A+')]
  assert.deepEqual(rankEtfPairings(high, candidates).map(pair => pair.symbol), ['BELOW'])
  assert.deepEqual(rankEtfPairings(low, candidates).map(pair => pair.symbol), ['ABOVE'])
})

test('pairings display higher grades first and exclude weak grades and sparse overlap', () => {
  const subject = fund('BASE', 1.5)
  const negative = new Map([...subject.closes].map(([key, value]) => [key, 1 / value]))
  const candidates = [
    subject, fund('WEAK', 0.5, 'B-'), fund('UNRATED', 0.5, null), fund('HIGH', 2),
    { ...fund('SAME', 0.5), closes: subject.closes },
    { ...fund('INVERSE', 0.5), closes: negative },
    { ...fund('SHORT', 0.5), closes: new Map([...subject.closes].slice(0, 19)) },
    fund('QUALIFIES', 0.5, 'B'),
  ]
  const pairs = rankEtfPairings(subject, candidates)
  assert.deepEqual(pairs.map(pair => pair.ticker), ['INVERSE', 'SAME', 'QUALIFIES'])
  assert.deepEqual(pairs.map(pair => pair.correlation), [-1, 1, 0])
  assert.deepEqual(pairs.map(pair => pair.grade), ['A', 'A', 'B'])
  assert.equal(pairs[0]?.beta, 0.5)
})

test('pairings select by fit before sorting by grade and absolute correlation', () => {
  const subject = fund('BASE', 1.5)
  const funds = ['A', 'B', 'C', 'D'].map(symbol => fund(symbol, 0.5, 'B'))
  const moderate = fund('M', 0.5, 'B')
  for (const [key, value] of moderate.closes) moderate.closes.set(key, value * subject.closes.get(key)!)
  funds.push(moderate, { ...fund('Z', 0.5, 'A+'), closes: subject.closes })
  assert.deepEqual(rankEtfPairings(subject, funds).map(pair => pair.ticker), ['A', 'B', 'C', 'D', 'M'])
})

test('only five qualifying partners are shown, with higher grades breaking equal fits', () => {
  const funds = ['A', 'B', 'C', 'D', 'E', 'F'].map(symbol => fund(symbol, 0.5, 'B'))
  funds.push(fund('G', 0.5, 'A+'))
  assert.deepEqual(rankEtfPairings(fund('BASE', 1.5), funds).map(pair => pair.ticker), ['G', 'A', 'B', 'C', 'D'])
})
