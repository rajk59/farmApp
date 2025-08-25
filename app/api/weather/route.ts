import { NextRequest, NextResponse } from 'next/server'

const API_KEY = process.env.OPENWEATHER_API_KEY || 'your_api_key_here'
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const city = searchParams.get('city') || 'Pune'
  const lat = searchParams.get('lat')
  const lon = searchParams.get('lon')

  try {
    let weatherUrl = ''
    let forecastUrl = ''

    if (lat && lon) {
      weatherUrl = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      forecastUrl = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    } else {
      weatherUrl = `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
      forecastUrl = `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
    }

    const [weatherResponse, forecastResponse] = await Promise.all([
      fetch(weatherUrl),
      fetch(forecastUrl)
    ])

    if (!weatherResponse.ok || !forecastResponse.ok) {
      throw new Error('Weather API request failed')
    }

    const weatherData = await weatherResponse.json()
    const forecastData = await forecastResponse.json()

    const currentWeather = {
      location: weatherData.name,
      country: weatherData.sys.country,
      temperature: Math.round(weatherData.main.temp),
      feelsLike: Math.round(weatherData.main.feels_like),
      humidity: weatherData.main.humidity,
      pressure: weatherData.main.pressure,
      windSpeed: Math.round(weatherData.wind?.speed * 3.6) || 0,
      windDirection: weatherData.wind?.deg || 0,
      visibility: Math.round((weatherData.visibility || 10000) / 1000),
      uvIndex: 5,
      cloudiness: weatherData.clouds.all,
      description: weatherData.weather[0].description,
      icon: weatherData.weather[0].icon,
      sunrise: new Date(weatherData.sys.sunrise * 1000).toLocaleTimeString(),
      sunset: new Date(weatherData.sys.sunset * 1000).toLocaleTimeString(),
      timestamp: new Date().toISOString()
    }

    const dailyForecast = []
    const processedDays = new Set()

    for (const item of forecastData.list) {
      const date = new Date(item.dt * 1000)
      const dayKey = date.toDateString()

      if (!processedDays.has(dayKey) && dailyForecast.length < 7) {
        processedDays.add(dayKey)
        dailyForecast.push({
          date: dayKey,
          temperature: Math.round(item.main.temp),
          tempMin: Math.round(item.main.temp_min),
          tempMax: Math.round(item.main.temp_max),
          humidity: item.main.humidity,
          description: item.weather[0].description,
          icon: item.weather[0].icon,
          windSpeed: Math.round(item.wind?.speed * 3.6) || 0,
          rainfall: item.rain?.['3h'] || 0,
          cloudiness: item.clouds.all
        })
      }
    }

    const recommendations = generateFarmingRecommendations(currentWeather, dailyForecast)

    return NextResponse.json({
      current: currentWeather,
      forecast: dailyForecast,
      recommendations,
      lastUpdated: new Date().toISOString()
    })

  } catch (error) {
    console.error('Weather API error:', error)
    
    const fallbackData = generateFallbackWeatherData(city)
    return NextResponse.json(fallbackData)
  }
}

function generateFarmingRecommendations(current: any, forecast: any[]) {
  const recommendations = []

  if (current.temperature > 35) {
    recommendations.push({
      type: 'warning',
      title: 'High Temperature Alert',
      message: 'Increase irrigation frequency and provide shade for sensitive crops.',
      icon: 'thermometer'
    })
  } else if (current.temperature < 10) {
    recommendations.push({
      type: 'warning',
      title: 'Low Temperature Alert',
      message: 'Protect crops from frost. Consider using row covers or greenhouse protection.',
      icon: 'thermometer'
    })
  }

  if (current.humidity > 80) {
    recommendations.push({
      type: 'caution',
      title: 'High Humidity Warning',
      message: 'Monitor crops for fungal diseases. Ensure proper ventilation.',
      icon: 'droplets'
    })
  } else if (current.humidity < 30) {
    recommendations.push({
      type: 'info',
      title: 'Low Humidity Notice',
      message: 'Consider increasing irrigation to prevent plant stress.',
      icon: 'droplets'
    })
  }

  if (current.windSpeed > 25) {
    recommendations.push({
      type: 'warning',
      title: 'Strong Wind Alert',
      message: 'Secure loose structures and protect tall crops from wind damage.',
      icon: 'wind'
    })
  }

  const upcomingRain = forecast.slice(0, 3).some(day => day.rainfall > 5)
  if (upcomingRain) {
    recommendations.push({
      type: 'info',
      title: 'Rain Expected',
      message: 'Adjust irrigation schedule. Good time for planting if soil conditions allow.',
      icon: 'cloud-rain'
    })
  }

  if (recommendations.length === 0) {
    recommendations.push({
      type: 'success',
      title: 'Optimal Conditions',
      message: 'Current weather conditions are favorable for most farming activities.',
      icon: 'sun'
    })
  }

  return recommendations
}

function generateFallbackWeatherData(city: string) {
  const baseTemp = 20 + Math.random() * 15
  const baseHumidity = 40 + Math.random() * 40

  return {
    current: {
      location: city,
      country: 'IN',
      temperature: Math.round(baseTemp),
      feelsLike: Math.round(baseTemp + (Math.random() - 0.5) * 4),
      humidity: Math.round(baseHumidity),
      pressure: 1013 + Math.round((Math.random() - 0.5) * 20),
      windSpeed: Math.round(5 + Math.random() * 15),
      windDirection: Math.round(Math.random() * 360),
      visibility: 8 + Math.round(Math.random() * 4),
      uvIndex: 3 + Math.round(Math.random() * 7),
      cloudiness: Math.round(Math.random() * 100),
      description: 'partly cloudy',
      icon: '02d',
      sunrise: '06:30 AM',
      sunset: '06:45 PM',
      timestamp: new Date().toISOString()
    },
    forecast: Array.from({ length: 7 }, (_, i) => ({
      date: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toDateString(),
      temperature: Math.round(baseTemp + (Math.random() - 0.5) * 6),
      tempMin: Math.round(baseTemp - 5 + Math.random() * 3),
      tempMax: Math.round(baseTemp + 5 + Math.random() * 3),
      humidity: Math.round(baseHumidity + (Math.random() - 0.5) * 20),
      description: ['clear sky', 'few clouds', 'scattered clouds', 'light rain'][Math.floor(Math.random() * 4)],
      icon: ['01d', '02d', '03d', '10d'][Math.floor(Math.random() * 4)],
      windSpeed: Math.round(5 + Math.random() * 10),
      rainfall: Math.random() * 10,
      cloudiness: Math.round(Math.random() * 100)
    })),
    recommendations: [
      {
        type: 'info',
        title: 'Using Simulated Data',
        message: 'Live weather data unavailable. Using simulated data for demonstration.',
        icon: 'info'
      }
    ],
    lastUpdated: new Date().toISOString()
  }
}