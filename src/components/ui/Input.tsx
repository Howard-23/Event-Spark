"use client"
import React from 'react'
import styles from './input.module.css'

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string | null
}

export default function Input({ label, error, ...props }: InputProps) {
  const id = props.id || label.replace(/\s+/g, '-').toLowerCase()
  return (
    <label className={styles.wrap} htmlFor={id}>
      <div className={styles.label}>{label}</div>
      <input id={id} className={`${styles.input} ${error ? styles.error : ''}`} {...props} />
      {error ? <div className={styles.errorText}>{error}</div> : null}
    </label>
  )
}
