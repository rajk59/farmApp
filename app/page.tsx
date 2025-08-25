'use client'

import { useState } from 'react'
import { useAuth } from './context/AuthContext'
import Login from './components/Login'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
    const { isAuthenticated, login } = useAuth()

  const handleLogin = (email: string, password: string) => {
    return login(email, password)
  }

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />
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