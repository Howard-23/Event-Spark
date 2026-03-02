"use client"
import React from 'react'
import { tickets as ticketData } from '../../data/tickets'
import styles from './ticketcards.module.css'

export default function TicketCards({ onSelect }: { onSelect?: (id:string)=>void }) {
  return (
    <div className={styles.grid}>
      {ticketData.map(t => (
        <div key={t.id} className={styles.card}>
          <div className={styles.head}>
            <div className={styles.name}>{t.name}</div>
            <div className={styles.price}>${t.price}</div>
          </div>
          <ul className={styles.perks}>
            {t.perks.map(p => <li key={p}>{p}</li>)}
          </ul>
          <button className={styles.cta} onClick={() => onSelect?.(t.id)}>Select</button>
        </div>
      ))}
    </div>
  )
}
