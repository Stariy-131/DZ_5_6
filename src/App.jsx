import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { RegisterPage } from './pages/RegisterPage'
import { LoginPage } from './pages/LoginPage'
import { useAuthStore } from './store/auth.store'
import { UserPage } from './pages/UserPage'

export function App() {
  const { isAuth } = useAuthStore()
  return (
    <>
      <h1 style={{color: "white", marginTop: 50}}>Привет, мир!</h1>

      <BrowserRouter>
        <Routes>
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route 
            path="/"
            // element={isAuth ? <h1>Da Da</h1> : <Navigate to={"/login"} />} // - классная версия
            element={isAuth ? <UserPage /> : <Navigate to={"/login"} />}
          />
        </Routes>
      </BrowserRouter>
    </>

  )
}
