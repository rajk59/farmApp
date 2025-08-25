import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  const API_KEY = process.env.OPENWEATHER_API_KEY
  
  return NextResponse.json({
    apiKeyConfigured: API_KEY !== 'your_openweather_api_key_here' && API_KEY !== undefined,
    apiKeyValue: API_KEY ? `${API_KEY.substring(0, 8)}...` : 'Not set',
    status: API_KEY && API_KEY !== 'your_openweather_api_key_here' ? 'REAL_DATA' : 'DUMMY_DATA',
    message: API_KEY && API_KEY !== 'your_openweather_api_key_here' 
      ? 'API key configured - using real weather data' 
      : 'No valid API key - using simulated data'
  })
}