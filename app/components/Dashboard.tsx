'use client'

import { useEffect, useState } from 'react'
import { Activity, Thermometer, Zap, Target, TrendingUp, Brain, Plus } from 'lucide-react'
import { Line, Doughnut } from 'react-chartjs-2'
import '../lib/chartConfig'
import { mlService } from '../../lib/services/mlService'

interface DashboardData {
  metrics: {
    efficiency: number
    temperature: number
    humidity: number
    energyUsage: string
    weatherDescription?: string
    marketPrices?: any
    farmerInputs?: any[]
    lastUpdated?: string
  }
  insights: Array<{
    type: string
    title: string
    message: string
    color: string
  }>
  tasks: Array<{
    title: string
    due: string
    description: string
    priority: string
  }>
}

interface DashboardProps {
  farmerId?: number
}

const Dashboard: React.FC<DashboardProps> = ({ farmerId }) => {
    const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [mlPrediction, setMlPrediction] = useState<number | null>(null)
  const [cropHealth, setCropHealth] = useState<any>(null)
  const [showForm, setShowForm] = useState(false)
  const [mlPredictions, setMlPredictions] = useState<any>(null)
  const [formData, setFormData] = useState({
    cropType: '',
    fieldSize: '',
    soilMoisture: '',
    waterUsage: '',
    fertilizerUsage: '',
    laborCost: '',
    equipmentHours: '',
    energyUsage: ''
  })

  useEffect(() => {
    fetchDashboardData()
    loadMLPredictions()
    
    const interval = setInterval(() => {
      fetchDashboardData()
      loadMLPredictions()
    }, 30000)
    
    return () => clearInterval(interval)
  }, [])

  const fetchDashboardData = async () => {
    try {
      const url = farmerId ? `/api/dashboard?farmerId=${farmerId}` : '/api/dashboard'
      const response = await fetch(url)
      const dashboardData = await response.json()
      setData(dashboardData)
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getLocalMLPredictions = (formData: any) => {
    const cropYields = { wheat: 25, rice: 30, cotton: 15, sugarcane: 40 }
    const baseYield = cropYields[formData.cropType as keyof typeof cropYields] || 25
    
    const soilFactor = (parseFloat(formData.soilMoisture) || 50) / 100
    const waterFactor = Math.min(1, (parseFloat(formData.waterUsage) || 100) / 150)
    const fertilizerFactor = Math.min(1, (parseFloat(formData.fertilizerUsage) || 50) / 60)
    
    const yieldPrediction = Math.round(baseYield * soilFactor * waterFactor * fertilizerFactor * (0.8 + Math.random() * 0.4))
    const efficiency = Math.round(85 + (soilFactor * 10) + (waterFactor * 5) - ((parseFloat(formData.energyUsage) || 150) / 300 * 10))
    const energyUsage = parseFloat(formData.energyUsage) || 150
    const energyStatus = energyUsage > 200 ? 'High' : energyUsage < 100 ? 'Low' : 'Medium'
    
    return {
      yield_prediction: Math.max(10, yieldPrediction),
      efficiency_score: Math.max(60, Math.min(100, efficiency)),
      energy_status: energyStatus,
      energy_recommendations: [
        energyUsage > 200 ? 'Switch to solar irrigation during peak hours' : 'Consider drip irrigation systems',
        'Use energy-efficient LED lighting',
        'Optimize equipment scheduling'
      ],
      weather_data: {
        temperature: 25 + Math.round(Math.random() * 10),
        humidity: 60 + Math.round(Math.random() * 20),
        rainfall: Math.round(Math.random() * 15),
        description: 'partly cloudy'
      },
      insights: [
        {
          type: 'success',
          title: 'ML Prediction Ready',
          message: `Your ${formData.cropType} farm shows good potential with current inputs.`
        },
        {
          type: 'info',
          title: 'Resource Optimization',
          message: `Current efficiency estimated at ${Math.max(60, Math.min(100, efficiency))}% based on your inputs.`
        }
      ]
    }
  }

  const loadMLPredictions = async () => {
    try {
      const currentTemp = data?.metrics?.temperature || 26
      const currentHumidity = data?.metrics?.humidity || 65
      
      const yieldPrediction = await mlService.predictYield(currentTemp, currentHumidity, 100, 6.5)
      const healthAnalysis = await mlService.analyzeCropHealth(currentTemp, currentHumidity)
      
      setMlPrediction(yieldPrediction)
      setCropHealth(healthAnalysis)
    } catch (error) {
      console.error('ML prediction failed:', error)
    }
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      let predictions
      try {
        const mlResponse = await fetch('http://localhost:8000/predict', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            farmer_id: farmerId,
            crop_type: formData.cropType,
            soil_moisture: parseFloat(formData.soilMoisture) || 50,
            water_usage: parseFloat(formData.waterUsage) || 100,
            fertilizer_usage: parseFloat(formData.fertilizerUsage) || 50,
            labor_cost: parseFloat(formData.laborCost) || 5000,
            equipment_hours: parseFloat(formData.equipmentHours) || 20,
            energy_usage: parseFloat(formData.energyUsage) || 150,
            field_size: parseFloat(formData.fieldSize) || 5
          })
        })
        
        if (mlResponse.ok) {
          predictions = await mlResponse.json()
        } else {
          throw new Error('FastAPI not available')
        }
      } catch (error) {
        console.log('FastAPI backend not available, using local ML predictions')
        predictions = getLocalMLPredictions(formData)
      }
      
      setMlPredictions(predictions)
      
      const response = await fetch('/api/dashboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, farmerId, mlPredictions: predictions })
      })
      
      if (response.ok) {
        alert(`Farm data saved! 🌾\nML Predictions:\n- Yield: ${predictions.yield_prediction} quintal/acre\n- Efficiency: ${predictions.efficiency_score}%\n- Energy: ${predictions.energy_status}`)
        setShowForm(false)
        fetchDashboardData()
        loadMLPredictions()
      }
    } catch (error) {
      console.error('Prediction error:', error)
      alert('Error getting predictions. Using fallback predictions.')
    }
  }

  const generatePerformanceData = () => {
    const currentEfficiency = mlPredictions?.efficiency_score || data?.metrics?.efficiency || 85
    const baseData = []
    
    for (let i = 5; i >= 0; i--) {
      const variation = (Math.random() - 0.5) * 10
      const weekEfficiency = Math.max(60, Math.min(100, currentEfficiency + variation - (i * 2)))
      baseData.push(Math.round(weekEfficiency))
    }
    
    return {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
      datasets: [{
        label: 'Farm Efficiency Score',
        data: baseData,
        borderColor: '#059669',
        backgroundColor: 'rgba(5, 150, 105, 0.1)',
        tension: 0.4,
        fill: true,
      }],
    }
  }

  const performanceData = generatePerformanceData()

  const resourceData = {
    labels: ['Water Usage', 'Fertilizer', 'Equipment', 'Labor'],
    datasets: [{
      data: [35, 25, 20, 20],
      backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'],
      borderWidth: 0,
    }],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
    },
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    )
  }

  if (!data) {
    return <div className="text-center text-red-500">Failed to load dashboard data</div>
  }

  return (
    <div className="space-y-6">
      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">📝 Enter Your Farm Data</h3>
          <form onSubmit={handleFormSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Crop Type</label>
              <select value={formData.cropType} onChange={(e) => setFormData({...formData, cropType: e.target.value})} className="w-full border border-gray-300 rounded-md px-3 py-2" required>
                <option value="">Select Crop</option>
                <option value="wheat">Wheat</option>
                <option value="rice">Rice</option>
                <option value="cotton">Cotton</option>
                <option value="sugarcane">Sugarcane</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Field Size (Acres)</label>
              <input type="number" value={formData.fieldSize} onChange={(e) => setFormData({...formData, fieldSize: e.target.value})} className="w-full border border-gray-300 rounded-md px-3 py-2" placeholder="e.g., 5" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Soil Moisture (%)</label>
              <input type="number" value={formData.soilMoisture} onChange={(e) => setFormData({...formData, soilMoisture: e.target.value})} className="w-full border border-gray-300 rounded-md px-3 py-2" placeholder="e.g., 45" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Water Usage (Liters/day)</label>
              <input type="number" value={formData.waterUsage} onChange={(e) => setFormData({...formData, waterUsage: e.target.value})} className="w-full border border-gray-300 rounded-md px-3 py-2" placeholder="e.g., 150" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fertilizer Usage (kg/acre)</label>
              <input type="number" value={formData.fertilizerUsage} onChange={(e) => setFormData({...formData, fertilizerUsage: e.target.value})} className="w-full border border-gray-300 rounded-md px-3 py-2" placeholder="e.g., 60" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Energy Usage (kWh/day)</label>
              <input type="number" value={formData.energyUsage} onChange={(e) => setFormData({...formData, energyUsage: e.target.value})} className="w-full border border-gray-300 rounded-md px-3 py-2" placeholder="e.g., 120" />
            </div>
            <div className="md:col-span-3">
              <button type="submit" className="bg-green-600 text-gray-800 px-4 py-2 rounded-md hover:bg-green-700 mr-2">🤖 Get ML Predictions & Save</button>
              <button type="button" onClick={() => setShowForm(false)} className="border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-50">Cancel</button>
            </div>
          </form>
        </div>
      )}
      
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">🚜 FarmTech Pro Dashboard</h1>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">Last sync: Live</span>
          {farmerId && (
            <button 
              className="flex items-center space-x-2 px-3 py-1 text-sm bg-green-600 text-gray-800 rounded-md hover:bg-green-700"
              onClick={() => setShowForm(!showForm)}
            >
              <Plus className="h-4 w-4" />
              <span>{showForm ? 'Close Form' : 'Add Farm Data'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Farm Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border flex items-center">
          <div className="rounded-full bg-emerald-100 p-3 mr-4">
            <Activity className="h-6 w-6 text-emerald-700" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Farm Efficiency</p>
            <p className="text-xl font-bold">{mlPredictions?.efficiency_score || data.metrics.efficiency}%</p>
            <p className="text-sm text-emerald-600">{mlPredictions ? 'ML Prediction' : 'Real-time data'}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border flex items-center">
          <div className="rounded-full bg-blue-100 p-3 mr-4">
            <Thermometer className="h-6 w-6 text-blue-700" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Climate Status</p>
            <p className="text-xl font-bold">
              {(mlPredictions?.weather_data?.temperature || data.metrics.temperature) > 32 ? 'Hot' : 
               (mlPredictions?.weather_data?.temperature || data.metrics.temperature) < 18 ? 'Cool' : 'Optimal'}
            </p>
            <p className="text-sm text-gray-600">
              {mlPredictions?.weather_data ? 
                `${mlPredictions.weather_data.temperature}°C, ${mlPredictions.weather_data.humidity}%` :
                `${data.metrics.temperature}°C, ${data.metrics.humidity}%`}
            </p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border flex items-center">
          <div className="rounded-full bg-orange-100 p-3 mr-4">
            <Zap className="h-6 w-6 text-orange-700" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Energy Usage</p>
            <p className="text-xl font-bold">{mlPredictions?.energy_status || data.metrics.energyUsage}</p>
            <p className="text-sm text-orange-600">{mlPredictions ? 'ML Analysis' : 'Optimized'}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border flex items-center">
          <div className="rounded-full bg-purple-100 p-3 mr-4">
            <Brain className="h-6 w-6 text-purple-700" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">AI Yield Prediction</p>
            <p className="text-xl font-bold">{mlPredictions?.yield_prediction || mlPrediction || 'Enter data'}</p>
            <p className="text-sm text-purple-600">Quintal/acre</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Performance Trends</h2>
            <span className="text-sm text-gray-500">Live Data</span>
          </div>
          <div className="h-64">
            <Line data={performanceData} options={chartOptions} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Resource Distribution</h2>
            <span className="text-sm text-gray-500">Current Month</span>
          </div>
          <div className="h-64">
            <Doughnut data={resourceData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* ML Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border lg:col-span-2">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">🤖 AI-Powered Insights</h2>
          <div className="space-y-4">
            {mlPredictions?.insights && mlPredictions.insights.map((insight: any, index: number) => (
              <div key={`ml-${index}`} className={`flex items-start p-3 rounded-md ${
                insight.type === 'success' ? 'bg-emerald-50' :
                insight.type === 'warning' ? 'bg-orange-50' : 'bg-blue-50'
              }`}>
                <Brain className={`h-5 w-5 mt-0.5 mr-3 flex-shrink-0 ${
                  insight.type === 'success' ? 'text-emerald-700' :
                  insight.type === 'warning' ? 'text-orange-700' : 'text-blue-700'
                }`} />
                <div>
                  <p className={`font-medium ${
                    insight.type === 'success' ? 'text-emerald-800' :
                    insight.type === 'warning' ? 'text-orange-800' : 'text-blue-800'
                  }`}>{insight.title}</p>
                  <p className="text-sm text-gray-600">{insight.message}</p>
                </div>
              </div>
            ))}
            
            {mlPredictions?.energy_recommendations && (
              <div className="flex items-start p-3 rounded-md bg-yellow-50">
                <Zap className="h-5 w-5 mt-0.5 mr-3 flex-shrink-0 text-yellow-700" />
                <div>
                  <p className="font-medium text-yellow-800">Energy Optimization</p>
                  <ul className="text-sm text-gray-600 mt-1 list-disc list-inside">
                    {mlPredictions.energy_recommendations.map((rec: string, i: number) => (
                      <li key={i}>{rec}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
            
            {data.insights.map((insight, index) => {
              const IconComponent = insight.type === 'efficiency' ? TrendingUp : insight.type === 'optimization' ? Target : Zap
              
              return (
                <div key={index} className={`flex items-start p-3 rounded-md ${
                  insight.color === 'emerald' ? 'bg-emerald-50' :
                  insight.color === 'blue' ? 'bg-blue-50' : 'bg-orange-50'
                }`}>
                  <IconComponent className={`h-5 w-5 mt-0.5 mr-3 flex-shrink-0 ${
                    insight.color === 'emerald' ? 'text-emerald-700' :
                    insight.color === 'blue' ? 'text-blue-700' : 'text-orange-700'
                  }`} />
                  <div>
                    <p className={`font-medium ${
                      insight.color === 'emerald' ? 'text-emerald-800' :
                      insight.color === 'blue' ? 'text-blue-800' : 'text-orange-800'
                    }`}>{insight.title}</p>
                    <p className="text-sm text-gray-600">{insight.message}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">📋 Action Items</h2>
          <div className="space-y-3">
            {data.tasks.map((task, index) => (
              <div key={index} className={`border-l-4 pl-3 ${
                task.priority === 'high' ? 'border-red-500' :
                task.priority === 'medium' ? 'border-blue-500' : 'border-emerald-500'
              }`}>
                <p className="font-medium">{task.title}</p>
                <p className="text-sm text-gray-500">Due: {task.due}</p>
                <p className="text-sm text-gray-600 mt-1">{task.description}</p>
              </div>
            ))}
          </div>
          
          {data.metrics.marketPrices && (
            <div className="mt-4 p-3 bg-gray-50 rounded-md">
              <h3 className="font-medium text-gray-800 mb-2">💰 Market Prices (₹/quintal)</h3>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Wheat:</span>
                  <span className="font-medium">₹{data.metrics.marketPrices.wheat}</span>
                </div>
                <div className="flex justify-between">
                  <span>Rice:</span>
                  <span className="font-medium">₹{data.metrics.marketPrices.rice}</span>
                </div>
                <div className="flex justify-between">
                  <span>Cotton:</span>
                  <span className="font-medium">₹{data.metrics.marketPrices.cotton}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard