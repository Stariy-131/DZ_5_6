import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { RegisterPage } from './pages/RegisterPage'
import { LoginPage } from './pages/LoginPage'
import { useAuthStore } from './store/auth.store'
import { UserPage } from './pages/UserPage'
import { Resume } from './pages/resume'
import { Example } from './store/Example'
import { ProductPage } from './pages/ProductPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { Cart } from './pages/Cart'

export function App() {
  const { isAuth } = useAuthStore()
  return (
    <>
      <h1 style={{color: "white", marginTop: 50}}>Привет, мир!</h1>

      <BrowserRouter>
        <Routes>
          <Route 
            path="/register" 
            element={<RegisterPage />} 
          />
          <Route 
            path="/login" 
            element={<LoginPage />} 
          />
          <Route 
            path='/user' 
            element={<UserPage />} 
          />
          <Route 
            path='/products'
            element={<ProductPage />}
          />
          <Route 
            path="/products/:id"
            element= {<ProductDetailPage />}
          />
          <Route
            path='/cart'
            element= {<Cart />}
          />
          <Route 
            path="/"
            // element={isAuth ? <h1>Da Da</h1> : <Navigate to={"/login"} />} // - классная версия
            element={isAuth ? <Example /> : <Navigate to={"/login"} />}
          />
        </Routes>
      </BrowserRouter>
    </>

  )
}
