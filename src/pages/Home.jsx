import { Link } from 'react-router-dom'
import { useData } from '../context/DataContext.jsx'
import ProductCard from '../components/ProductCard.jsx'

export default function Home(){
  const { products, loading, error } = useData()
  const featured = (products||[]).filter(p=>p.featured).slice(0,3)
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1>Authentic Tribal Handicrafts</h1>
          <p className="muted">Discover handmade art rooted in indigenous culture. Every purchase supports artisan livelihoods.</p>
          <div className="spacer"></div>
          <Link to="/catalog" className="btn secondary">Browse Catalog</Link>
        </div>
      </section>
      <section className="container">
        <h2>Featured</h2>
        {loading && <p>Loading featured…</p>}
        {error && <p role="alert">{error}</p>}
        <div className="grid">
          {featured.map(p=> <div key={p.id} className="col-4"><ProductCard p={p}/></div>)}
        </div>
      </section>
    </main>
  )
}
