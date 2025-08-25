'use client'

import { useState, useEffect } from 'react'
import { Cloud, Thermometer, Droplets, Wind, Sun, CloudRain, Eye, Wifi, WifiOff } from 'lucide-react'
import { Line } from 'react-chartjs-2'
import '../lib/chartConfig'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

function DataSourceIndicator() {
  const [dataSource, setDataSource] = useState<'REAL_DATA' | 'DUMMY_DATA' | 'LOADING'>('LOADING')
  
  useEffect(() => {
    fetch('/api/weather/test')
      .then(res => res.json())
      .then(data => setDataSource(data.status))
      .catch(() => setDataSource('DUMMY_DATA'))
  }, [])
  
  if (dataSource === 'LOADING') return null
  
  return (
    <div className={`flex items-center px-2 py-1 rounded-full text-xs font-medium ${
      dataSource === 'REAL_DATA' 
        ? 'bg-green-100 text-green-800' 
        : 'bg-yellow-100 text-yellow-800'
    }`}>
      {dataSource === 'REAL_DATA' ? (
        <><Wifi className="h-3 w-3 mr-1" /> Live Data</>
      ) : (
        <><WifiOff className="h-3 w-3 mr-1" /> Demo Data</>
      )}
    </div>
  )
}

export default function ClimateMonitor() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
      const [weatherData, setWeatherData] = useState<any>(null)
  const [forecast, setForecast] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedLocation, setSelectedLocation] = useState('Pune')
  const [customCity, setCustomCity] = useState('')
  const [showCustomInput, setShowCustomInput] = useState(false)
  const [recommendations, setRecommendations] = useState<any[]>([])
  const [lastUpdated, setLastUpdated] = useState<string>('')
  
  const locations = [
    { name: 'Pune', state: 'Maharashtra' },
    { name: 'Mumbai', state: 'Maharashtra' },
    { name: 'Nashik', state: 'Maharashtra' },
    { name: 'Nagpur', state: 'Maharashtra' },
    { name: 'Delhi', state: 'Delhi' },
    { name: 'Bangalore', state: 'Karnataka' },
    { name: 'Chennai', state: 'Tamil Nadu' },
    { name: 'Hyderabad', state: 'Telangana' },
    { name: 'Custom', state: 'Enter your city' }
  ]

  useEffect(() => {
    fetchWeatherData()
  }, [])

  const fetchWeatherData = async (location = selectedLocation) => {
    setLoading(true)
    try {
      const cityName = location === 'Custom' ? customCity : location
      const response = await fetch(`/api/weather?city=${encodeURIComponent(cityName)}`)
      
      if (response.ok) {
        const data = await response.json()
        
        setWeatherData({
          temperature: data.current.temperature,
          feelsLike: data.current.feelsLike,
          humidity: data.current.humidity,
          windSpeed: data.current.windSpeed,
          uvIndex: data.current.uvIndex,
          pressure: data.current.pressure,
          visibility: data.current.visibility,
          description: data.current.description,
          location: data.current.location,
          country: data.current.country,
          sunrise: data.current.sunrise,
          sunset: data.current.sunset
        })
        
        const forecastData = data.forecast.map((day: any, index: number) => ({
          day: index + 1,
          date: day.date,
          temperature: day.temperature,
          tempMin: day.tempMin,
          tempMax: day.tempMax,
          humidity: day.humidity,
          rainfall: Math.round(day.rainfall),
          conditions: getConditionFromDescription(day.description),
          description: day.description,
          windSpeed: day.windSpeed
        }))
        
        setForecast(forecastData)
        setRecommendations(data.recommendations || [])
      } else {
        throw new Error('Weather API failed')
      }
    } catch (error) {
      console.error('Weather fetch failed:', error)
    } finally {
      setLoading(false)
    }
  }
  
  const handleLocationChange = (location: string) => {
    setSelectedLocation(location)
    if (location === 'Custom') {
      setShowCustomInput(true)
    } else {
      setShowCustomInput(false)
      fetchWeatherData(location)
    }
  }
  
  const handleCustomCitySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (customCity.trim()) {
      fetchWeatherData(customCity.trim())
      setSelectedLocation(customCity.trim())
    }
  }

  const temperatureData = {
    labels: forecast.map((_, index) => `Day ${index + 1}`),
    datasets: [
      {
        label: 'Temperature (°C)',
        data: forecast.map(f => f.temperature),
        borderColor: '#EF4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Humidity (%)',
        data: forecast.map(f => f.humidity),
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  }

  const getConditionFromDescription = (description: string) => {
    if (description.includes('rain') || description.includes('drizzle')) return 'rainy'
    if (description.includes('cloud')) return 'cloudy'
    if (description.includes('clear') || description.includes('sun')) return 'sunny'
    return 'cloudy'
  }

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'sunny': return <Sun className="h-8 w-8 text-yellow-500" />
      case 'cloudy': return <Cloud className="h-8 w-8 text-gray-500" />
      case 'rainy': return <CloudRain className="h-8 w-8 text-blue-500" />
      default: return <Cloud className="h-8 w-8 text-gray-500" />
    }
  }

  const getRecommendationIcon = (iconType: string) => {
    switch (iconType) {
      case 'thermometer': return <Thermometer className="h-5 w-5" />
      case 'droplets': return <Droplets className="h-5 w-5" />
      case 'wind': return <Wind className="h-5 w-5" />
      case 'cloud-rain': return <CloudRain className="h-5 w-5" />
      case 'sun': return <Sun className="h-5 w-5" />
      default: return <Cloud className="h-5 w-5" />
    }
  }

  const getRecommendationStyle = (type: string) => {
    switch (type) {
      case 'warning': return 'bg-red-50 border-red-400 text-red-800'
      case 'caution': return 'bg-yellow-50 border-yellow-400 text-yellow-800'
      case 'info': return 'bg-blue-50 border-blue-400 text-blue-800'
      case 'success': return 'bg-green-50 border-green-400 text-green-800'
      default: return 'bg-gray-50 border-gray-400 text-gray-800'
    }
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
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-3">
                <h1 className="text-2xl font-bold text-gray-800">🌦️ Climate Monitor</h1>
                <DataSourceIndicator />
              </div>
              <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-3">
                <span className="text-sm text-gray-600">Location:</span>
                <select
                  value={showCustomInput ? 'Custom' : selectedLocation}
                  onChange={(e) => handleLocationChange(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {locations.map((location) => (
                    <option key={location.name} value={location.name}>
                      {location.name === 'Custom' ? '🌍 Enter Custom City' : `${location.name}, ${location.state}`}
                    </option>
                  ))}
                </select>
                
                {showCustomInput && (
                  <form onSubmit={handleCustomCitySubmit} className="flex space-x-2">
                    <input
                      type="text"
                      value={customCity}
                      onChange={(e) => setCustomCity(e.target.value)}
                      placeholder="Enter city name..."
                      className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 text-gray-800 rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-500"
                    >
                      Get Weather
                    </button>
                  </form>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
              <div className="card flex items-center">
                <div className="rounded-full bg-red-100 p-3 mr-4">
                  <Thermometer className="h-6 w-6 text-red-700" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Temperature</p>
                  <p className="text-xl font-bold">{weatherData?.temperature}°C</p>
                  <p className="text-sm text-gray-600">Feels like {weatherData?.feelsLike}°C</p>
                </div>
              </div>

              <div className="card flex items-center">
                <div className="rounded-full bg-cyan-100 p-3 mr-4">
                  <Droplets className="h-6 w-6 text-cyan-700" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Humidity</p>
                  <p className="text-xl font-bold">{weatherData?.humidity}%</p>
                  <p className="text-sm text-gray-600">Good</p>
                </div>
              </div>

              <div className="card flex items-center">
                <div className="rounded-full bg-gray-100 p-3 mr-4">
                  <Wind className="h-6 w-6 text-gray-700" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Wind Speed</p>
                  <p className="text-xl font-bold">{weatherData?.windSpeed} km/h</p>
                  <p className="text-sm text-gray-600">Light breeze</p>
                </div>
              </div>

              <div className="card flex items-center">
                <div className="rounded-full bg-yellow-100 p-3 mr-4">
                  <Sun className="h-6 w-6 text-yellow-700" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">UV Index</p>
                  <p className="text-xl font-bold">{weatherData?.uvIndex}</p>
                  <p className="text-sm text-gray-600">Moderate</p>
                </div>
              </div>

              <div className="card flex items-center">
                <div className="rounded-full bg-purple-100 p-3 mr-4">
                  <Cloud className="h-6 w-6 text-purple-700" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Pressure</p>
                  <p className="text-xl font-bold">{weatherData?.pressure}</p>
                  <p className="text-sm text-gray-600">hPa</p>
                </div>
              </div>

              <div className="card flex items-center">
                <div className="rounded-full bg-green-100 p-3 mr-4">
                  <Eye className="h-6 w-6 text-green-700" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Visibility</p>
                  <p className="text-xl font-bold">{weatherData?.visibility} km</p>
                  <p className="text-sm text-gray-600">Clear</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="card">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">7-Day Weather Trend</h2>
                <div className="h-64">
                  <Line data={temperatureData} options={chartOptions} />
                </div>
              </div>

              <div className="card">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Daily Forecast</h2>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {forecast.map((day, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                      <div className="flex items-center">
                        {getWeatherIcon(day.conditions)}
                        <div className="ml-3">
                          <p className="font-medium text-gray-800">Day {day.day}</p>
                          <p className="text-sm text-gray-600 capitalize">{day.conditions.replace('_', ' ')}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-800">{day.temperature}°C</p>
                        <p className="text-sm text-gray-600">{day.humidity}% humidity</p>
                        <p className="text-sm text-blue-600">{day.rainfall}mm rain</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Weather Alerts & Recommendations</h2>
                {weatherData?.location && (
                  <div className="text-sm text-gray-600">
                    📍 {weatherData.location}, {weatherData.country}
                  </div>
                )}
              </div>
              <div className="space-y-3">
                {recommendations.map((rec, index) => (
                  <div key={index} className={`p-3 border-l-4 rounded-md ${getRecommendationStyle(rec.type)}`}>
                    <div className="flex items-center">
                      <div className={`mr-2 ${rec.type === 'warning' ? 'text-red-600' : rec.type === 'caution' ? 'text-yellow-600' : rec.type === 'success' ? 'text-green-600' : 'text-blue-600'}`}>
                        {getRecommendationIcon(rec.icon)}
                      </div>
                      <p className="font-medium">{rec.title}</p>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{rec.message}</p>
                  </div>
                ))}
                {recommendations.length === 0 && (
                  <div className="p-3 bg-gray-50 border-l-4 border-gray-400 rounded-md">
                    <div className="flex items-center">
                      <Cloud className="h-5 w-5 text-gray-600 mr-2" />
                      <p className="font-medium text-gray-800">Loading Recommendations...</p>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Weather-based farming recommendations will appear here.</p>
                  </div>
                )}
              </div>
              {weatherData?.sunrise && weatherData?.sunset && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center">
                      <Sun className="h-4 w-4 text-yellow-500 mr-2" />
                      <span>Sunrise: {weatherData.sunrise}</span>
                    </div>
                    <div className="flex items-center">
                      <Sun className="h-4 w-4 text-orange-500 mr-2" />
                      <span>Sunset: {weatherData.sunset}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}