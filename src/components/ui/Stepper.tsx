"use client"
import React from 'react'
import styles from './stepper.module.css'

type StepperProps = {
  steps: string[]
  current: number
}

export default function Stepper({ steps, current }: StepperProps) {
  return (
    <nav aria-label="Progress" className={styles.stepper}>
      {steps.map((s, i) => (
        <div key={s} className={styles.step} aria-current={i === current ? 'step' : undefined}>
          <div className={i <= current ? styles.bulletActive : styles.bullet}>{i + 1}</div>
          <div className={styles.label}>{s}</div>
        </div>
      ))}
    </nav>
  )
}
