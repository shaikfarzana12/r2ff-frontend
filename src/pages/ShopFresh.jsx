import React from 'react'
import '../styles/Pages.css'

const sample = Array.from({length:6}).map((_,i)=>({
  id:i, name:`Fresh Veg ${i+1}`, price:30 + i*15,
  img: 'https://images.unsplash.com/photo-1547516508-e910fd9e6b7f?w=900&q=60'
}))

export default function ShopFresh(){
  return (
    <div>
      <h2 style={{color:'var(--r2ff-green)'}}>Shop Fresh</h2>
      <p className="small-muted">Browse fresh produce from partner farms & our warehouse. Payment: Cash on Delivery, Google Pay, PhonePe.</p>

      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:16, marginTop:16}}>
        {sample.map(p=>(
          <div key={p.id} className="card product-card">
            <img src={p.img} alt={p.name}/>
            <div className="meta">
              <div>
                <div style={{fontWeight:700}}>{p.name}</div>
                <div className="small-muted">Partner farm</div>
              </div>
              <div style={{fontWeight:800}}>₹{p.price}</div>
            </div>
            <div style={{display:'flex', gap:8, marginTop:12}}>
              <button className="btn" onClick={()=>alert('Order placed (demo)')}>Buy Now</button>
              <button className="btn secondary" onClick={()=>alert('View details (demo)')}>Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
