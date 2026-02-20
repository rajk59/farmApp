import { NextResponse } from 'next/server'
import { db } from '../../../lib/database'

// Define an interface to match the actual structure of your farm data
interface FarmData {
  efficiency: number;
  temperature: number;
  humidity: number;
  energyUsage: string;
  lastUpdated: Date;
  marketPrices?: {
    wheat?: number;
    rice?: number;
    cotton?: number;
  };
  weatherDescription?: string;
}

export async function GET() {
  try {
    // Cast the database response to the FarmData interface to resolve property errors
    const data = await db.getFarmData() as FarmData
    
    // Generate dynamic insights based on real data
    const insights = []
    
    if (data.efficiency > 90) {
      insights.push({
        type: 'efficiency',
        title: 'Excellent Performance',
        message: `Farm efficiency at ${data.efficiency}%! Your optimization strategies are working perfectly.`,
        color: 'emerald'
      })
    } else if (data.efficiency < 80) {
      insights.push({
        type: 'efficiency',
        title: 'Efficiency Alert',
        message: `Efficiency dropped to ${data.efficiency}%. Consider reviewing irrigation and fertilizer schedules.`,
        color: 'orange'
      })
    }
    
    if (data.temperature > 30) {
      insights.push({
        type: 'weather',
        title: 'Heat Warning',
        message: `High temperature (${data.temperature}°C) detected. Increase irrigation frequency and provide shade for sensitive crops.`,
        color: 'orange'
      })
    }
    
    if (data.humidity < 50) {
      insights.push({
        type: 'irrigation',
        title: 'Low Humidity Alert',
        message: `Humidity at ${data.humidity}%. Consider misting systems or increased watering schedule.`,
        color: 'blue'
      })
    }
    
    // Market price insights
    if (data.marketPrices && data.marketPrices.wheat) {
      const wheatPrice = data.marketPrices.wheat
      if (wheatPrice > 2100) {
        insights.push({
          type: 'market',
          title: 'Good Market Prices',
          message: `Wheat prices are high at ₹${wheatPrice}/quintal. Consider selling your stock now.`,
          color: 'emerald'
        })
      }
    }
    
    // Generate dynamic tasks based on conditions
    const tasks = [
      {
        title: 'Weather Monitoring',
        due: 'Today',
        description: `Current: ${data.temperature}°C, ${data.humidity}% humidity`,
        priority: data.temperature > 32 ? 'high' : 'medium'
      },
      {
        title: 'Market Analysis',
        due: 'This Week',
        description: 'Review current crop prices and selling opportunities',
        priority: 'medium'
      },
      {
        title: 'Efficiency Review',
        due: 'Next Week',
        description: `Current efficiency: ${data.efficiency}%`,
        priority: data.efficiency < 85 ? 'high' : 'low'
      }
    ]
    
    const dashboardData = {
      metrics: {
        efficiency: data.efficiency,
        temperature: data.temperature,
        humidity: data.humidity,
        energyUsage: data.energyUsage,
        weatherDescription: data.weatherDescription || 'Clear sky',
        marketPrices: data.marketPrices || {},
        lastUpdated: data.lastUpdated
      },
      insights,
      tasks
    }

    return NextResponse.json(dashboardData)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch dashboard data' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const { efficiency, temperature, humidity, energyUsage } = await request.json()
    
    db.updateFarmData({ efficiency, temperature, humidity, energyUsage })

    return NextResponse.json({ message: 'Dashboard data updated successfully' })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update dashboard data' }, { status: 500 })
  }
}