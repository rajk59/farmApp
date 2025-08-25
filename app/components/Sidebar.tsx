'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Home, 
  Users, 
  Cloud, 
  BarChart3, 
  Package, 
  Bot, 
  Settings, 
  X, 
  Tractor,
  User
} from 'lucide-react'

interface SidebarProps {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const pathname = usePathname()
    
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <Home size={20} /> },
    { name: 'Farm Connect', path: '/farm-connect', icon: <Users size={20} /> },
    { name: 'Climate Monitor', path: '/climate-monitor', icon: <Cloud size={20} /> },
    { name: 'Crop Insights', path: '/crop-insights', icon: <BarChart3 size={20} /> },
    { name: 'Resource Hub', path: '/resource-hub', icon: <Package size={20} /> },
    { name: 'Smart Assistant', path: '/smart-assistant', icon: <Bot size={20} /> },
  ]

  return (
    <>
      {/* Mobile sidebar backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black bg-opacity-50 transition-opacity md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div 
        className="fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:inset-auto md:h-screen ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }"
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <div className="flex items-center">
            <Tractor className="h-8 w-8 text-emerald-600" />
            <div className="ml-2">
              <span className="text-xl font-bold text-emerald-600">FarmTech Pro</span>
              <p className="text-xs text-gray-500">AgriTech Solutions</p>
            </div>
          </div>
          <button 
            className="md:hidden text-gray-500 hover:text-gray-600 focus:outline-none" 
            onClick={() => setIsOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

        <nav className="mt-5 px-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.path}
              className={`flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                pathname === item.path
                  ? 'bg-emerald-50 text-emerald-700' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <span className="mr-3">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full border-t border-gray-200 p-4 space-y-1">
          <Link
            href="/profile"
            className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-50 hover:text-gray-900"
          >
            <User size={20} className="mr-3" />
            Profile
          </Link>
          <Link
            href="/settings"
            className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-50 hover:text-gray-900"
          >
            <Settings size={20} className="mr-3" />
            Settings
          </Link>
        </div>
      </div>
    </>
  )
}

export default Sidebar