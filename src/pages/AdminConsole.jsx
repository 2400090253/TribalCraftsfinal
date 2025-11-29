import { useData } from '../context/DataContext.jsx'

export default function AdminConsole(){
  const { products, updateProduct, deleteProduct } = useData()

  const toggle = (p, key)=> updateProduct({...p, [key]: !p[key]})
  const approveAll = ()=> products.forEach(p=> { if(p.approved===false) updateProduct({...p, approved:true}) })

  return (
    <main className="container">
      <h1>Admin Console</h1>
      <p className="muted">Approve/feature/hide products, manage promotions (mock).</p>
      <div className="row">
        <button className="btn" onClick={approveAll}>Approve pending</button>
      </div>
      <div className="spacer"></div>
      <div className="card pad">
        {products?.map(p=> (
          <div key={p.id} className="row" style={{alignItems:'center',justifyContent:'space-between',borderBottom:'1px solid #eee',padding:'10px 0'}}>
            <div className="row" style={{alignItems:'center'}}>
              <img src={p.image} alt="" width="64" height="64" style={{borderRadius:8,objectFit:'cover'}}/>
              <div style={{marginLeft:10}}>
                <strong>{p.name}</strong>
                <div className="muted" style={{fontSize:12}}>{p.category} • {p.artisan}</div>
              </div>
            </div>
            <div className="pilltabs" role="group" aria-label={`Admin controls for ${p.name}`}>
              <button className={p.approved? 'active':''} onClick={()=>toggle(p,'approved')}>{p.approved? 'Approved' : 'Pending'}</button>
              <button className={p.featured? 'active':''} onClick={()=>toggle(p,'featured')}>{p.featured? 'Featured' : 'Feature'}</button>
              <button className={!p.hidden? 'active':''} onClick={()=>toggle(p,'hidden')}>{p.hidden? 'Hidden' : 'Visible'}</button>
              <button onClick={()=>deleteProduct(p.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
