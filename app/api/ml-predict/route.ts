import { NextResponse } from 'next/server'
import { smartFarmML } from '../../../lib/ml/mlModels'
import { dataCollector } from '../../../lib/ml/dataCollector'

// Initialize ML models on first request
let modelsInitialized = false

async function initializeModels() {
  if (!modelsInitialized) {
    const trainingData = dataCollector.generateTrainingData(1000)
    await smartFarmML.initializeModels(trainingData)
    modelsInitialized = true
  }
}

export async function POST(request: Request) {
  try {
    await initializeModels()
    
    const farmData = await request.json()
    
    // Get weather data
    const weather = await dataCollector.getWeatherData()
    const enrichedData = {
      ...farmData,
      temperature: weather.temp,
      humidity: weather.humidity,
      rainfall: weather.rainfall
    }
    
    // Get ML predictions
    const [yieldPrediction, efficiencyPrediction, energyOptimization] = await Promise.all([
      smartFarmML.predictYield(enrichedData),
      smartFarmML.predictEfficiency(enrichedData),
      smartFarmML.optimizeEnergy(enrichedData)
    ])
    
    // Store farmer data
    dataCollector.collectFarmInput(enrichedData)
    
    return NextResponse.json({
      predictions: {
        yield: yieldPrediction,
        efficiency: efficiencyPrediction,
        energyOptimization
      },
      weather: {
        temperature: Math.round(weather.temp),
        humidity: Math.round(weather.humidity),
        rainfall: Math.round(weather.rainfall)
      },
      insights: generateInsights(enrichedData, yieldPrediction, efficiencyPrediction)
    })
    
  } catch (error) {
    console.error('ML prediction failed:', error)
    return NextResponse.json({ error: 'Prediction failed' }, { status: 500 })
  }
}

function generateInsights(farmData: any, yield: number, efficiency: number): any[] {
  const insights = []
  
  if (yield > 30) {
    insights.push({
      type: 'yield',
      title: 'Excellent Yield Prediction',
      message: `Your ${farmData.cropType} is predicted to yield ${yield} quintal/acre - above average!`,
      color: 'emerald'
    })
  } else if (yield < 20) {
    insights.push({
      type: 'yield',
      title: 'Yield Improvement Needed',
      message: `Predicted yield is ${yield} quintal/acre. Consider increasing fertilizer or improving irrigation.`,
      color: 'orange'
    })
  }
  
  if (efficiency > 90) {
    insights.push({
      type: 'efficiency',
      title: 'Optimal Farm Efficiency',
      message: `Your farm efficiency is ${efficiency}% - excellent resource utilization!`,
      color: 'emerald'
    })
  } else if (efficiency < 70) {
    insights.push({
      type: 'efficiency',
      title: 'Efficiency Alert',
      message: `Farm efficiency at ${efficiency}%. Optimize water and fertilizer usage for better results.`,
      color: 'orange'
    })
  }
  
  if (farmData.soilMoisture < 30) {
    insights.push({
      type: 'irrigation',
      title: 'Low Soil Moisture',
      message: `Soil moisture at ${farmData.soilMoisture}%. Increase irrigation frequency.`,
      color: 'blue'
    })
  }
  
  return insights
}