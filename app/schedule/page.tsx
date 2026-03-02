import { schedule } from '../../src/data/schedule'

export default function SchedulePage(){
  return (
    <div className="container">
      <h1>Schedule</h1>
      <div className="card">
        {schedule.map(s => (
          <div key={s.time} style={{display:'flex',justifyContent:'space-between',padding:'8px 0'}}>
            <div style={{color:'var(--muted)'}}>{s.time}</div>
            <div>{s.title}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
