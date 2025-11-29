import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const roles = [
  { value:'Customer', label:'Customer – browse & purchase' },
  { value:'Artisan', label:'Artisan – manage own listings' },
  { value:'Admin', label:'Admin – manage platform' },
  { value:'CulturalConsultant', label:'Cultural Consultant – review authenticity' },
]

export default function Login(){
  const { login } = useAuth()
  const [name,setName] = useState('')
  const [role,setRole] = useState('Customer')
  const [error,setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e)=>{
    e.preventDefault()
    if(!name.trim()){
      setError('Please enter your name.')
      return
    }
    setError('')
    login(name.trim(), role)
    // Redirect based on role
    if(role === 'Artisan') navigate('/artisan')
    else if(role === 'Admin') navigate('/admin')
    else if(role === 'CulturalConsultant') navigate('/review')
    else navigate('/')
  }

  return (
    <main>
      <section className="section">
        <div className="container" style={{maxWidth:480}}>
          <h1>Login</h1>
          <p className="muted">Choose your role to explore the TribalCrafts demo experience.</p>
          <form onSubmit={handleSubmit} style={{marginTop:16}}>
            <div style={{marginBottom:12}}>
              <label htmlFor="name">Name</label>
              <input
                id="name"
                className="input"
                placeholder="Enter your name"
                value={name}
                onChange={e=>setName(e.target.value)}
              />
            </div>
            <div style={{marginBottom:12}}>
              <label htmlFor="role">Role</label>
              <select
                id="role"
                className="input"
                value={role}
                onChange={e=>setRole(e.target.value)}
              >
                {roles.map(r=>(
                  <option key={r.value} value={r.value}>{r.label}</option>
                ))}
              </select>
            </div>
            {error && <p className="muted" style={{color:'#b91c1c',fontSize:12}}>{error}</p>}
            <div style={{marginTop:10,display:'flex',gap:8,alignItems:'center'}}>
              <button type="submit" className="btn">Login</button>
            </div>
          </form>
        </div>
      </section>
    </main>
  )
}