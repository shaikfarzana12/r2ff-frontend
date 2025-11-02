import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/Navbar.css'

export default function Navbar(){
  return (
    <header className="navbar">
      <div className="brand">
        <div className="logo-circle">R2</div>
        <div className="title">
          <div>Roots2FarmFresh</div>
          <div style={{fontSize:12,opacity:0.9}}>Connecting farms to families</div>
        </div>
      </div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/farmers">Farmers</Link>
        <Link to="/shop">Shop Fresh</Link>
        <Link to="/impact">Impact</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/auth">Register/Login</Link>
      </nav>
    </header>
  )
}
