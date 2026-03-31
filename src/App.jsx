import React from 'react'
import AppRoutes from './routes/AppRoutes'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { useLocation } from 'react-router-dom'

const noLayoutPages = ['/login', '/register']

export default function App() {
  const location = useLocation()
  const hideLayout = noLayoutPages.includes(location.pathname)

  return (
    <>
      {!hideLayout && <Navbar />}
      <main style={{ minHeight: '80vh' }}>
        <AppRoutes />
      </main>
      {!hideLayout && <Footer />}
    </>
  )
}