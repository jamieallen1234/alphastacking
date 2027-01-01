'use client'

import { useId, useRef } from 'react'
import { formatEtfMetric } from '@/lib/etfPageFormat'
import type { rankEtfPairings } from '@/lib/etfPairings'
import styles from './PortfolioBuilderTool.module.css'

export default function BuilderEtfPairings({
  symbol,
  partners,
  onAdd,
  selectedSymbols,
  atLimit,
}: {
  symbol: string
  partners: ReturnType<typeof rankEtfPairings>
  onAdd: (symbol: string) => void
  selectedSymbols: string[]
  atLimit: boolean
}) {
  const id = useId()
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  function positionPanel() {
    const popup = panel.current
    if (!popup || !trigger.current) return
    const anchor = trigger.current.getBoundingClientRect()
    const left = Math.min(anchor.right - popup.offsetWidth, window.innerWidth - popup.offsetWidth - 8)
    const top = anchor.bottom + popup.offsetHeight <= window.innerHeight - 8
      ? anchor.bottom
      : anchor.top - popup.offsetHeight
    popup.style.left = `${Math.max(8, left)}px`
    popup.style.top = `${Math.max(8, top)}px`
  }

  return (
    <div
      className={styles.pairings}
      onPointerEnter={event => {
        if (event.pointerType === 'mouse') panel.current?.showPopover()
      }}
      onPointerLeave={event => {
        if (event.pointerType === 'mouse') panel.current?.hidePopover()
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) panel.current?.hidePopover()
      }}
    >
      <button
        ref={trigger}
        type="button"
        className={styles.pairingButton}
        aria-label={`Recommended portfolio pairings for ${symbol}`}
        popoverTarget={id}
        onFocus={event => {
          if (event.currentTarget.matches(':focus-visible')) panel.current?.showPopover()
        }}
      >
        <span className={styles.pairingIcon} aria-hidden="true" />
      </button>
      <div
        ref={panel}
        id={id}
        popover="auto"
        className={styles.pairingPanel}
        onToggle={event => {
          if (event.newState === 'open') positionPanel()
        }}
      >
        <table>
          <caption>Pairings for {symbol}</caption>
          <thead>
            <tr>
              <th scope="col">ETF</th>
              <th scope="col">Score</th>
              <th scope="col">Corr. (1Y)</th>
              <th scope="col">Beta</th>
              <th scope="col"><span className={styles.srOnly}>Add ETF</span></th>
            </tr>
          </thead>
          <tbody>
            {partners.map(partner => {
              const selected = selectedSymbols.includes(partner.symbol)
              const label = selected
                ? `${partner.ticker} is already in this portfolio`
                : atLimit ? 'Portfolio limit reached' : `Add ${partner.ticker} to this portfolio`
              return (
                <tr key={partner.symbol}>
                  <th scope="row" title={partner.name}>{partner.ticker}</th>
                  <td>{partner.grade}</td>
                  <td>{formatEtfMetric(partner.correlation)}</td>
                  <td>{formatEtfMetric(partner.beta)}</td>
                  <td>
                    <button
                      type="button"
                      className={`${styles.btn} ${styles.btnSquareIcon} ${styles.addPairing}`}
                      aria-label={label}
                      title={label}
                      disabled={selected || atLimit}
                      onClick={() => {
                        panel.current?.hidePopover()
                        onAdd(partner.symbol)
                      }}
                    >
                      {selected ? '✓' : '+'}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
