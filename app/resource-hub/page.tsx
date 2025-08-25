'use client'

import { useState, useEffect } from 'react'
import { Package, Truck, Wrench, DollarSign, Calendar, CheckCircle, Plus, Edit, Trash2 } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

export default function ResourceHub() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
      const [equipment, setEquipment] = useState<any[]>([])
  const [inventory, setInventory] = useState<any[]>([])
  const [stats, setStats] = useState<any>({})
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newItem, setNewItem] = useState({ name: '', quantity: 0, unit: 'kg', threshold: 0 })

  useEffect(() => {
    fetchResources()
  }, [])

  const fetchResources = async () => {
    try {
      const response = await fetch('/api/resources')
      const data = await response.json()
      setEquipment(data.equipment)
      setInventory(data.inventory)
      setStats(data.stats)
    } catch (error) {
      console.error('Failed to fetch resources:', error)
    } finally {
      setLoading(false)
    }
  }

  const addInventoryItem = async () => {
    try {
      await fetch('/api/resources/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem)
      })
      setShowAddModal(false)
      setNewItem({ name: '', quantity: 0, unit: 'kg', threshold: 0 })
      fetchResources()
    } catch (error) {
      console.error('Failed to add item:', error)
    }
  }

  const updateQuantity = async (id: number, quantity: number) => {
    try {
      await fetch('/api/resources/inventory', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, quantity })
      })
      fetchResources()
    } catch (error) {
      console.error('Failed to update quantity:', error)
    }
  }

  const deleteItem = async (id: number) => {
    try {
      await fetch(`/api/resources/inventory?id=${id}`, { method: 'DELETE' })
      fetchResources()
    } catch (error) {
      console.error('Failed to delete item:', error)
    }
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    const today = new Date()
    const diffTime = date.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays < 0) return 'Overdue'
    if (diffDays === 0) return 'Today'
    if (diffDays === 1) return 'Tomorrow'
    return `${diffDays} days`
  }

  if (loading) {
    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Navbar onMenuButtonClick={() => setSidebarOpen(true)} />
          <main className="flex-1 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onMenuButtonClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Resource Hub</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="card flex items-center">
                <div className="rounded-full bg-blue-100 p-3 mr-4">
                  <Truck className="h-6 w-6 text-blue-700" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Equipment</p>
                  <p className="text-xl font-bold">{stats.totalEquipment || 0}</p>
                  <p className="text-sm text-gray-600">{stats.activeEquipment || 0} Active</p>
                </div>
              </div>

              <div className="card flex items-center">
                <div className="rounded-full bg-green-100 p-3 mr-4">
                  <Package className="h-6 w-6 text-green-700" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Inventory Items</p>
                  <p className="text-xl font-bold">{stats.totalInventory || 0}</p>
                  <p className="text-sm text-gray-600">{stats.lowStockItems || 0} Low Stock</p>
                </div>
              </div>

              <div className="card flex items-center">
                <div className="rounded-full bg-orange-100 p-3 mr-4">
                  <Wrench className="h-6 w-6 text-orange-700" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Maintenance</p>
                  <p className="text-xl font-bold">{stats.maintenanceDue || 0}</p>
                  <p className="text-sm text-gray-600">Due Soon</p>
                </div>
              </div>

              <div className="card flex items-center">
                <div className="rounded-full bg-purple-100 p-3 mr-4">
                  <DollarSign className="h-6 w-6 text-purple-700" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Monthly Cost</p>
                  <p className="text-xl font-bold">₹45,000</p>
                  <p className="text-sm text-gray-600">-8% vs last month</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="card">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Equipment Status</h2>
                <div className="space-y-3">
                  {equipment.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                      <div className="flex items-center">
                        <Truck className="h-5 w-5 text-gray-600 mr-3" />
                        <div>
                          <p className="font-medium text-gray-800">{item.name}</p>
                          <p className="text-sm text-gray-600">Condition: {item.condition}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          item.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {item.status}
                        </span>
                        <p className={`text-xs mt-1 ${
                          item.maintenance_status === 'Due Soon' ? 'text-red-600 font-medium' : 'text-gray-500'
                        }`}>
                          Next: {formatDate(item.next_maintenance_date)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-gray-800">Inventory Management</h2>
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="btn-primary text-sm py-1 px-3 flex items-center"
                  >
                    <Plus className="h-4 w-4 mr-1" /> Add Item
                  </button>
                </div>
                <div className="space-y-3">
                  {inventory.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                      <div className="flex items-center">
                        <Package className="h-5 w-5 text-gray-600 mr-3" />
                        <div>
                          <p className="font-medium text-gray-800">{item.name}</p>
                          <p className="text-sm text-gray-600">{item.quantity} {item.unit}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="text-right">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            item.status === 'In Stock' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {item.status}
                          </span>
                          <p className="text-xs text-gray-500 mt-1">Threshold: {item.threshold} {item.unit}</p>
                        </div>
                        <div className="flex space-x-1">
                          <button
                            onClick={() => {
                              const newQty = prompt('Enter new quantity:', item.quantity.toString())
                              if (newQty) updateQuantity(item.id, parseFloat(newQty))
                            }}
                            className="p-1 text-blue-600 hover:bg-blue-100 rounded"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm('Delete this item?')) deleteItem(item.id)
                            }}
                            className="p-1 text-red-600 hover:bg-red-100 rounded"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="card">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Tasks</h2>
              <div className="space-y-3">
                <div className="flex items-center p-3 bg-yellow-50 rounded-md">
                  <Calendar className="h-5 w-5 text-yellow-600 mr-3" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">Sprayer Maintenance</p>
                    <p className="text-sm text-gray-600">Scheduled for next week - Check nozzles and calibration</p>
                  </div>
                  <button 
                    className="btn-outline text-sm py-1 px-3"
                    onClick={() => alert('Scheduling maintenance...')}
                  >
                    Schedule
                  </button>
                </div>
                <div className="flex items-center p-3 bg-red-50 rounded-md">
                  <Package className="h-5 w-5 text-red-600 mr-3" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">Reorder Fertilizer</p>
                    <p className="text-sm text-gray-600">NPK fertilizer running low - Reorder 500kg</p>
                  </div>
                  <button 
                    className="btn-primary text-sm py-1 px-3"
                    onClick={() => alert('Ordering fertilizer...')}
                  >
                    Order Now
                  </button>
                </div>
              </div>
            </div>

            {showAddModal && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg p-6 w-96">
                  <h3 className="text-lg font-semibold mb-4">Add Inventory Item</h3>
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Item name"
                      value={newItem.name}
                      onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                      className="w-full p-2 border rounded"
                    />
                    <input
                      type="number"
                      placeholder="Quantity"
                      value={newItem.quantity}
                      onChange={(e) => setNewItem({...newItem, quantity: parseFloat(e.target.value)})}
                      className="w-full p-2 border rounded"
                    />
                    <select
                      value={newItem.unit}
                      onChange={(e) => setNewItem({...newItem, unit: e.target.value})}
                      className="w-full p-2 border rounded"
                    >
                      <option value="kg">kg</option>
                      <option value="L">L</option>
                      <option value="pcs">pcs</option>
                    </select>
                    <input
                      type="number"
                      placeholder="Low stock threshold"
                      value={newItem.threshold}
                      onChange={(e) => setNewItem({...newItem, threshold: parseFloat(e.target.value)})}
                      className="w-full p-2 border rounded"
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
                      onClick={addInventoryItem}
                      className="px-4 py-2 bg-blue-600 text-gray-800 rounded hover:bg-blue-700"
                    >
                      Add Item
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}