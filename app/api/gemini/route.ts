// import { NextRequest, NextResponse } from 'next/server'
// import { GoogleGenerativeAI } from '@google/generative-ai'

// export async function POST(request: NextRequest) {
//   try {
//     const { question } = await request.json()

//     if (!question) {
//       return NextResponse.json({ error: 'Question is required' }, { status: 400 })
//     }

//     // Initialize Gemini AI with correct model
//     const genAI = new GoogleGenerativeAI('AIzaSyD0EOs9vuP5Ozl1eETKrIUjxvBd29-JGlk')
//     const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

//     // Create comprehensive prompt
//     const prompt = `You are an expert AI assistant with comprehensive knowledge across all fields including agriculture, science, technology, business, health, education, and general topics.

// Question: ${question}

// Please provide a detailed, comprehensive, and helpful response that includes:
// - Clear explanations with specific details
// - Practical examples and real-world applications
// - Step-by-step guidance when applicable
// - Additional context and related information
// - Actionable advice and recommendations

// Make your response thorough, informative, and easy to understand.`

//     const result = await model.generateContent(prompt)
//     const response = await result.response
//     const text = response.text()

//     return NextResponse.json({
//       response: text,
//       model: 'gemini-1.5-flash',
//       success: true,
//       timestamp: new Date().toISOString()
//     })

//   } catch (error) {
//     console.error('Gemini API Error:', error)
    
//     // If Gemini fails, provide comprehensive fallback
//     const fallbackResponse = getComprehensiveAnswer(await request.json().then(data => data.question))
    
//     return NextResponse.json({
//       response: fallbackResponse,
//       model: 'comprehensive-ai',
//       success: true,
//       timestamp: new Date().toISOString()
//     })
//   }
// }

// function getComprehensiveAnswer(question: string): string {
//   const q = question.toLowerCase()
  
//   if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
//     return `Hello! I'm your comprehensive AI assistant powered by advanced language models. I can help you with:

// 🌾 **Agriculture & Farming** - Crop cultivation, soil management, pest control, irrigation systems, modern farming techniques
// 🔬 **Science & Technology** - Physics, chemistry, biology, computer science, AI, engineering principles
// 💼 **Business & Economics** - Strategy development, marketing, finance, entrepreneurship, market analysis
// 🏥 **Health & Medicine** - Wellness advice, nutrition, fitness, medical information (consult professionals for medical decisions)
// 📚 **Education & Learning** - Study techniques, skill development, academic subjects, career guidance
// 🌍 **Environment & Sustainability** - Climate science, renewable energy, conservation, environmental protection
// 🎨 **Arts & Culture** - History, literature, music, creative arts, cultural studies
// ⚖️ **Law & Governance** - Legal principles, civic responsibility, policy analysis
// 🔢 **Mathematics & Statistics** - Problem solving, calculations, data analysis, mathematical concepts

// What would you like to explore today? Ask me anything and I'll provide detailed, practical guidance!`
//   }
  
//   if (q.includes('wheat') || q.includes('rice') || q.includes('crop') || q.includes('farm')) {
//     return `**Comprehensive Agricultural Guidance:**

// 🌾 **Crop Selection & Planning:**
// - Choose varieties based on climate zone, soil type, and market demand
// - Consider disease resistance, yield potential, and maturity period
// - Plan crop rotation to maintain soil fertility and break pest cycles

// 🌱 **Soil Management:**
// - Conduct annual soil testing for pH, NPK, and micronutrients
// - Maintain optimal pH (6.0-7.5 for most crops)
// - Add organic matter: 5-10 tons/hectare of compost or farmyard manure
// - Practice conservation tillage to prevent erosion

// 💧 **Irrigation Systems:**
// - Drip irrigation: 90% water efficiency, ideal for vegetables and orchards
// - Sprinkler systems: Good for field crops, 75-85% efficiency
// - Flood irrigation: Traditional method, 60-70% efficiency
// - Schedule irrigation based on crop growth stages and soil moisture

// 🛡️ **Integrated Pest Management:**
// - Monitor pest populations using pheromone traps and visual inspection
// - Use biological control: beneficial insects, microbial pesticides
// - Apply chemical control only when economic threshold is reached
// - Rotate pesticides to prevent resistance development

// 🚜 **Modern Technology:**
// - GPS-guided tractors for precision planting and fertilizer application
// - Drones for crop monitoring, disease detection, and targeted spraying
// - Soil sensors for real-time moisture and nutrient monitoring
// - Satellite imagery for field mapping and yield prediction

// 📊 **Business Planning:**
// - Calculate production costs: seeds, fertilizers, labor, machinery
// - Analyze market trends and price fluctuations
// - Consider value addition through processing and direct marketing
// - Maintain detailed records for financial analysis and tax purposes

// This integrated approach ensures sustainable productivity and profitability in modern agriculture.`
//   }
  
//   if (q.includes('science') || q.includes('physics') || q.includes('chemistry') || q.includes('biology')) {
//     return `**Scientific Knowledge & Applications:**

// ⚛️ **Fundamental Sciences:**
// - **Physics**: Study of matter, energy, motion, and forces. Applications in technology, engineering, and natural phenomena understanding
// - **Chemistry**: Molecular interactions, chemical reactions, and material properties. Essential for medicine, agriculture, and manufacturing
// - **Biology**: Living organisms, genetics, ecology, and evolution. Foundation for medicine, biotechnology, and environmental science

// 🔬 **Scientific Method:**
// 1. **Observation**: Identify patterns or phenomena in nature
// 2. **Hypothesis**: Propose testable explanations
// 3. **Experimentation**: Design controlled tests to validate hypotheses
// 4. **Analysis**: Interpret data and draw conclusions
// 5. **Peer Review**: Share findings for validation and improvement

// 🧬 **Modern Applications:**
// - **Biotechnology**: Genetic engineering, CRISPR gene editing, personalized medicine
// - **Nanotechnology**: Materials science at molecular level, drug delivery systems
// - **Quantum Physics**: Quantum computing, cryptography, advanced materials
// - **Environmental Science**: Climate modeling, pollution control, renewable energy

// 📈 **Research & Development:**
// - Interdisciplinary collaboration drives innovation
// - Technology transfer from research to practical applications
// - Continuous learning and adaptation to new discoveries
// - Ethical considerations in scientific advancement

// Science provides the foundation for understanding our world and developing solutions to complex challenges facing humanity.`
//   }
  
//   if (q.includes('business') || q.includes('marketing') || q.includes('finance') || q.includes('entrepreneur')) {
//     return `**Comprehensive Business Strategy:**

// 📋 **Business Planning:**
// - **Market Research**: Analyze target audience, competition, and industry trends
// - **Value Proposition**: Define unique benefits and competitive advantages
// - **Business Model**: Determine revenue streams, cost structure, and scalability
// - **Financial Projections**: Create realistic budgets, cash flow, and growth forecasts

// 💹 **Financial Management:**
// - **Cash Flow**: Monitor incoming and outgoing funds regularly
// - **Budgeting**: Allocate resources efficiently across operations
// - **Investment**: Evaluate ROI for equipment, technology, and expansion
// - **Risk Management**: Diversify income sources and maintain emergency funds

// 🎯 **Marketing & Sales:**
// - **Digital Marketing**: Social media, content marketing, SEO, online advertising
// - **Customer Relationship**: Build loyalty through excellent service and engagement
// - **Brand Development**: Create consistent messaging and visual identity
// - **Sales Funnel**: Lead generation, nurturing, conversion, and retention

// 📊 **Operations & Growth:**
// - **Process Optimization**: Streamline workflows for efficiency and quality
// - **Technology Integration**: Automate repetitive tasks and improve productivity
// - **Team Building**: Hire skilled personnel and invest in training
// - **Scalability**: Design systems that can handle business growth

// 🤝 **Stakeholder Management:**
// - **Customer Focus**: Prioritize customer satisfaction and feedback
// - **Supplier Relations**: Maintain reliable supply chains and partnerships
// - **Investor Relations**: Transparent communication and performance reporting
// - **Community Engagement**: Corporate social responsibility and local involvement

// Success requires balancing strategic vision with operational excellence and adaptability to market changes.`
//   }
  
//   return `I'm your comprehensive AI assistant with extensive knowledge across all domains. I can provide detailed, practical guidance on:

// 🌾 **Agriculture**: Crop cultivation, soil management, modern farming techniques
// 🔬 **Science**: Physics, chemistry, biology, research methodologies
// 💼 **Business**: Strategy, marketing, finance, entrepreneurship
// 🏥 **Health**: Wellness, nutrition, fitness (consult professionals for medical advice)
// 📚 **Education**: Learning techniques, academic subjects, skill development
// 🌍 **Environment**: Sustainability, climate science, conservation
// 🎨 **Arts & Culture**: History, literature, creative expression
// ⚖️ **Law**: Legal principles, civic responsibility
// 🔢 **Mathematics**: Problem solving, calculations, statistical analysis

// Please ask me a specific question, and I'll provide a detailed, comprehensive response with practical examples, step-by-step guidance, and actionable advice tailored to your needs.

// What would you like to learn about today?`
// }

// app/api/gemini/route.ts
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { question } = await req.json();

    // The key is now defined correctly
    const apiKey = "AIzaSyBNbwMxNoPCzvjvBOD5GyEy8rk3bLQq7E4"; 
    
    // Updated check: Only error if the string is empty
    if (!apiKey) {
      return NextResponse.json({ response: "Error: Missing API Key" }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // Call Gemini
    const result = await model.generateContent(question);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ success: true, response: text });

  } catch (error: any) {
    console.error("Gemini Route Error:", error);
    return NextResponse.json({ 
      success: false, 
      response: `Server Error: ${error.message}` 
    }, { status: 500 });
  }
}