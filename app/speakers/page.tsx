import { speakers } from '../../src/data/speakers'

export default function SpeakersPage(){
  return (
    <div className="container">
      <h1>Speakers</h1>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12}}>
        {speakers.map(s => (
          <div key={s.id} className="card">
            <strong>{s.name}</strong>
            <div style={{color:'var(--muted)'}}>{s.title}</div>
            <p style={{color:'var(--muted)'}}>{s.bio}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
