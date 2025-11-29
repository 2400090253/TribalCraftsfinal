import { useMemo, useState } from 'react'
import { useData } from '../context/DataContext.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Filters from '../components/Filters.jsx'

export default function Catalog(){
  const { products, loading, error } = useData()
  const [filters,setFilters] = useState({})
  const filtered = useMemo(()=>{
    let list = products||[]
    if(filters.q){
      const q = filters.q.toLowerCase()
      list = list.filter(p=> (p.name+p.description+p.category+p.artisan).toLowerCase().includes(q))
    }
    if(filters.category && filters.category !== 'All'){
      list = list.filter(p=> p.category===filters.category)
    }
    if(filters.maxPrice){
      const m = parseFloat(filters.maxPrice)
      if(!isNaN(m)) list = list.filter(p=> p.price<=m)
    }
    return list
  },[products,filters])

  return (
    <main className="container">
      <h1>Catalog</h1>
      <p className="muted">Browse, filter and discover.</p>
      {loading && <p>Loading products…</p>}
      {error && <p role="alert">{error}</p>}
      {products && <Filters products={products} onChange={setFilters}/>}
      <div className="spacer"></div>
      <div className="grid">
        {filtered.map(p=> <div key={p.id} className="col-4"><ProductCard p={p}/></div>)}
      </div>
      {!loading && filtered.length===0 && <p>No products match your filters.</p>}
    </main>
  )
}
