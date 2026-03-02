"use client"
import React from 'react'

export default function SeatSelector({ onChange }:{onChange?:(v:string)=>void}){
  const options = ['Standard','Aisle','Front Row']
  return (
    <div style={{display:'flex',gap:8,alignItems:'center',marginBottom:12}}>
      {options.map(o => (
        <label key={o} style={{display:'flex',alignItems:'center',gap:8,background:'rgba(255,255,255,0.02)',padding:'8px 10px',borderRadius:8}}>
          <input name="seat" type="radio" onChange={()=>onChange?.(o)} />
          <div style={{fontSize:14}}>{o}</div>
        </label>
      ))}
    </div>
  )
}
