import assert from 'node:assert/strict'
import test from 'node:test'
import { rankEtfPairings, type PairingFund } from '@/lib/etfPairings'

function fund(symbol: string, beta: number, grade: PairingFund['grade'] = 'A'): PairingFund {
  const returns = new Map<string, number>()
  for (let i = 0; i < 80; i++) {
    returns.set(String(i), symbol === 'BASE' ? i % 2 : Math.floor(i / 2) % 2)
  }
  return { symbol, name: symbol, ticker: symbol, slug: symbol.toLowerCase(), universe: 'us', grade, beta, returns }
}

test('pairings move beta toward one in either direction', () => {
  const funds = [fund('HIGH', 2), fund('LOW', 0.5)]
  assert.deepEqual(rankEtfPairings(fund('BASE', 1.5), funds).map(pair => pair.ticker), ['LOW'])
  assert.deepEqual(rankEtfPairings(fund('BASE', 0.8), funds).map(pair => pair.ticker), ['HIGH'])
})

test('pairings display higher grades first and exclude weak grades and sparse overlap', () => {
  const subject = fund('BASE', 1.5)
  const negative = new Map([...subject.returns].map(([key, value]) => [key, -value]))
  const candidates = [
    subject, fund('WEAK', 0.5, 'B-'), fund('UNRATED', 0.5, null), fund('HIGH', 2),
    { ...fund('SAME', 0.5), returns: subject.returns },
    { ...fund('INVERSE', 0.5), returns: negative },
    { ...fund('SHORT', 0.5), returns: new Map([...subject.returns].slice(0, 19)) },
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
  for (const [key, value] of moderate.returns) moderate.returns.set(key, value - subject.returns.get(key)!)
  funds.push(moderate, { ...fund('Z', 0.5, 'A+'), returns: subject.returns })
  assert.deepEqual(rankEtfPairings(subject, funds).map(pair => pair.ticker), ['A', 'B', 'C', 'D', 'M'])
})

test('only five qualifying partners are shown, with higher grades breaking equal fits', () => {
  const funds = ['A', 'B', 'C', 'D', 'E', 'F'].map(symbol => fund(symbol, 0.5, 'B'))
  funds.push(fund('G', 0.5, 'A+'))
  assert.deepEqual(rankEtfPairings(fund('BASE', 1.5), funds).map(pair => pair.ticker), ['G', 'A', 'B', 'C', 'D'])
})
