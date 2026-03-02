export default function ConfirmationPage(){
  return (
    <div className="container">
      <div className="card" style={{textAlign:'center',padding:36}}>
        <div style={{fontSize:56,color:'var(--accent)'}}>✓</div>
        <h1>Payment Successful</h1>
        <p style={{color:'var(--muted)'}}>Thanks — your ticket is reserved. An email confirmation was sent.</p>
        <div style={{marginTop:14}}>
          <a href="/" style={{color:'var(--muted)'}}>Back to home</a>
        </div>
      </div>
    </div>
  )
}
