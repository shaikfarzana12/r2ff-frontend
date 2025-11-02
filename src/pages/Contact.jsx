import React, {useState} from 'react'
import '../styles/Pages.css'

export default function Contact(){
  const [f,setF] = useState({name:'',email:'',message:''})
  function update(e){ setF({...f,[e.target.name]: e.target.value}) }
  function submit(e){ e.preventDefault(); alert('Message sent (demo). Wire to backend /api/contact'); console.log(f) }

  return (
    <div>
      <h2 style={{color:'var(--r2ff-green)'}}>Contact Us</h2>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginTop:12}}>
        <div className="card">
          <h4>Get in touch</h4>
          <p className="small-muted">Email: hello@r2ff.example · Phone: +91 98765 43210</p>
        </div>
        <div className="card">
          <h4>Send a message</h4>
          <form className="form" onSubmit={submit}>
            <input className="input" name="name" placeholder="Name" value={f.name} onChange={update}/>
            <input className="input" name="email" placeholder="Email" value={f.email} onChange={update}/>
            <textarea className="input" name="message" placeholder="Message" value={f.message} onChange={update}/>
            <button className="btn" type="submit">Send</button>
          </form>
        </div>
      </div>
    </div>
  )
}
