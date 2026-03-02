import React from 'react'
import { tickets } from '../../data/tickets'

export default function TicketComparison(){
  return (
    <div style={{overflowX:'auto'}} className="card">
      <table style={{width:'100%',borderCollapse:'collapse'}}>
        <thead>
          <tr style={{textAlign:'left'}}>
            <th style={{padding:8}}>Feature</th>
            {tickets.map(t=> <th key={t.id} style={{padding:8}}>{t.name}<div style={{color:'var(--muted)'}}>${t.price}</div></th>)}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{padding:8}}>Access</td>
            {tickets.map(t=> <td key={t.id} style={{padding:8}}>All talks</td>)}
          </tr>
          <tr>
            <td style={{padding:8}}>Lounge</td>
            {tickets.map(t=> <td key={t.id} style={{padding:8}}>{t.id==='vip' ? 'Yes' : 'No'}</td>)}
          </tr>
          <tr>
            <td style={{padding:8}}>Swag</td>
            {tickets.map(t=> <td key={t.id} style={{padding:8}}>{t.perks.includes('Swag bag') ? 'Yes' : 'No'}</td>)}
          </tr>
        </tbody>
      </table>
    </div>
  )
}
