import React from 'react'
import '../styles/Footer.css'

export default function Footer(){
  return (
    <footer className="footer">
      <div>Roots2FarmFresh — Connecting farms to families, fresh from the roots.</div>
      <div className="small">Payments: Cash on Delivery · Google Pay · PhonePe</div>
      <div style={{marginTop:8}}>© {new Date().getFullYear()} R2FF — Built for community</div>
    </footer>
  )
}
