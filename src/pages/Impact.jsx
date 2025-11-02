import React from 'react'
import '../styles/Pages.css'

export default function Impact(){
  const stats = { mealsDonated:5400, foodSaved:7200, farmers:380 }
  return (
    <div>
      <h2 style={{color:'var(--r2ff-green)'}}>Sustainability Impact</h2>
      <p className="small-muted">We reduce food waste and support vulnerable communities by donating 10% of product value.</p>

      <div className="grid-3" style={{marginTop:16}}>
        <div className="card center"><div className="stat-big">{stats.mealsDonated}</div><div className="small-muted">Meals Donated</div></div>
        <div className="card center"><div className="stat-big">{stats.foodSaved} kg</div><div className="small-muted">Food Saved</div></div>
        <div className="card center"><div className="stat-big">{stats.farmers}</div><div className="small-muted">Farmers Supported</div></div>
      </div>

      <div className="card" style={{marginTop:16}}>
        <h4>How we reduce food waste</h4>
        <p className="small-muted">By coordinating harvest, warehousing, and demand forecasting, R2FF redirects surplus produce to partner NGOs and creates timely sales channels.</p>
      </div>
    </div>
  )
}
