
import React from 'react'
import '../styles/Pages.css'

export default function Warehouse(){
  const inventory = [
    {name:'Potato', qty:1200, storage:'Cold Room A'},
    {name:'Tomato', qty:800, storage:'Cold Room B'},
    {name:'Spinach', qty:200, storage:'Shelf C'}
  ]
  const salesToday = [{item:'Potato', sold:120},{item:'Tomato', sold:90}]

  return (
    <div>
      <h2 style={{color:'var(--r2ff-green)'}}>R2FF Warehouse Dashboard</h2>
      <p className="small-muted">Mock dashboard — connect with backend to show live inventory & daily sales.</p>

      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginTop:12}}>
        <div className="card">
          <h4>Inventory</h4>
          <ul>
            {inventory.map(i => <li key={i.name} style={{display:'flex',justifyContent:'space-between',padding:'8px 0'}}><span>{i.name} — {i.storage}</span><strong>{i.qty} kg</strong></li>)}
          </ul>
        </div>

        <div className="card">
          <h4>Daily Sales</h4>
          <ul>
            {salesToday.map(s => <li key={s.item} style={{display:'flex',justifyContent:'space-between',padding:'8px 0'}}><span>{s.item}</span><strong>{s.sold} orders</strong></li>)}
          </ul>
        </div>
      </div>

      <div className="grid-3" style={{marginTop:18}}>
        <div className="stat-card card"><div className="stat-big">5400</div><div className="small-muted">Meals Donated</div></div>
        <div className="stat-card card"><div className="stat-big">7200 kg</div><div className="small-muted">Food Saved</div></div>
        <div className="stat-card card"><div className="stat-big">380</div><div className="small-muted">Farmers Supported</div></div>
      </div>
    </div>
  )
}
