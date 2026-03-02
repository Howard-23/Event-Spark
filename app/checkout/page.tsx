"use client"
import React, { useEffect, useState } from 'react'
import Stepper from '../../src/components/ui/Stepper'
import Input from '../../src/components/ui/Input'
import OrderSummary from '../../src/components/blocks/OrderSummary'
import { useRouter } from 'next/navigation'

const STEPS = ['Details','Payment','Review']

export default function CheckoutPage(){
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [promo, setPromo] = useState('')
  const [promoState, setPromoState] = useState<'idle'|'valid'|'invalid'>('idle')
  const [attendee, setAttendee] = useState({name:'',email:'',company:''})
  const [items] = useState<Record<string,number>>({ general:1 })
  const router = useRouter()

  useEffect(()=>{
    const saved = localStorage.getItem('eventspark_attendee')
    if(saved) setAttendee(JSON.parse(saved))
  },[])

  function saveAttendee(){
    localStorage.setItem('eventspark_attendee', JSON.stringify(attendee))
  }

  function validateDetails(){
    if(!attendee.name) return 'Please enter full name'
    if(!attendee.email || !attendee.email.includes('@')) return 'Enter a valid email'
    return null
  }

  function applyPromo(){
    if(promo.trim().toUpperCase() === 'SPARK10'){
      setPromoState('valid')
    } else {
      setPromoState('invalid')
    }
  }

  async function onPay(){
    const err = validateDetails()
    if(err){
      alert(err)
      return
    }
    saveAttendee()
    setLoading(true)
    await new Promise(r=>setTimeout(r,1500))
    setLoading(false)
    router.push('/confirmation')
  }

  return (
    <div className="container" style={{display:'flex',gap:20}}>
      <div style={{flex:1}}>
        <h1>Checkout</h1>
        <Stepper steps={STEPS} current={step} />

        {step === 0 && (
          <section className="card" style={{marginTop:12}}>
            <h3>Attendee Details</h3>
            <Input label="Full name" value={attendee.name} onChange={e=>setAttendee(a=>({...a,name:e.target.value}))} />
            <Input label="Email" value={attendee.email} onChange={e=>setAttendee(a=>({...a,email:e.target.value}))} />
            <Input label="Company (optional)" value={attendee.company} onChange={e=>setAttendee(a=>({...a,company:e.target.value}))} />
            <div style={{display:'flex',gap:8,marginTop:12}}>
              <button onClick={()=>{const err=validateDetails(); if(!err){saveAttendee(); setStep(1)} else alert(err)}} style={{padding:10,background:'var(--accent)',borderRadius:8,border:'none',fontWeight:700,color:'#081018'}}>Continue</button>
              <button onClick={()=>{localStorage.removeItem('eventspark_attendee'); setAttendee({name:'',email:'',company:''})}} style={{padding:10,background:'transparent',borderRadius:8,border:'1px solid rgba(255,255,255,0.04)'}}>Clear</button>
            </div>
          </section>
        )}

        {step === 1 && (
          <section className="card" style={{marginTop:12}}>
            <h3>Payment</h3>
            <div style={{color:'var(--muted)'}}>This is a mocked payment flow — no real charge will be made.</div>
            <div style={{marginTop:12}}>
              <Input label="Card number" placeholder="4242 4242 4242 4242" />
              <div style={{display:'flex',gap:8}}>
                <Input label="MM/YY" placeholder="12/34" />
                <Input label="CVC" placeholder="123" />
              </div>
              <div style={{display:'flex',gap:8,marginTop:8}}>
                <input value={promo} onChange={e=>{setPromo(e.target.value); setPromoState('idle')}} placeholder="Promo code" style={{flex:1,padding:10,borderRadius:8,border:'1px solid rgba(255,255,255,0.06)',background:'transparent'}} />
                <button onClick={applyPromo} style={{padding:'10px 12px',background:'rgba(255,255,255,0.04)',borderRadius:8}}>Apply</button>
              </div>
              <div style={{marginTop:8}}>
                {promoState === 'valid' && <div style={{color:'#c8ffd7'}}>Promo applied — 10% off</div>}
                {promoState === 'invalid' && <div style={{color:'#ffb4b4'}}>Invalid promo code</div>}
              </div>
            </div>

            <div style={{display:'flex',gap:8,marginTop:12}}>
              <button onClick={()=>setStep(0)} style={{padding:10,background:'transparent',borderRadius:8,border:'1px solid rgba(255,255,255,0.04)'}}>Back</button>
              <button onClick={()=>setStep(2)} style={{padding:10,background:'var(--accent)',borderRadius:8,border:'none',fontWeight:700,color:'#081018'}}>Continue</button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="card" style={{marginTop:12}}>
            <h3>Review & Confirm</h3>
            <div style={{marginTop:8}}>
              <div style={{color:'var(--muted)'}}>Name: {attendee.name}</div>
              <div style={{color:'var(--muted)'}}>Email: {attendee.email}</div>
            </div>
            <div style={{marginTop:12}}>
              <button disabled={loading} onClick={onPay} style={{padding:12,background:'var(--accent)',borderRadius:8,border:'none',fontWeight:700,color:'#081018'}}>
                {loading ? 'Processing…' : 'Pay & Complete Order'}
              </button>
              <button onClick={()=>setStep(1)} style={{marginLeft:8,padding:10,background:'transparent',borderRadius:8,border:'1px solid rgba(255,255,255,0.04)'}}>Back</button>
            </div>
          </section>
        )}
      </div>

      <div style={{width:340}}>
        <OrderSummary items={items} />
      </div>
    </div>
  )
}
