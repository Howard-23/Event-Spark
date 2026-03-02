"use client"
import React, { useState } from 'react'
import { tickets as ticketData } from '../../data/tickets'
import styles from './ordersummary.module.css'

export default function OrderSummary({ items }: { items: Record<string, number> }) {
  const [open, setOpen] = useState(false)
  const rows = Object.entries(items).map(([id, qty]) => {
    const t = ticketData.find(x => x.id === id)!
    return { ...t, qty }
  })
  const subtotal = rows.reduce((s, r) => s + r.price * r.qty, 0)

  return (
    <aside className={styles.wrap}>
      <div className={styles.header}>
        <strong>Order Summary</strong>
        <button onClick={() => setOpen(o=>!o)} className={styles.toggle}>{open ? 'Collapse' : 'Expand'}</button>
      </div>
      <div className={open ? styles.bodyOpen : styles.body}>
        {rows.length === 0 ? <div className={styles.empty}>No tickets selected</div> : rows.map(r=> (
          <div key={r.id} className={styles.row}>
            <div>{r.name} x{r.qty}</div>
            <div>${r.price * r.qty}</div>
          </div>
        ))}
      </div>
      <div className={styles.total}>Subtotal <strong>${subtotal}</strong></div>
    </aside>
  )
}
