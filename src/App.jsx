import { Routes, Route, NavLink, Navigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Catalog from './pages/Catalog.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import CartCheckout from './pages/CartCheckout.jsx'
import ArtisanDashboard from './pages/ArtisanDashboard.jsx'
import AdminConsole from './pages/AdminConsole.jsx'
import CulturalReview from './pages/CulturalReview.jsx'
import About from './pages/About.jsx'
import Login from './pages/Login.jsx'
import { CartProvider, useCart } from './context/CartContext.jsx'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import { DataProvider } from './context/DataContext.jsx'

function Navbar(){
  const { user, role, isAuthenticated, logout } = useAuth()
  const { totals } = useCart()
  return (
    <header className="nav" aria-label="Primary navigation">
      <div className="nav-inner container">
        <div className="brand">
          <div className="brand-badge" aria-hidden>TC</div>
          <span>TribalCrafts</span>
        </div>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/catalog">Catalog</NavLink>
          <NavLink to="/cart">Cart</NavLink>
          <NavLink to="/artisan">Artisan</NavLink>
          <NavLink to="/admin">Admin</NavLink>
          <NavLink to="/review">Cultural Review</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/login">Login</NavLink>
        </nav>
        <div className="toolbar">
          <div className="cart-pill" aria-label="Items in cart">
            <span>Cart</span>
            <span className="cart-pill-count">{totals.items}</span>
          </div>
          <span className="tag" aria-live="polite">
            {isAuthenticated ? `Hi, ${user.name} (${role})` : 'Guest'}
          </span>
          {isAuthenticated && (
            <button className="btn ghost" type="button" onClick={logout}>
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

function ProtectedRoute({ roles, children }){
  const { role, isAuthenticated } = useAuth()
  if(!isAuthenticated){
    return <Navigate to="/login" replace />
  }
  if(roles && !roles.includes(role)){
    return <Navigate to="/" replace />
  }
  return children
}

export default function App(){
  return (
    <AuthProvider>
      <DataProvider>
        <CartProvider>
          <Navbar/>
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/catalog" element={<Catalog/>}/>
            <Route path="/product/:id" element={<ProductDetail/>}/>
            <Route path="/cart" element={<CartCheckout/>}/>
            <Route path="/artisan" element={
              <ProtectedRoute roles={['Artisan','Admin']}><ArtisanDashboard/></ProtectedRoute>
            }/>
            <Route path="/admin" element={
              <ProtectedRoute roles={['Admin']}><AdminConsole/></ProtectedRoute>
            }/>
            <Route path="/review" element={
              <ProtectedRoute roles={['CulturalConsultant','Admin']}><CulturalReview/></ProtectedRoute>
            }/>
            <Route path="/about" element={<About/>}/>
            <Route path="/login" element={<Login/>}/>
          </Routes>
          <footer>
            <div className="container">© 2025 TribalCrafts. Built for demo purposes. Images and data are placeholders.</div>
          </footer>
        </CartProvider>
      </DataProvider>
    </AuthProvider>
  )
}
