import React from "react"
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import LoginPage from "./pages/Login-Page"
import LandingPage from "./pages/Landing-Page.jsx"
import RegistrasiPage from "./pages/Registrasi-Page.jsx"
import MoviesListPage from "./pages/MoviesList-Page.jsx"
import Navbar from "./components/Navbar.jsx"
import DetailPage from './pages/DetailPage.jsx'
import OrderPage from './pages/OrderPage.jsx'
import Footer from "./components/Footer.jsx"
import PaymentPage from "./pages/Payment.jsx"
import ProfilePage from "./pages/ProfilePage.jsx"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth routes (without layout) */}
        <Route path="/registrasi" element={<RegistrasiPage />} />
        <Route path="/login" element={<LoginPage />} />
        
        {/* Main app routes (with layout) */}
        <Route element={<LandingLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/movies" element={<MoviesListPage />} />
          <Route path="/detail/:id" element={<DetailPage />} />
          <Route path="/order/:id" element={<OrderPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          
          {/* 404 fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

function LandingLayout() {
  return (
    <div className="overflow-hidden">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  )
}

// Optional: Simple 404 component
function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-8">Page Not Found</p>
      <a 
        href="/" 
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Back to Home
      </a>
    </div>
  )
}

export default App