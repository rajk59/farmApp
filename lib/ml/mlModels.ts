import * as tf from '@tensorflow/tfjs'
import { FarmData } from './dataCollector'

export class SmartFarmML {
  private yieldModel: tf.LayersModel | null = null
  private efficiencyModel: tf.LayersModel | null = null
  private energyModel: tf.LayersModel | null = null

  // Step 2: Data Preprocessing
  preprocessData(data: FarmData[]): {features: number[][], labels: number[]} {
    const features: number[][] = []
    const labels: number[] = []
    
    // Crop encoding: wheat=0, rice=1, cotton=2, sugarcane=3
    const cropEncoding = { wheat: 0, rice: 1, cotton: 2, sugarcane: 3 }
    
    data.forEach(item => {
      if (item.actualYield) {
        features.push([
          cropEncoding[item.cropType as keyof typeof cropEncoding] || 0,
          item.soilMoisture / 100,
          item.waterUsage / 300,
          item.fertilizerUsage / 100,
          item.temperature / 40,
          item.humidity / 100,
          item.rainfall / 50,
          item.energyUsage / 300
        ])
        labels.push(item.actualYield)
      }
    })
    
    return { features, labels }
  }

  // Step 3: Train Yield Prediction Model
  async trainYieldModel(trainingData: FarmData[]): Promise<void> {
    const { features, labels } = this.preprocessData(trainingData)
    
    if (features.length === 0) return
    
    // Create model
    this.yieldModel = tf.sequential({
      layers: [
        tf.layers.dense({ inputShape: [8], units: 64, activation: 'relu' }),
        tf.layers.dropout({ rate: 0.2 }),
        tf.layers.dense({ units: 32, activation: 'relu' }),
        tf.layers.dense({ units: 16, activation: 'relu' }),
        tf.layers.dense({ units: 1, activation: 'linear' })
      ]
    })
    
    this.yieldModel.compile({
      optimizer: tf.train.adam(0.001),
      loss: 'meanSquaredError',
      metrics: ['mae']
    })
    
    // Train model
    const xs = tf.tensor2d(features)
    const ys = tf.tensor1d(labels)
    
    await this.yieldModel.fit(xs, ys, {
      epochs: 100,
      batchSize: 32,
      validationSplit: 0.2,
      verbose: 0
    })
    
    xs.dispose()
    ys.dispose()
  }

  // Step 4: Train Farm Efficiency Model
  async trainEfficiencyModel(trainingData: FarmData[]): Promise<void> {
    const features: number[][] = []
    const labels: number[] = []
    
    trainingData.forEach(item => {
      if (item.actualYield) {
        // Calculate efficiency based on resource usage vs yield
        const efficiency = Math.min(100, Math.max(0, 
          (item.actualYield / (item.waterUsage + item.fertilizerUsage + item.energyUsage)) * 1000
        ))
        
        features.push([
          item.soilMoisture / 100,
          item.waterUsage / 300,
          item.fertilizerUsage / 100,
          item.energyUsage / 300,
          item.equipmentHours / 50
        ])
        labels.push(efficiency)
      }
    })
    
    if (features.length === 0) return
    
    this.efficiencyModel = tf.sequential({
      layers: [
        tf.layers.dense({ inputShape: [5], units: 32, activation: 'relu' }),
        tf.layers.dense({ units: 16, activation: 'relu' }),
        tf.layers.dense({ units: 1, activation: 'sigmoid' })
      ]
    })
    
    this.efficiencyModel.compile({
      optimizer: 'adam',
      loss: 'meanSquaredError'
    })
    
    const xs = tf.tensor2d(features)
    const ys = tf.tensor1d(labels.map(l => l / 100)) // Normalize to 0-1
    
    await this.efficiencyModel.fit(xs, ys, {
      epochs: 50,
      verbose: 0
    })
    
    xs.dispose()
    ys.dispose()
  }

  // Step 5: Predict Yield
  async predictYield(farmData: Partial<FarmData>): Promise<number> {
    if (!this.yieldModel) return 25 // Default yield
    
    const cropEncoding = { wheat: 0, rice: 1, cotton: 2, sugarcane: 3 }
    const input = tf.tensor2d([[
      cropEncoding[farmData.cropType as keyof typeof cropEncoding] || 0,
      (farmData.soilMoisture || 50) / 100,
      (farmData.waterUsage || 100) / 300,
      (farmData.fertilizerUsage || 50) / 100,
      (farmData.temperature || 25) / 40,
      (farmData.humidity || 60) / 100,
      (farmData.rainfall || 10) / 50,
      (farmData.energyUsage || 150) / 300
    ]])
    
    const prediction = this.yieldModel.predict(input) as tf.Tensor
    const result = await prediction.data()
    
    input.dispose()
    prediction.dispose()
    
    return Math.max(10, Math.round(result[0]))
  }

  // Step 6: Predict Farm Efficiency
  async predictEfficiency(farmData: Partial<FarmData>): Promise<number> {
    if (!this.efficiencyModel) return 85 // Default efficiency
    
    const input = tf.tensor2d([[
      (farmData.soilMoisture || 50) / 100,
      (farmData.waterUsage || 100) / 300,
      (farmData.fertilizerUsage || 50) / 100,
      (farmData.energyUsage || 150) / 300,
      (farmData.equipmentHours || 20) / 50
    ]])
    
    const prediction = this.efficiencyModel.predict(input) as tf.Tensor
    const result = await prediction.data()
    
    input.dispose()
    prediction.dispose()
    
    return Math.round(result[0] * 100)
  }

  // Step 7: Energy Optimization Recommendations
  optimizeEnergy(farmData: Partial<FarmData>): {
    currentUsage: string
    recommendations: string[]
    potentialSavings: number
  } {
    const energy = farmData.energyUsage || 150
    let usage = 'Medium'
    let recommendations: string[] = []
    let savings = 0
    
    if (energy > 200) {
      usage = 'High'
      recommendations = [
        'Switch to solar irrigation during 11 AM - 3 PM',
        'Use energy-efficient LED lighting',
        'Optimize equipment scheduling during off-peak hours',
        'Install smart sensors to reduce wastage'
      ]
      savings = 25
    } else if (energy < 100) {
      usage = 'Low'
      recommendations = ['Maintain current energy practices']
      savings = 0
    } else {
      recommendations = [
        'Consider drip irrigation to reduce pump usage',
        'Use timer-based equipment operation'
      ]
      savings = 15
    }
    
    return { currentUsage: usage, recommendations, potentialSavings: savings }
  }

  // Initialize all models
  async initializeModels(trainingData: FarmData[]): Promise<void> {
    await Promise.all([
      this.trainYieldModel(trainingData),
      this.trainEfficiencyModel(trainingData)
    ])
  }
}

export const smartFarmML = new SmartFarmML()