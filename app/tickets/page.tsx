"use client"
import { useRouter } from 'next/navigation'
import TicketCards from '../../src/components/blocks/TicketCards'
import OrderSummary from '../../src/components/blocks/OrderSummary'
import SeatSelector from '../../src/components/blocks/SeatSelector'
import TicketComparison from '../../src/components/blocks/TicketComparison'
import { useState } from 'react'

export default function TicketsPage(){
  const [items, setItems] = useState<Record<string,number>>({})
  const router = useRouter()
  return (
    <div className="container" style={{display:'flex',gap:20}}>
      <div style={{flex:1}}>
        <h1>Tickets</h1>
        <TicketComparison />
        <div style={{height:12}} />
        <SeatSelector onChange={(s)=> console.log('seat',s)} />
        <TicketCards onSelect={(id)=> setItems(x => ({...x,[id]:(x[id]||0)+1}))} />
      </div>
      <div style={{width:340}}>
        <OrderSummary items={items} />
        <div style={{marginTop:12}}>
          <button onClick={()=>router.push('/checkout')} style={{width:'100%',padding:12,background:'var(--accent)',borderRadius:8,border:'none',fontWeight:700,color:'#081018'}}>Checkout</button>
        </div>
      </div>
    </div>
  )
}
