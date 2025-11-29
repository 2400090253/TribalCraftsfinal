import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const CartCtx = createContext()

export function CartProvider({children}){
  const [cart, setCart] = useLocalStorage('tc_cart', [])
  const add = (item)=>{
    setCart(prev=>{
      const idx = prev.findIndex(p=>p.id===item.id)
      if(idx>-1){
        const cp=[...prev]; cp[idx].qty += item.qty || 1; return cp
      }
      return [...prev, {...item, qty: item.qty || 1}]
    })
  }
  const remove = (id)=> setCart(prev=> prev.filter(p=>p.id!==id))
  const updateQty = (id,qty)=> setCart(prev=> prev.map(p=> p.id===id? {...p, qty:Math.max(1,qty)}:p))
  const clear = ()=> setCart([])
  const totals = useMemo(()=>{
    const subtotal = cart.reduce((s,i)=> s + i.price * i.qty, 0)
    return { items: cart.length, subtotal, tax: +(subtotal*0.05).toFixed(2), total: +(subtotal*1.05).toFixed(2) }
  },[cart])
  return <CartCtx.Provider value={{cart, add, remove, updateQty, clear, totals}}>{children}</CartCtx.Provider>
}
export const useCart = ()=> useContext(CartCtx)
