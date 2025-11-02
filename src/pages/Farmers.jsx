import React, { useState } from 'react'
import '../styles/Pages.css'

export default function Farmers(){
  const [form, setForm] = useState({name:'', farmName:'', phone:'', crops:''})
  function update(e){ setForm({...form, [e.target.name]: e.target.value}) }
  function submit(e){ e.preventDefault(); alert('Demo: form captured. Wire to backend /api/farmers'); console.log(form) }

  return (
    <div>
      <h2 style={{color:'var(--r2ff-green)'}}>Farmer Portal</h2>
      <p className="small-muted">Register, upload harvested crops and sell directly to R2FF to earn fair profits.</p>

      <div style={{display:'flex', gap:16, marginTop:16, flexWrap:'wrap'}}>
        <div className="card" style={{flex:1, minWidth:280}}>
          <h3>Register as Farmer</h3>
          <form className="form" onSubmit={submit}>
            <input className="input" name="name" placeholder="Full name" value={form.name} onChange={update} />
            <input className="input" name="farmName" placeholder="Farm name" value={form.farmName} onChange={update} />
            <input className="input" name="phone" placeholder="Phone / WhatsApp" value={form.phone} onChange={update} />
            <textarea className="input" name="crops" placeholder="Crops you grow" value={form.crops} onChange={update}></textarea>
            <div style={{display:'flex', gap:8}}>
              <button className="btn" type="submit">Register</button>
              <button className="btn secondary" type="button" onClick={() => alert('Upload Harvest — demo')}>Upload Harvest</button>
            </div>
          </form>
        </div>

        <div className="card" style={{flex:'1 1 320px'}}>
          <h3>How it works</h3>
          <ul>
            <li>1. Register and verify KYC</li>
            <li>2. Upload harvest (photos, qty)</li>
            <li>3. Schedule pickup — receive payment fairly</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
