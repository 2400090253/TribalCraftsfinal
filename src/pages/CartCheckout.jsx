import { useCart } from '../context/CartContext.jsx'

export default function CartCheckout(){
  const { cart, updateQty, remove, clear, totals } = useCart()
  return (
    <main className="container">
      <h1>Cart & Checkout</h1>
      {cart.length===0? <p>Your cart is empty.</p> : (
        <div className="grid">
          <div className="col-8 card pad">
            {cart.map(item=> (
              <div key={item.id} className="row" style={{alignItems:'center',justifyContent:'space-between',borderBottom:'1px solid #eee',padding:'10px 0'}}>
                <div className="row" style={{alignItems:'center'}}>
                  <img src={item.image} alt="" width="64" height="64" style={{borderRadius:8,objectFit:'cover'}}/>
                  <div style={{marginLeft:10}}>
                    <div><strong>{item.name}</strong></div>
                    <div className="muted">₹{item.price}</div>
                  </div>
                </div>
                <input className="input" style={{width:80}} type="number" min="1" value={item.qty} onChange={e=>updateQty(item.id, +e.target.value)}/>
                <button className="btn ghost" onClick={()=>remove(item.id)} aria-label={`Remove ${item.name}`}>Remove</button>
              </div>
            ))}
            <div className="row" style={{justifyContent:'flex-end',gap:8,marginTop:10}}>
              <button className="btn ghost" onClick={clear}>Clear cart</button>
            </div>
          </div>
          <div className="col-4 card pad">
            <h3>Summary</h3>
            <div className="row" style={{justifyContent:'space-between'}}><span>Subtotal</span><strong>₹{totals.subtotal.toFixed(2)}</strong></div>
            <div className="row" style={{justifyContent:'space-between'}}><span>Tax (5%)</span><strong>₹{totals.tax.toFixed(2)}</strong></div>
            <div className="row" style={{justifyContent:'space-between'}}><span>Total</span><strong>₹{totals.total.toFixed(2)}</strong></div>
            <div className="spacer"></div>
            <button className="btn secondary" onClick={()=> alert('Order confirmed! (mock)')}>Place Order</button>
          </div>
        </div>
      )}
    </main>
  )
}
