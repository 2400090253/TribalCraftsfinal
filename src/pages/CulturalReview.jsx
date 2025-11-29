import { useData } from '../context/DataContext.jsx'

export default function CulturalReview(){
  const { products, updateProduct } = useData()
  const pending = (products||[]).filter(p=> p.approved===false)

  const act = (p, ok)=> updateProduct({...p, approved: ok})

  return (
    <main className="container">
      <h1>Cultural Authenticity Review</h1>
      <p className="muted">Approve or reject product authenticity with notes (mock).</p>
      <div className="card pad">
        {pending.map(p=> (
          <div key={p.id} className="row" style={{justifyContent:'space-between',alignItems:'center',borderBottom:'1px solid #eee',padding:'10px 0'}}>
            <div className="row" style={{alignItems:'center'}}>
              <img src={p.image} alt="" width="64" height="64" style={{borderRadius:8,objectFit:'cover'}}/>
              <div style={{marginLeft:10}}>
                <strong>{p.name}</strong>
                <div className="muted" style={{fontSize:12}}>{p.category} • {p.artisan}</div>
                <div style={{maxWidth:520}}>{p.description}</div>
              </div>
            </div>
            <div className="row" style={{gap:8}}>
              <button className="btn ghost" onClick={()=>act(p,true)}>Approve</button>
              <button className="btn ghost" onClick={()=>act(p,false)}>Reject</button>
            </div>
          </div>
        ))}
        {pending.length===0 && <p>Nothing pending. 🎉</p>}
      </div>
    </main>
  )
}
