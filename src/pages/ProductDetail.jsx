import { useParams } from 'react-router-dom'
import { useData } from '../context/DataContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useState } from 'react'

export default function ProductDetail(){
  const { id } = useParams()
  const { products } = useData()
  const { add } = useCart()
  const [qty,setQty] = useState(1)
  const p = (products||[]).find(x=> String(x.id)===id)
  if(!p) return <main className="container"><p>Product not found.</p></main>
  return (
    <main className="container">
      <div className="grid">
        <div className="col-6 card">
          <img src={p.image} alt={p.name} style={{width:'100%',height:420,objectFit:'cover',borderRadius:'18px'}}/>
        </div>
        <div className="col-6 card pad">
          <h1>{p.name}</h1>
          <div className="muted">{p.category} • by {p.artisan}</div>
          <div className="spacer"></div>
          <p>{p.description}</p>
          <strong style={{fontSize:22}}>₹{p.price}</strong>
          <div className="row" style={{alignItems:'center',justifyContent:'space-between'}}>
            <label aria-label="Quantity">
              Qty: <input className="input" style={{width:100}} type="number" min="1" value={qty} onChange={e=>setQty(+e.target.value)}/>
            </label>
            <button className="btn" onClick={()=> add({id:p.id, name:p.name, price:p.price, image:p.image, qty})}>Add to Cart</button>
          </div>
          {p.approved===false && <p className="muted">Awaiting authenticity review.</p>}
        </div>
      </div>
    </main>
  )
}
