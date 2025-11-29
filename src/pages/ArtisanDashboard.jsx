import { nanoid } from 'nanoid'
import { useState } from 'react'
import { useData } from '../context/DataContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const empty = { id:'', name:'', price:'', category:'Baskets', image:'/mock/images/basket.jpg', description:'', artisan:'', approved:false, featured:false }

export default function ArtisanDashboard(){
  const { products, addProduct, updateProduct, deleteProduct } = useData()
  const { role } = useAuth()
  const myName = role==='Admin' ? 'Admin' : 'Artisan A'
  const myItems = (products||[]).filter(p=> p.artisan===myName)

  const [form,setForm] = useState({...empty, artisan: myName})
  const [editing,setEditing] = useState(false)

  const submit = (e)=>{
    e.preventDefault()
    if(editing){
      updateProduct({...form, price: +form.price})
    }else{
      addProduct({ ...form, id: nanoid(6), price: +form.price })
    }
    setForm({...empty, artisan: myName})
    setEditing(false)
  }
  const edit = (p)=>{
    setForm(p); setEditing(true)
  }

  return (
    <main className="container">
      <h1>Artisan Dashboard</h1>
      <p className="muted">Create, edit or delete your listings (mock only). Items need cultural approval.</p>
      <div className="grid">
        <div className="col-6 card pad">
          <h3>{editing? 'Edit Listing' : 'New Listing'}</h3>
          <form onSubmit={submit} className="row" style={{gap:10}}>
            <input className="input" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/>
            <input className="input" placeholder="Price" type="number" min="1" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} required/>
            <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>
              <option>Baskets</option><option>Textiles</option><option>Jewellery</option><option>Woodcraft</option><option>Pottery</option>
            </select>
            <input className="input" placeholder="Image URL" value={form.image} onChange={e=>setForm({...form,image:e.target.value})} aria-label="Image URL"/>
            <textarea className="input" rows="4" placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}></textarea>
            <button className="btn" type="submit">{editing? 'Update' : 'Create'}</button>
          </form>
        </div>
        <div className="col-6 card pad">
          <h3>My Listings</h3>
          {myItems.map(p=> (
            <div key={p.id} className="row" style={{alignItems:'center',justifyContent:'space-between',borderBottom:'1px solid #eee',padding:'8px 0'}}>
              <div className="row" style={{alignItems:'center'}}>
                <img src={p.image} alt="" width="56" height="56" style={{borderRadius:8,objectFit:'cover'}}/>
                <div style={{marginLeft:10}}>
                  <strong>{p.name}</strong>
                  <div className="muted" style={{fontSize:12}}>₹{p.price} • {p.category} {p.approved? '• Approved' : '• Pending'}</div>
                </div>
              </div>
              <div className="row">
                <button className="btn ghost" onClick={()=>edit(p)}>Edit</button>
                <button className="btn ghost" onClick={()=>deleteProduct(p.id)}>Delete</button>
              </div>
            </div>
          ))}
          {myItems.length===0 && <p>No listings yet.</p>}
        </div>
      </div>
    </main>
  )
}
