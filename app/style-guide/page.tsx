import Stepper from '../../src/components/ui/Stepper'
import Input from '../../src/components/ui/Input'
import Countdown from '../../src/components/ui/Countdown'

export default function StyleGuide(){
  return (
    <div className="container">
      <h1>Style Guide</h1>
      <section className="card">
        <h3>Components</h3>
        <div style={{marginTop:8}}><Stepper steps={['One','Two','Three']} current={1} /></div>
        <div style={{marginTop:12}}><Input label="Example input" placeholder="Type here"/></div>
      </section>

      <section className="card" style={{marginTop:12}}>
        <h3>Tokens</h3>
        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          <div style={{width:80,height:40,background:'var(--accent)',borderRadius:6}}></div>
          <div style={{width:80,height:40,background:'var(--panel)',borderRadius:6}}></div>
        </div>
      </section>

      <section className="card" style={{marginTop:12}}>
        <h3>Countdown</h3>
        <Countdown date={new Date(Date.now()+1000*60*60*26).toISOString()} />
      </section>
    </div>
  )
}
