import Link from 'next/link'
import Countdown from '../src/components/ui/Countdown'
import TicketCards from '../src/components/blocks/TicketCards'
import SponsorRow from '../src/components/blocks/SponsorRow'
import StickyCTA from '../src/components/ui/StickyCTA'

export default function Page(){
  const eventDate = new Date()
  eventDate.setDate(eventDate.getDate() + 14)
  return (
    <div className="container">
      <section style={{display:'flex',justifyContent:'space-between',gap:20,alignItems:'center',marginBottom:24}}>
        <div style={{flex:1}}>
          <h1 style={{fontSize:40,margin:0}}>EventSpark — Product & Growth Conference</h1>
          <p style={{color:'var(--muted)',maxWidth:600}}>Two days of talks, workshops, and networking to help you ship better products.</p>
          <div style={{marginTop:12}}><Countdown date={eventDate.toISOString()} /></div>
          <div style={{marginTop:18}}>
            <Link href="/tickets" style={{background:'var(--accent)',padding:'10px 16px',borderRadius:8,color:'#081018',fontWeight:700,display:'inline-block'}}>Get Tickets</Link>
            <Link href="/schedule" style={{marginLeft:12,color:'var(--muted)'}}>See schedule</Link>
          </div>
        </div>
        <div style={{width:360}} className="card">
          <h3 style={{marginTop:0}}>Why attend</h3>
          <ul style={{color:'var(--muted)'}}>
            <li>Actionable talks from founders & engineers</li>
            <li>Hands-on workshops</li>
            <li>Curated networking</li>
          </ul>
        </div>
      </section>

      <section className="card" style={{marginBottom:18}}>
        <h2 style={{marginTop:0}}>Tickets</h2>
        <TicketCards />
      </section>

      <section className="card" style={{marginTop:18}}>
        <h3 style={{marginTop:0}}>Sponsors</h3>
        <SponsorRow />
      </section>

      <StickyCTA />
    </div>
  )
}
