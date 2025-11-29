import { Link } from 'react-router-dom'

export default function ProductCard({p}){
  return (
    <article className="card" style={{overflow:'hidden'}} aria-label={p.name}>
      <Link to={`/product/${p.id}`}>
        <img src={p.image} alt={p.name} style={{width:'100%',height:200,objectFit:'cover'}}/>
      </Link>
      <div className="pad">
        <div className="row" style={{justifyContent:'space-between'}}>
          <h3 style={{margin:'6px 0'}}>{p.name}</h3>
          {p.featured && <span className="badge" title="Featured">Featured</span>}
        </div>
        <div className="muted" style={{fontSize:14}}>{p.category} • {p.artisan}</div>
        <div className="row" style={{justifyContent:'space-between',alignItems:'center'}}>
          <strong>₹{p.price}</strong>
          <Link to={`/product/${p.id}`} className="btn" aria-label={`View ${p.name}`}>View</Link>
        </div>
      </div>
    </article>
  )
}
