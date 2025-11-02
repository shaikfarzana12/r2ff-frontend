import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Farmers from './pages/Farmers'
import ShopFresh from './pages/ShopFresh'
import Impact from './pages/Impact'
import Contact from './pages/Contact'
import Auth from './pages/Auth'
import Warehouse from './pages/Warehouse'

export default function App() {
  return (
    <div className="app-root">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/farmers" element={<Farmers />} />
          <Route path="/shop" element={<ShopFresh />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/warehouse" element={<Warehouse />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
