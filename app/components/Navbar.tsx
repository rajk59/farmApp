'use client'

import { useState } from 'react'
import { Bell, Settings, Search, Menu, User, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

interface NavbarProps {
  onMenuButtonClick: () => void
}

const Navbar: React.FC<NavbarProps> = ({ onMenuButtonClick }) => {
  const [showDropdown, setShowDropdown] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearchResults, setShowSearchResults] = useState(false)
  const { logout } = useAuth()
  
  const searchResults = [
    { type: 'page', title: 'Farm Connect', description: 'Connect with other farmers', url: '/farm-connect' },
    { type: 'page', title: 'Climate Monitor', description: 'Weather and climate data', url: '/climate-monitor' },
    { type: 'page', title: 'Crop Insights', description: 'Analytics and crop data', url: '/crop-insights' },
    { type: 'page', title: 'Resource Hub', description: 'Manage farm resources', url: '/resource-hub' },
    { type: 'page', title: 'Smart Assistant', description: 'AI farming assistant', url: '/smart-assistant' },
    { type: 'feature', title: 'Weather Alerts', description: 'Get weather notifications', url: '/climate-monitor' },
    { type: 'feature', title: 'Equipment Tracking', description: 'Track farm equipment', url: '/resource-hub' },
    { type: 'feature', title: 'Crop Analysis', description: 'Analyze crop performance', url: '/crop-insights' }
  ]
  
  const filteredResults = searchQuery.trim() 
    ? searchResults.filter(item => 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : []
    
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (filteredResults.length > 0) {
      window.location.href = filteredResults[0].url
      setSearchQuery('')
      setShowSearchResults(false)
    }
  }
    
  const notifications = [
    { id: 1, type: 'weather', title: 'Weather Alert', message: 'Heavy rain expected tomorrow', time: '2 min ago', unread: true },
    { id: 2, type: 'maintenance', title: 'Maintenance Due', message: 'Sprayer maintenance due in 3 days', time: '1 hour ago', unread: true },
    { id: 3, type: 'inventory', title: 'Low Stock Alert', message: 'Fertilizer (NPK) running low', time: '3 hours ago', unread: false },
    { id: 4, type: 'system', title: 'System Update', message: 'New features available in dashboard', time: '1 day ago', unread: false }
  ]
  
  const unreadCount = notifications.filter(n => n.unread).length
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center md:hidden">
          <button
            type="button"
            className="text-gray-500 hover:text-gray-600 focus:outline-none"
            onClick={onMenuButtonClick}
          >
            <Menu size={24} />
          </button>
        </div>
        
        <div className="max-w-lg w-full lg:max-w-xs hidden md:block">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-500" />
            </div>
            <form onSubmit={handleSearch}>
              <input
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setShowSearchResults(e.target.value.trim().length > 0)
                }}
                onFocus={() => setShowSearchResults(searchQuery.trim().length > 0)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md bg-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                placeholder="Search pages, features..."
                type="search"
              />
            </form>
            {showSearchResults && filteredResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-64 overflow-y-auto">
                {filteredResults.map((result, index) => (
                  <a
                    key={index}
                    href={result.url}
                    className="block px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                    onClick={() => {
                      setSearchQuery('')
                      setShowSearchResults(false)
                    }}
                  >
                    <div className="flex items-center">
                      <div className={`w-2 h-2 rounded-full mr-3 ${
                        result.type === 'page' ? 'bg-blue-500' : 'bg-green-500'
                      }`}></div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">{result.title}</p>
                        <p className="text-xs text-gray-600">{result.description}</p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            )}
            {showSearchResults && filteredResults.length === 0 && searchQuery.trim() && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 p-4">
                <p className="text-sm text-gray-600">No results found for "{searchQuery}"</p>
              </div>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <button 
              className="text-gray-500 hover:text-gray-700 focus:outline-none relative"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-gray-800 text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg py-1 z-50 max-h-96 overflow-y-auto">
                <div className="px-4 py-2 border-b border-gray-200">
                  <h3 className="text-sm font-semibold text-gray-800">Notifications</h3>
                </div>
                {notifications.map((notification) => (
                  <div key={notification.id} className={`px-4 py-3 hover:bg-gray-50 border-b border-gray-100 ${
                    notification.unread ? 'bg-blue-50' : ''
                  }`}>
                    <div className="flex items-start">
                      <div className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 mr-3 ${
                        notification.type === 'weather' ? 'bg-blue-500' :
                        notification.type === 'maintenance' ? 'bg-orange-500' :
                        notification.type === 'inventory' ? 'bg-red-500' : 'bg-green-500'
                      }`}></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-800">{notification.title}</p>
                        <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                        <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                      </div>
                      {notification.unread && (
                        <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      )}
                    </div>
                  </div>
                ))}
                <div className="px-4 py-2 border-t border-gray-200">
                  <button className="text-sm text-blue-600 hover:text-blue-700 w-full text-center">
                    View All Notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <button 
              className="flex items-center text-sm focus:outline-none"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <div className="h-8 w-8 rounded-full bg-emerald-600 flex items-center justify-center text-gray-800">
                <User size={18} />
              </div>
            </button>
            {showDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                <a
                  href="/profile"
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setShowDropdown(false)}
                >
                  <User size={16} className="mr-2" />
                  My Profile
                </a>
                <button
                  onClick={() => {
                    logout()
                    setShowDropdown(false)
                  }}
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                >
                  <LogOut size={16} className="mr-2" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar