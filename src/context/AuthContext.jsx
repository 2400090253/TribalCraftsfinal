import { createContext, useContext, useEffect, useState } from 'react'

const AuthCtx = createContext()

const defaultUser = ()=>{
  try{
    const raw = localStorage.getItem('tc_user')
    if(raw) return JSON.parse(raw)
  }catch(e){}
  return { name:'Guest', role:'Customer', isAuthenticated:false }
}

export function AuthProvider({children}){
  const [user,setUser] = useState(defaultUser)

  useEffect(()=>{
    try{
      localStorage.setItem('tc_user', JSON.stringify(user))
    }catch(e){}
  },[user])

  const login = (name, role)=>{
    setUser({ name: name || 'Guest', role, isAuthenticated:true })
  }

  const logout = ()=>{
    setUser({ name:'Guest', role:'Customer', isAuthenticated:false })
  }

  return (
    <AuthCtx.Provider value={{ user, role:user.role, isAuthenticated:user.isAuthenticated, login, logout }}>
      {children}
    </AuthCtx.Provider>
  )
}

export const useAuth = ()=> useContext(AuthCtx)