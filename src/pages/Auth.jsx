import React, {useState} from 'react'
import '../styles/Pages.css'

export default function Auth(){
  const [mode,setMode] = useState('login')
  const [form,setForm] = useState({email:'',password:'',role:'customer'})
  function update(e){ setForm({...form, [e.target.name]: e.target.value}) }
  function submit(e){ e.preventDefault(); alert(`${mode} (demo) — wire to backend auth`); console.log(form) }

  return (
    <div style={{maxWidth:900, margin:'0 auto'}}>
      <h2 style={{color:'var(--r2ff-green)'}}>{mode === 'login' ? 'Login' : 'Register'}</h2>

      <div style={{display:'flex', gap:16, marginTop:12, flexWrap:'wrap'}}>
        <div className="card" style={{flex:1}}>
          <form className="form" onSubmit={submit}>
            <input className="input" name="email" placeholder="Email or phone" value={form.email} onChange={update}/>
            <input className="input" name="password" placeholder="Password" type="password" value={form.password} onChange={update}/>
            <select name="role" value={form.role} onChange={update} className="input">
              <option value="customer">Customer</option>
              <option value="farmer">Farmer</option>
            </select>
            <div style={{display:'flex', gap:8}}>
              <button className="btn" type="submit">{mode === 'login' ? 'Login' : 'Register'}</button>
              <button type="button" className="btn secondary" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
                {mode === 'login' ? 'Switch to Register' : 'Switch to Login'}
              </button>
            </div>
          </form>
        </div>

        <div className="card" style={{flex:1}}>
          <h4>Why join R2FF?</h4>
          <ul className="small-muted">
            <li>Farmers: fair prices and support</li>
            <li>Customers: fresh, traceable produce</li>
            <li>Community: 10% donated to those in need</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
