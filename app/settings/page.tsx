'use client'

import { useState } from 'react'
import { User, Bell, Shield, Globe, Moon, Sun, Save, Key, Mail, Phone, HelpCircle, MessageCircle } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

export default function Settings() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
    const [language, setLanguage] = useState('English')
  const [notifications, setNotifications] = useState({
    weather: true,
    maintenance: true,
    inventory: false
  })
  const [profile, setProfile] = useState({
    name: 'Farm Owner',
    email: 'far***@farmtech.com',
    phone: '+91 987***3210',
    location: 'Pune, Maharashtra'
  })
  const [passwordForm, setPasswordForm] = useState({
    current: '',
    new: '',
    confirm: ''
  })

  const handleSave = () => {
    alert('Settings saved successfully!')
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onMenuButtonClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">⚙️ Settings</h1>

            {/* Profile Settings */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center mb-4">
                <User className="h-5 w-5 text-blue-600 mr-2" />
                <h2 className="text-lg font-semibold">Profile Settings</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                    className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                    className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                    placeholder="Click to edit email"
                  />
                </div>
                <div>
                  <label className="block font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile({...profile, phone: e.target.value})}
                    className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                    placeholder="Click to edit phone"
                  />
                </div>
                <div>
                  <label className="block font-medium text-gray-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={profile.location}
                    onChange={(e) => setProfile({...profile, location: e.target.value})}
                    className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Notification Settings */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center mb-4">
                <Bell className="h-5 w-5 text-green-600 mr-2" />
                <h2 className="text-lg font-semibold">Notification Preferences</h2>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span>Weather Alerts</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.weather}
                      onChange={(e) => setNotifications({...notifications, weather: e.target.checked})}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between">
                  <span>Maintenance Reminders</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.maintenance}
                      onChange={(e) => setNotifications({...notifications, maintenance: e.target.checked})}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between">
                  <span>Inventory Low Stock</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.inventory}
                      onChange={(e) => setNotifications({...notifications, inventory: e.target.checked})}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

              </div>
            </div>

            {/* Language Settings */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center mb-4">
                <Globe className="h-5 w-5 text-purple-600 mr-2" />
                <h2 className="text-lg font-semibold">Language Preference</h2>
              </div>
              <div>
                <label className="block font-medium text-gray-700 mb-2">Select Language</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                >
                  <option value="English">English</option>
                  <option value="Hindi">हिंदी (Hindi)</option>
                  <option value="Marathi">मराठी (Marathi)</option>
                </select>
              </div>
            </div>

            

            {/* Security Settings */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center mb-4">
                <Shield className="h-5 w-5 text-red-600 mr-2" />
                <h2 className="text-lg font-semibold">Security</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium mb-3">Change Password</h3>
                  <div className="space-y-3">
                    <input
                      type="password"
                      placeholder="Current Password"
                      value={passwordForm.current}
                      onChange={(e) => setPasswordForm({...passwordForm, current: e.target.value})}
                      className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="password"
                      placeholder="New Password"
                      value={passwordForm.new}
                      onChange={(e) => setPasswordForm({...passwordForm, new: e.target.value})}
                      className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="password"
                      placeholder="Confirm New Password"
                      value={passwordForm.confirm}
                      onChange={(e) => setPasswordForm({...passwordForm, confirm: e.target.value})}
                      className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      onClick={() => {
                        if (passwordForm.new === passwordForm.confirm) {
                          alert('Password updated successfully!')
                          setPasswordForm({current: '', new: '', confirm: ''})
                        } else {
                          alert('New passwords do not match!')
                        }
                      }}
                      className="px-4 py-2 bg-red-600 text-gray-800 rounded hover:bg-red-700"
                    >
                      Update Password
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Help & Support */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center mb-4">
                <HelpCircle className="h-5 w-5 text-green-600 mr-2" />
                <h2 className="text-lg font-semibold">Help & Support</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium mb-2">Contact Information</h3>
                  <div className="space-y-2 text-gray-600">
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 mr-2" />
                      <span>support@farmtech.com</span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-2" />
                      <span>+91 1800-123-4567</span>
                    </div>
                    <div className="flex items-center">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      <span>Live Chat: Available 9 AM - 6 PM</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Frequently Asked Questions</h3>
                  <div className="space-y-2">
                    <details className="border rounded p-2">
                      <summary className="cursor-pointer font-medium">How do I add new farmers?</summary>
                      <p className="mt-2 text-gray-600">Go to Farm Connect tab and click "Add Farmer" button to add new farmer profiles.</p>
                    </details>
                    <details className="border rounded p-2">
                      <summary className="cursor-pointer font-medium">How do I check weather alerts?</summary>
                      <p className="mt-2 text-gray-600">Visit the Climate Monitor tab to view real-time weather data and alerts.</p>
                    </details>
                    <details className="border rounded p-2">
                      <summary className="cursor-pointer font-medium">How do I manage inventory?</summary>
                      <p className="mt-2 text-gray-600">Use the Resource Hub tab to add, update, and track your farm inventory items.</p>
                    </details>
                  </div>
                </div>
              </div>
            </div>


            <div className="flex justify-end">
              <button
                onClick={handleSave}
                className="flex items-center px-6 py-2 bg-blue-600 text-gray-800 rounded hover:bg-blue-700"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}