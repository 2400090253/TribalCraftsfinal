import { createContext, useContext, useEffect, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const DataCtx = createContext()

export function DataProvider({ children }){
  const [products, setProducts] = useLocalStorage('tc_products', null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // API integration – fetch products from mock JSON file
  useEffect(() => {
    if (products && Array.isArray(products)) return
    setLoading(true)
    setError(null)
    fetch('/mock/products.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load products')
        return res.json()
      })
      .then(data => {
        setProducts(data)
        setError(null)
      })
      .catch(err => {
        console.error('Error fetching products:', err)
        setError('Unable to load products. Please try again.')
      })
      .finally(() => setLoading(false))
  }, [products, setProducts])

  const updateProduct = (id, payload) => {
    setProducts(prev => (prev || []).map(p => p.id === id ? { ...p, ...payload } : p))
  }

  const addProduct = (p) => {
    setProducts(prev => [p, ...(prev || [])])
  }

  const deleteProduct = (id) => {
    setProducts(prev => (prev || []).filter(p => p.id !== id))
  }

  return (
    <DataCtx.Provider value={{ products, setProducts, updateProduct, addProduct, deleteProduct, loading, error }}>
      {children}
    </DataCtx.Provider>
  )
}

export const useData = () => useContext(DataCtx)