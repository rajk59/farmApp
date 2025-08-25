import fs from 'fs'
import path from 'path'

const dataPath = path.join(process.cwd(), 'data')
const farmersFile = path.join(dataPath, 'farmers.json')

// Ensure data directory exists
if (!fs.existsSync(dataPath)) {
  fs.mkdirSync(dataPath, { recursive: true })
}

// Initialize default farmers data
const defaultFarmers = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    location: 'Pune, Maharashtra',
    farmingMethod: 'Organic',
    crops: ['Rice', 'Wheat', 'Sugarcane'],
    contact: '+91 9876543210',
    email: 'rajesh.kumar@email.com',
    experience: '15 years',
    specialty: 'Organic rice farming specialist with sustainable practices'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    location: 'Nashik, Maharashtra',
    farmingMethod: 'Traditional',
    crops: ['Grapes', 'Onions', 'Tomatoes'],
    contact: '+91 9876543211',
    email: 'priya.sharma@email.com',
    experience: '12 years',
    specialty: 'Grape cultivation and wine production expert'
  },
  {
    id: 3,
    name: 'Amit Patel',
    location: 'Ahmedabad, Gujarat',
    farmingMethod: 'Hydroponic',
    crops: ['Lettuce', 'Spinach', 'Herbs'],
    contact: '+91 9876543212',
    email: 'amit.patel@email.com',
    experience: '8 years',
    specialty: 'Modern hydroponic farming and urban agriculture'
  },
  {
    id: 4,
    name: 'Sunita Devi',
    location: 'Jaipur, Rajasthan',
    farmingMethod: 'Traditional',
    crops: ['Cotton', 'Mustard', 'Bajra'],
    contact: '+91 9876543213',
    email: 'sunita.devi@email.com',
    experience: '20 years',
    specialty: 'Desert farming techniques and drought-resistant crops'
  },
  {
    id: 5,
    name: 'Kiran Singh',
    location: 'Ludhiana, Punjab',
    farmingMethod: 'Conventional',
    crops: ['Wheat', 'Rice', 'Maize'],
    contact: '+91 9876543214',
    email: 'kiran.singh@email.com',
    experience: '18 years',
    specialty: 'High-yield grain production and modern machinery'
  }
]

// Initialize file if it doesn't exist
if (!fs.existsSync(farmersFile)) {
  fs.writeFileSync(farmersFile, JSON.stringify(defaultFarmers, null, 2))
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

export const farmConnectDB = {
  getFarmers: () => {
    return readJSON(farmersFile)
  },

  searchFarmers: (query: string) => {
    const farmers = readJSON(farmersFile)
    const searchTerm = query.toLowerCase()
    return farmers.filter((farmer: any) =>
      farmer.name.toLowerCase().includes(searchTerm) ||
      farmer.location.toLowerCase().includes(searchTerm) ||
      farmer.crops.some((crop: string) => crop.toLowerCase().includes(searchTerm)) ||
      farmer.farmingMethod.toLowerCase().includes(searchTerm)
    )
  },

  addFarmer: (farmer: any) => {
    const farmers = readJSON(farmersFile)
    const newId = Math.max(...farmers.map((f: any) => f.id), 0) + 1
    const newFarmer = { id: newId, ...farmer }
    farmers.push(newFarmer)
    writeJSON(farmersFile, farmers)
    return newFarmer
  },

  updateFarmer: (id: number, updates: any) => {
    const farmers = readJSON(farmersFile)
    const index = farmers.findIndex((f: any) => f.id === id)
    if (index !== -1) {
      farmers[index] = { ...farmers[index], ...updates }
      writeJSON(farmersFile, farmers)
      return farmers[index]
    }
    return null
  },

  deleteFarmer: (id: number) => {
    const farmers = readJSON(farmersFile)
    const filtered = farmers.filter((f: any) => f.id !== id)
    writeJSON(farmersFile, filtered)
    return filtered.length < farmers.length
  },

  getFarmerById: (id: number) => {
    const farmers = readJSON(farmersFile)
    return farmers.find((f: any) => f.id === id)
  }
}