'use client'

import { useState, useEffect } from 'react'
import { Search, Users, Phone, MapPin, Plus, Trash2, X, MessageCircle } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

interface Farmer {
  id: number
  name: string
  location: string
  crops: string[]
  experience: string
  specialty: string
  contact: string
  email: string
  farmingMethod: string
}

export default function FarmConnect() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
      const [farmers, setFarmers] = useState<Farmer[]>([])
  const [filteredFarmers, setFilteredFarmers] = useState<Farmer[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [showConnectModal, setShowConnectModal] = useState(false)
  const [selectedFarmer, setSelectedFarmer] = useState<Farmer | null>(null)
  const [newFarmer, setNewFarmer] = useState({
    name: '', location: '', farmingMethod: 'Traditional', crops: '', contact: '', email: '', experience: '', specialty: ''
  })

  useEffect(() => {
    fetchFarmers()
  }, [])

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredFarmers(farmers)
    } else {
      const filtered = farmers.filter(farmer =>
        farmer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        farmer.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        farmer.crops.some(crop => crop.toLowerCase().includes(searchQuery.toLowerCase())) ||
        farmer.farmingMethod.toLowerCase().includes(searchQuery.toLowerCase())
      )
      setFilteredFarmers(filtered)
    }
  }, [searchQuery, farmers])

  const fetchFarmers = async () => {
    try {
      const response = await fetch('/api/farmers')
      const farmersData = await response.json()
      setFarmers(farmersData)
      setFilteredFarmers(farmersData)
    } catch (error) {
      console.error('Failed to fetch farmers:', error)
    } finally {
      setLoading(false)
    }
  }

  const addFarmer = async () => {
    try {
      const farmerData = {
        ...newFarmer,
        crops: newFarmer.crops.split(',').map(crop => crop.trim()).filter(crop => crop)
      }
      await fetch('/api/farmers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(farmerData)
      })
      setShowAddModal(false)
      setNewFarmer({ name: '', location: '', farmingMethod: 'Traditional', crops: '', contact: '', email: '', experience: '', specialty: '' })
      fetchFarmers()
    } catch (error) {
      console.error('Failed to add farmer:', error)
    }
  }

  const deleteFarmer = async (id: number) => {
    try {
      await fetch(`/api/farmers?id=${id}`, { method: 'DELETE' })
      fetchFarmers()
    } catch (error) {
      console.error('Failed to delete farmer:', error)
    }
  }

  const connectWithFarmer = (farmer: Farmer) => {
    setSelectedFarmer(farmer)
    setShowConnectModal(true)
  }

  const openWhatsApp = (contact: string, name: string) => {
    const message = `Hi ${name}, I found your profile on FarmTech Pro and would like to connect with you regarding farming collaboration.`
    const whatsappUrl = `https://wa.me/${contact.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const openEmail = (email: string, name: string) => {
    const subject = 'Farm Collaboration - FarmTech Pro'
    const body = `Hi ${name},\n\nI found your profile on FarmTech Pro and would like to connect with you regarding farming collaboration.\n\nBest regards`
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.open(mailtoUrl)
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onMenuButtonClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <h1 className="text-2xl font-bold text-gray-800">🤝 Farm Connect</h1>
              <div className="flex space-x-2 mt-2 md:mt-0">
                <button 
                  className="btn-outline"
                  onClick={() => setShowAddModal(true)}
                >
                  <Plus size={18} className="mr-2 inline" />
                  Add Farmer
                </button>
                <button 
                  className="btn-primary"
                  onClick={() => alert('My Network feature coming soon!')}
                >
                  <Users size={18} className="mr-2 inline" />
                  My Network ({farmers.length})
                </button>
              </div>
            </div>

            <div className="relative">
              <Search size={18} className="absolute left-3 top-2.5 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Search by name, location, or crop..."
              />
            </div>

            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="text-gray-500">Loading farmers...</div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredFarmers.map((farmer) => (
                    <div key={farmer.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-semibold text-gray-800">{farmer.name}</h3>
                        <button
                          onClick={() => {
                            if (confirm('Delete this farmer?')) deleteFarmer(farmer.id)
                          }}
                          className="p-1 text-red-600 hover:bg-red-100 rounded"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="flex items-center text-sm text-gray-500 mb-1">
                        <MapPin size={14} className="mr-1" />
                        <span>{farmer.location}</span>
                      </div>
                      <div className="text-sm text-blue-600 mb-2">{farmer.farmingMethod} • {farmer.experience}</div>
                      <p className="text-sm text-gray-600 mb-3">{farmer.specialty}</p>
                      <div className="mb-4">
                        <p className="text-sm font-medium text-gray-700 mb-1">Crops:</p>
                        <div className="flex flex-wrap gap-1">
                          {farmer.crops.map((crop, index) => (
                            <span key={index} className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-green-100 text-green-800">
                              {crop}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button 
                          className="flex-1 btn-primary text-sm py-2"
                          onClick={() => connectWithFarmer(farmer)}
                        >
                          <Phone size={14} className="mr-1 inline" />
                          Connect
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                
                {filteredFarmers.length === 0 && !loading && (
                  <div className="text-center py-12">
                    <Users className="mx-auto h-12 w-12 text-gray-500" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No farmers found</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {searchQuery ? 'Try adjusting your search terms.' : 'Get started by adding a farmer.'}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Add Farmer Modal */}
          {showAddModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Add New Farmer</h3>
                  <button onClick={() => setShowAddModal(false)}>
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Name"
                    value={newFarmer.name}
                    onChange={(e) => setNewFarmer({...newFarmer, name: e.target.value})}
                    className="w-full p-2 border rounded"
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={newFarmer.location}
                    onChange={(e) => setNewFarmer({...newFarmer, location: e.target.value})}
                    className="w-full p-2 border rounded"
                  />
                  <select
                    value={newFarmer.farmingMethod}
                    onChange={(e) => setNewFarmer({...newFarmer, farmingMethod: e.target.value})}
                    className="w-full p-2 border rounded"
                  >
                    <option value="Traditional">Traditional</option>
                    <option value="Organic">Organic</option>
                    <option value="Hydroponic">Hydroponic</option>
                    <option value="Conventional">Conventional</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Crops (comma separated)"
                    value={newFarmer.crops}
                    onChange={(e) => setNewFarmer({...newFarmer, crops: e.target.value})}
                    className="w-full p-2 border rounded"
                  />
                  <input
                    type="text"
                    placeholder="Contact Number"
                    value={newFarmer.contact}
                    onChange={(e) => setNewFarmer({...newFarmer, contact: e.target.value})}
                    className="w-full p-2 border rounded"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={newFarmer.email}
                    onChange={(e) => setNewFarmer({...newFarmer, email: e.target.value})}
                    className="w-full p-2 border rounded"
                  />
                  <input
                    type="text"
                    placeholder="Experience (e.g., 10 years)"
                    value={newFarmer.experience}
                    onChange={(e) => setNewFarmer({...newFarmer, experience: e.target.value})}
                    className="w-full p-2 border rounded"
                  />
                  <textarea
                    placeholder="Specialty/Description"
                    value={newFarmer.specialty}
                    onChange={(e) => setNewFarmer({...newFarmer, specialty: e.target.value})}
                    className="w-full p-2 border rounded h-20"
                  />
                </div>
                <div className="flex justify-end space-x-2 mt-6">
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 text-gray-600 border rounded hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={addFarmer}
                    className="px-4 py-2 bg-blue-600 text-gray-800 rounded hover:bg-blue-700"
                  >
                    Add Farmer
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Connect Modal */}
          {showConnectModal && selectedFarmer && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg p-6 w-full max-w-md">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Connect with {selectedFarmer.name}</h3>
                  <button onClick={() => setShowConnectModal(false)}>
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 text-gray-500 mr-2" />
                    <span className="text-sm">{selectedFarmer.location}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 text-gray-500 mr-2" />
                    <span className="text-sm">{selectedFarmer.contact}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <strong>Specialty:</strong> {selectedFarmer.specialty}
                  </div>
                  <div className="text-sm text-gray-600">
                    <strong>Crops:</strong> {selectedFarmer.crops.join(', ')}
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      openWhatsApp(selectedFarmer.contact, selectedFarmer.name)
                      setShowConnectModal(false)
                    }}
                    className="flex-1 bg-green-600 text-gray-800 py-2 px-4 rounded hover:bg-green-700 flex items-center justify-center"
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    WhatsApp
                  </button>
                  <button
                    onClick={() => {
                      openEmail(selectedFarmer.email, selectedFarmer.name)
                      setShowConnectModal(false)
                    }}
                    className="flex-1 bg-blue-600 text-gray-800 py-2 px-4 rounded hover:bg-blue-700 flex items-center justify-center"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Email
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}