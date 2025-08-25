import fs from 'fs'
import path from 'path'

const dataPath = path.join(process.cwd(), 'data')
const equipmentFile = path.join(dataPath, 'equipment.json')
const inventoryFile = path.join(dataPath, 'inventory.json')

// Ensure data directory exists
if (!fs.existsSync(dataPath)) {
  fs.mkdirSync(dataPath, { recursive: true })
}

// Initialize default data
const defaultEquipment = [
  { id: 1, name: 'Tractor', condition: 'Good', status: 'Active', next_maintenance_date: '2024-12-30' },
  { id: 2, name: 'Harvester', condition: 'Fair', status: 'Maintenance', next_maintenance_date: '2024-12-20' },
  { id: 3, name: 'Irrigation System', condition: 'Excellent', status: 'Active', next_maintenance_date: '2025-01-15' },
  { id: 4, name: 'Sprayer', condition: 'Good', status: 'Active', next_maintenance_date: '2024-12-25' }
]

const defaultInventory = [
  { id: 1, name: 'Seeds (Wheat)', quantity: 500, unit: 'kg', threshold: 200, status: 'In Stock' },
  { id: 2, name: 'Fertilizer (NPK)', quantity: 180, unit: 'kg', threshold: 250, status: 'Low Stock' },
  { id: 3, name: 'Pesticide', quantity: 50, unit: 'L', threshold: 20, status: 'In Stock' },
  { id: 4, name: 'Fuel (Diesel)', quantity: 1000, unit: 'L', threshold: 200, status: 'In Stock' }
]

// Initialize files if they don't exist
if (!fs.existsSync(equipmentFile)) {
  fs.writeFileSync(equipmentFile, JSON.stringify(defaultEquipment, null, 2))
}
if (!fs.existsSync(inventoryFile)) {
  fs.writeFileSync(inventoryFile, JSON.stringify(defaultInventory, null, 2))
}

const readJSON = (file: string) => {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch {
    return []
  }
}

const writeJSON = (file: string, data: any) => {
  fs.writeFileSync(file, JSON.stringify(data, null, 2))
}

export const resourceDB = {
  getEquipment: () => {
    const equipment = readJSON(equipmentFile)
    return equipment.map((item: any) => ({
      ...item,
      maintenance_status: new Date(item.next_maintenance_date) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) ? 'Due Soon' : 'Normal'
    }))
  },

  updateEquipmentMaintenance: (id: number, date: string) => {
    const equipment = readJSON(equipmentFile)
    const index = equipment.findIndex((item: any) => item.id === id)
    if (index !== -1) {
      equipment[index].next_maintenance_date = date
      writeJSON(equipmentFile, equipment)
    }
  },

  getInventory: () => {
    return readJSON(inventoryFile)
  },

  addInventoryItem: (name: string, quantity: number, unit: string, threshold: number) => {
    const inventory = readJSON(inventoryFile)
    const newId = Math.max(...inventory.map((item: any) => item.id), 0) + 1
    const status = quantity <= threshold ? 'Low Stock' : 'In Stock'
    inventory.push({ id: newId, name, quantity, unit, threshold, status })
    writeJSON(inventoryFile, inventory)
  },

  updateInventoryQuantity: (id: number, quantity: number) => {
    const inventory = readJSON(inventoryFile)
    const index = inventory.findIndex((item: any) => item.id === id)
    if (index !== -1) {
      const status = quantity <= inventory[index].threshold ? 'Low Stock' : 'In Stock'
      inventory[index].quantity = quantity
      inventory[index].status = status
      writeJSON(inventoryFile, inventory)
    }
  },

  deleteInventoryItem: (id: number) => {
    const inventory = readJSON(inventoryFile)
    const filtered = inventory.filter((item: any) => item.id !== id)
    writeJSON(inventoryFile, filtered)
  },

  getMaintenanceDue: () => {
    return resourceDB.getEquipment()
  }
}