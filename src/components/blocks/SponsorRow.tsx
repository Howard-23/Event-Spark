import React from 'react'
import { sponsors } from '../../data/sponsors'

export default function SponsorRow(){
  return (
    <div style={{display:'flex',gap:12,alignItems:'center',flexWrap:'wrap'}}>
      {sponsors.map(s => (
        <div key={s.id} style={{padding:'8px 12px',borderRadius:8,background:'rgba(255,255,255,0.03)'}}>{s.name}</div>
      ))}
    </div>
  )
}
