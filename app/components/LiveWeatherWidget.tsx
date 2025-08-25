'use client'

import { useState, useEffect } from 'react'
import { RefreshCw, MapPin, Thermometer, Droplets, Wind } from 'lucide-react'

interface WeatherData {
  temperature: number
  humidity: number
  windSpeed: number
  description: string
  location: string
  country: string
}

export default function LiveWeatherWidget({ city = 'Pune' }: { city?: string }) {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const fetchWeather = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`)
      if (response.ok) {
        const data = await response.json()
        setWeather({
          temperature: data.current.temperature,
          humidity: data.current.humidity,
          windSpeed: data.current.windSpeed,
          description: data.current.description,
          location: data.current.location,
          country: data.current.country
        })
        setLastUpdated(new Date())
      }
    } catch (error) {
      console.error('Failed to fetch weather:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWeather()
    const interval = setInterval(fetchWeather, 300000) // Update every 5 minutes
    return () => clearInterval(interval)
  }, [city])

  if (!weather) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-8 bg-gray-200 rounded w-1/2"></div>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg shadow-md p-4 border border-blue-100">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center text-sm text-gray-600">
          <MapPin className="h-4 w-4 mr-1" />
          {weather.location}, {weather.country}
        </div>
        <button
          onClick={fetchWeather}
          disabled={loading}
          className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>
      
      <div className="grid grid-cols-3 gap-3">
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Thermometer className="h-4 w-4 text-red-500 mr-1" />
          </div>
          <div className="text-lg font-bold text-gray-800">{weather.temperature}°C</div>
          <div className="text-xs text-gray-600">Temperature</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Droplets className="h-4 w-4 text-blue-500 mr-1" />
          </div>
          <div className="text-lg font-bold text-gray-800">{weather.humidity}%</div>
          <div className="text-xs text-gray-600">Humidity</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Wind className="h-4 w-4 text-gray-500 mr-1" />
          </div>
          <div className="text-lg font-bold text-gray-800">{weather.windSpeed}</div>
          <div className="text-xs text-gray-600">km/h</div>
        </div>
      </div>
      
      <div className="mt-3 pt-3 border-t border-blue-100">
        <div className="text-sm text-gray-700 capitalize text-center">{weather.description}</div>
        {lastUpdated && (
          <div className="text-xs text-gray-500 text-center mt-1">
            Updated: {lastUpdated.toLocaleTimeString()}
          </div>
        )}
      </div>
    </div>
  )
}