'use client'

import { useState } from 'react'
import { useAuth } from './context/AuthContext'
import Login from './components/Login'
import Register from './components/Register' 
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  // This state tracks whether to show the Login form or the Register form
  const [isRegistering, setIsRegistering] = useState(false) 
  const { isAuthenticated, login } = useAuth()

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex flex-col items-center justify-center p-4">
        {isRegistering ? (
          <Register 
            onRegister={() => setIsRegistering(false)} 
            onBackToLogin={() => setIsRegistering(false)} 
          />
        ) : (
          <Login 
            onLogin={login} 
            onShowRegister={() => setIsRegistering(true)} 
          />
        )}
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onMenuButtonClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <Dashboard farmerId={1} />
        </main>
      </div>
    </div>
  )
}