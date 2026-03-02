"use client"
import React, { useEffect, useState } from 'react'

export default function StickyCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div style={{position:'fixed',right:20,bottom:20,transition:'transform .24s',transform:visible?'translateY(0)':'translateY(110%)',zIndex:60}}>
      <a href="/tickets" style={{background:'var(--accent)',padding:'12px 18px',borderRadius:10,color:'#081018',fontWeight:700,boxShadow:'0 8px 30px rgba(0,0,0,0.6)'}}>Get Tickets</a>
    </div>
  )
}
