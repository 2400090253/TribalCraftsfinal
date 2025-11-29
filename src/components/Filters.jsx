import { useMemo, useState } from 'react'
import { useDebounce } from '../hooks/useDebounce.js'

export default function Filters({products, onChange}){
  const categories = useMemo(()=> Array.from(new Set(products.map(p=>p.category))), [products])
  const [q,setQ] = useState('')
  const [cat,setCat] = useState('All')
  const [max,setMax] = useState('')
  const dq = useDebounce(q, 250)

  // Call onChange when filters change (debounced for q)
  useMemo(()=>{
    onChange({ q: dq, category: cat, maxPrice: max })
  }, [dq,cat,max])

  return (
    <div className="row">
      <label className="sr-only" htmlFor="search">Search</label>
      <input id="search" className="input" placeholder="Search products..." value={q} onChange={e=>setQ(e.target.value)} aria-label="Search products"/>
      <select aria-label="Filter by category" value={cat} onChange={e=>setCat(e.target.value)}>
        <option>All</option>
        {categories.map(c=> <option key={c}>{c}</option>)}
      </select>
      <input className="input" type="number" min="0" placeholder="Max price" value={max} onChange={e=>setMax(e.target.value)} aria-label="Max price"/>
    </div>
  )
}
