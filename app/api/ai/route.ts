import { NextRequest, NextResponse } from 'next/server'
import { universalAI } from '../../../lib/services/universalAI'

export async function POST(request: NextRequest) {
  try {
    const { question, context } = await request.json()

    if (!question) {
      return NextResponse.json({ error: 'Question is required' }, { status: 400 })
    }

    // Get AI response from universal AI service
    const response = await universalAI.getResponse(question)

    // Add contextual information based on current farm data
    let contextualInfo = ''
    if (context?.weather) {
      contextualInfo += `\n\nBased on current weather (${context.weather.temperature}°C, ${context.weather.humidity}% humidity): `
      if (context.weather.temperature > 30) {
        contextualInfo += 'Consider increasing irrigation frequency due to high temperature.'
      } else if (context.weather.humidity > 80) {
        contextualInfo += 'High humidity may increase disease risk. Monitor crops closely.'
      }
    }

    return NextResponse.json({
      response: response + contextualInfo,
      confidence: 0.95,
      sources: ['Agricultural Best Practices', 'Crop Management Guidelines', 'Integrated Farming Systems'],
      suggestions: generateSuggestions(question)
    })

  } catch (error) {
    return NextResponse.json({ error: 'AI service failed' }, { status: 500 })
  }
}

function generateSuggestions(question: string): string[] {
  const q = question.toLowerCase()
  
  if (q.includes('wheat')) {
    return [
      'What is the best time to plant wheat?',
      'How to prevent wheat rust disease?',
      'Wheat fertilizer application schedule'
    ]
  }
  
  if (q.includes('rice')) {
    return [
      'Rice water management techniques',
      'How to control rice blast disease?',
      'Best rice varieties for your region'
    ]
  }
  
  if (q.includes('pest')) {
    return [
      'Organic pest control methods',
      'Integrated pest management strategies',
      'How to identify common crop pests?'
    ]
  }
  
  if (q.includes('soil')) {
    return [
      'How to improve soil fertility?',
      'Soil testing procedures',
      'Organic matter management'
    ]
  }
  
  return [
    'Crop rotation benefits',
    'Sustainable farming practices',
    'Modern farming technologies'
  ]
}