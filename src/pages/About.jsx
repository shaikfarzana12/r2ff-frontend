import React from 'react'
import '../styles/Pages.css'

export default function About(){
  return (
    <div>
      <h2 style={{color:'var(--r2ff-green)'}}>About Roots2FarmFresh</h2>
      <p className="small-muted">R2FF is a community-driven platform built to ensure fair value for farmers and fresh, traceable produce for families. Our mission: "Connecting farms to families, fresh from the roots."</p>

      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginTop:16}}>
        <div className="card">
          <h4>Transparent Pricing</h4>
          <p className="small-muted">We show pricing breakdowns so farmers and customers both see where the money goes.</p>
        </div>
        <div className="card">
          <h4>Quality & Safety</h4>
          <p className="small-muted">Partner warehouses perform checks — freshness guaranteed.</p>
        </div>
      </div>
    </div>
  )
}
