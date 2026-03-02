"use client"
import React, { useEffect, useState } from 'react'

export default function Countdown({ date }: { date: string }) {
  const target = new Date(date).getTime()
  const [remaining, setRemaining] = useState(target - Date.now())

  useEffect(() => {
    const t = setInterval(() => setRemaining(target - Date.now()), 1000)
    return () => clearInterval(t)
  }, [target])

  if (remaining <= 0) return <span>Event started</span>

  const days = Math.floor(remaining / (1000 * 60 * 60 * 24))
  const hours = Math.floor((remaining / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((remaining / (1000 * 60)) % 60)
  const seconds = Math.floor((remaining / 1000) % 60)

  return (
    <div style={{display:'flex',gap:12,alignItems:'center'}} aria-live="polite">
      <strong style={{fontSize:18}}>{days}d</strong>
      <div style={{opacity:0.8}}>{hours}h {minutes}m {seconds}s</div>
    </div>
  )
}
