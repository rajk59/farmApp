'use client'

import { useState, useEffect } from 'react'
import { ExternalLink, Copy, Check } from 'lucide-react'

export default function WeatherSetup() {
  const [copied, setCopied] = useState(false)
  const [dataSource, setDataSource] = useState<'REAL_DATA' | 'DUMMY_DATA' | 'LOADING'>('LOADING')

  useEffect(() => {
    fetch('/api/weather/test')
      .then(res => res.json())
      .then(data => setDataSource(data.status))
      .catch(() => setDataSource('DUMMY_DATA'))
  }, [])

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (dataSource === 'REAL_DATA') {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <Check className="h-5 w-5 text-green-400" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-green-800">
              Live Weather Data Active
            </h3>
            <div className="mt-1 text-sm text-green-700">
              Your climate monitor is using real-time weather data from OpenWeatherMap.
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
      <div className="flex">
        <div className="flex-shrink-0">
          <ExternalLink className="h-5 w-5 text-yellow-400" />
        </div>
        <div className="ml-3">
          <h3 className="text-sm font-medium text-yellow-800">
            Setup Live Weather Data
          </h3>
          <div className="mt-2 text-sm text-yellow-700">
            <p>Currently using demo data. Get real-time weather:</p>
            <ol className="mt-2 list-decimal list-inside space-y-1">
              <li>
                <a 
                  href="https://openweathermap.org/api" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline"
                >
                  Get free API key from OpenWeatherMap
                </a>
              </li>
              <li>Add to .env.local file:</li>
            </ol>
            <div className="mt-2 bg-gray-800 text-green-400 p-2 rounded text-xs font-mono relative">
              OPENWEATHER_API_KEY=your_actual_api_key_here
              <button
                onClick={() => copyToClipboard('OPENWEATHER_API_KEY=your_actual_api_key_here')}
                className="absolute right-2 top-2 text-gray-400 hover:text-white"
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              </button>
            </div>
            <p className="mt-2">3. Restart development server: <code className="bg-gray-200 px-1 rounded">npm run dev</code></p>
          </div>
        </div>
      </div>
    </div>
  )
}