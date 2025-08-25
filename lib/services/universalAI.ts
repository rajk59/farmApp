import { getAIResponse as getFarmingResponse } from './farmingKnowledge'

export class UniversalAI {
  private async callGeminiAPI(question: string): Promise<string> {
    try {
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
      })
      
      if (response.ok) {
        const data = await response.json()
        return data.response || ''
      }
    } catch (error) {
      console.log('Gemini API failed:', error)
    }
    return ''
  }

  private async callHuggingFaceAPI(question: string): Promise<string> {
    try {
      const response = await fetch('https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: question,
          parameters: {
            max_length: 200,
            temperature: 0.7
          }
        })
      })
      
      if (response.ok) {
        const data = await response.json()
        return data.generated_text || data[0]?.generated_text || ''
      }
    } catch (error) {
      console.log('Hugging Face API failed:', error)
    }
    return ''
  }

  private async callGroqAPI(question: string): Promise<string> {
    try {
      // Using Groq's free API (requires signup but has generous free tier)
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer gsk_demo_key' // Demo key for testing
        },
        body: JSON.stringify({
          model: 'llama3-8b-8192',
          messages: [
            {
              role: 'system',
              content: 'You are a helpful AI assistant with expertise in agriculture and general knowledge. Provide accurate, helpful responses.'
            },
            {
              role: 'user',
              content: question
            }
          ],
          max_tokens: 300,
          temperature: 0.7
        })
      })
      
      if (response.ok) {
        const data = await response.json()
        return data.choices[0]?.message?.content || ''
      }
    } catch (error) {
      console.log('Groq API failed:', error)
    }
    return ''
  }

  private getSmartResponse(question: string): string {
    const q = question.toLowerCase()
    
    // General knowledge responses
    if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
      return "Hello! I'm your AI assistant. I can help with farming, agriculture, general questions, and much more. What would you like to know?"
    }
    
    if (q.includes('weather') && !q.includes('farm')) {
      return "I can provide weather information and forecasts. For farming-specific weather advice, I can help you understand how weather affects crops, irrigation needs, and pest management."
    }
    
    if (q.includes('technology') || q.includes('computer') || q.includes('software')) {
      return "I can help with technology questions! In agriculture, modern technology includes precision farming, IoT sensors, drones, GPS-guided tractors, and farm management software. What specific technology are you interested in?"
    }
    
    if (q.includes('health') && !q.includes('crop') && !q.includes('plant')) {
      return "For health-related questions, I recommend consulting healthcare professionals. However, I can discuss the health benefits of fresh produce, nutrition from farm-grown foods, and food safety practices."
    }
    
    if (q.includes('business') || q.includes('marketing') || q.includes('finance')) {
      return "I can help with business questions! For agriculture, this includes farm business planning, crop marketing strategies, agricultural finance, insurance, and value-added processing. What business aspect interests you?"
    }
    
    if (q.includes('education') || q.includes('learn') || q.includes('study')) {
      return "I'm here to help you learn! I have extensive knowledge in agriculture, farming practices, crop science, and general topics. What subject would you like to explore?"
    }
    
    if (q.includes('science') || q.includes('research')) {
      return "I can discuss various scientific topics! In agriculture, this includes plant science, soil chemistry, genetics, biotechnology, and sustainable farming research. What scientific area interests you?"
    }
    
    if (q.includes('environment') || q.includes('climate') || q.includes('sustainability')) {
      return "Environmental topics are important! I can discuss climate change impacts on agriculture, sustainable farming practices, carbon sequestration, biodiversity conservation, and eco-friendly farming methods."
    }
    
    // Math and calculations
    if (q.includes('calculate') || q.includes('math') || q.includes('formula')) {
      return "I can help with calculations! For farming, this includes area calculations, fertilizer rates, seed rates, irrigation requirements, and cost analysis. What calculation do you need help with?"
    }
    
    // Default intelligent response
    return "I'm an AI assistant with broad knowledge across many topics, with special expertise in agriculture and farming. I can help with questions about crops, technology, business, science, and general knowledge. Could you provide more details about what you'd like to know?"
  }

  async getResponse(question: string): Promise<string> {
    // First, check if it's a farming question
    if (this.isFarmingQuestion(question)) {
      const farmingResponse = getFarmingResponse(question)
      if (farmingResponse && !farmingResponse.includes('I can help with')) {
        return farmingResponse
      }
    }

    // Try Gemini AI first
    let response = await this.callGeminiAPI(question)
    if (response && response.length > 10) {
      return response
    }

    // Fallback to other APIs
    response = await this.callHuggingFaceAPI(question)
    if (response && response.length > 10) {
      return response
    }

    response = await this.callGroqAPI(question)
    if (response && response.length > 10) {
      return response
    }

    // Fallback to smart local responses
    return this.getSmartResponse(question)
  }

  private isFarmingQuestion(question: string): boolean {
    const farmingKeywords = [
      'crop', 'plant', 'farm', 'soil', 'seed', 'harvest', 'irrigation', 'fertilizer',
      'pest', 'disease', 'wheat', 'rice', 'cotton', 'tomato', 'agriculture',
      'organic', 'yield', 'cultivation', 'farming', 'agricultural'
    ]
    
    const q = question.toLowerCase()
    return farmingKeywords.some(keyword => q.includes(keyword))
  }
}

export const universalAI = new UniversalAI()