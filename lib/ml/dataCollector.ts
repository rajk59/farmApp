// Data Collection & Storage System
export interface FarmData {
  farmerId: number
  cropType: string
  soilMoisture: number
  waterUsage: number
  fertilizerUsage: number
  laborCost: number
  equipmentHours: number
  energyUsage: number
  temperature: number
  humidity: number
  rainfall: number
  actualYield?: number
  timestamp: Date
}

export class DataCollector {
  private farmData: FarmData[] = []
  
  // Collect farmer input data
  collectFarmInput(data: Partial<FarmData>): FarmData {
    const farmEntry: FarmData = {
      farmerId: data.farmerId || 1,
      cropType: data.cropType || 'wheat',
      soilMoisture: data.soilMoisture || 50,
      waterUsage: data.waterUsage || 100,
      fertilizerUsage: data.fertilizerUsage || 50,
      laborCost: data.laborCost || 5000,
      equipmentHours: data.equipmentHours || 20,
      energyUsage: data.energyUsage || 150,
      temperature: data.temperature || 25,
      humidity: data.humidity || 60,
      rainfall: data.rainfall || 10,
      actualYield: data.actualYield,
      timestamp: new Date()
    }
    
    this.farmData.push(farmEntry)
    return farmEntry
  }
  
  // Get weather data from API
  async getWeatherData(location: string = 'Pune'): Promise<{temp: number, humidity: number, rainfall: number}> {
    try {
      // Simulate weather API call
      return {
        temp: 20 + Math.random() * 15,
        humidity: 40 + Math.random() * 40,
        rainfall: Math.random() * 20
      }
    } catch (error) {
      return { temp: 25, humidity: 60, rainfall: 10 }
    }
  }
  
  // Generate historical training data
  generateTrainingData(samples: number = 1000): FarmData[] {
    const crops = ['wheat', 'rice', 'cotton', 'sugarcane']
    const trainingData: FarmData[] = []
    
    for (let i = 0; i < samples; i++) {
      const crop = crops[Math.floor(Math.random() * crops.length)]
      const temp = 15 + Math.random() * 20
      const humidity = 30 + Math.random() * 50
      const rainfall = Math.random() * 30
      const soilMoisture = 20 + Math.random() * 60
      const waterUsage = 50 + Math.random() * 200
      const fertilizerUsage = 20 + Math.random() * 80
      
      // Simulate realistic yield based on conditions
      let baseYield = crop === 'wheat' ? 25 : crop === 'rice' ? 30 : crop === 'cotton' ? 15 : 40
      baseYield += (soilMoisture - 50) * 0.2
      baseYield += (rainfall - 15) * 0.3
      baseYield += (fertilizerUsage - 50) * 0.1
      baseYield = Math.max(10, baseYield + (Math.random() - 0.5) * 10)
      
      trainingData.push({
        farmerId: i,
        cropType: crop,
        soilMoisture,
        waterUsage,
        fertilizerUsage,
        laborCost: 3000 + Math.random() * 4000,
        equipmentHours: 10 + Math.random() * 30,
        energyUsage: 100 + Math.random() * 200,
        temperature: temp,
        humidity,
        rainfall,
        actualYield: Math.round(baseYield),
        timestamp: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000)
      })
    }
    
    return trainingData
  }
  
  getData(): FarmData[] {
    return this.farmData
  }
}

export const dataCollector = new DataCollector()