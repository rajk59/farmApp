export const getSmartAIResponse = (question: string): string => {
  const q = question.toLowerCase()
  
  // Farming and Agriculture
  if (q.includes('wheat')) {
    if (q.includes('grow') || q.includes('plant')) return 'To grow wheat: Plant in October-November in well-drained soil with pH 6.0-7.5. Use quality seeds, apply NPK fertilizer (120:60:40 kg/ha), and ensure proper irrigation. Harvest when moisture content is 12-14%.'
    if (q.includes('disease')) return 'Common wheat diseases include rust, smut, and blight. Prevent with crop rotation, resistant varieties, and fungicides like propiconazole when needed.'
    return 'Wheat is a cereal grain grown worldwide. It requires cool, moist conditions for planting and warm, dry weather for harvesting. Major varieties include hard red winter, soft red winter, and durum wheat.'
  }
  
  if (q.includes('rice')) {
    if (q.includes('grow') || q.includes('plant')) return 'Rice cultivation: Plant in June-July in flooded fields. Maintain 2-5cm water level throughout growing season. Use transplanting method for better yields. Harvest when 80% grains turn golden yellow.'
    if (q.includes('water')) return 'Rice requires continuous flooding during growth. Maintain 2-5cm water depth, drain fields 2 weeks before harvest. Water management is crucial for yield and quality.'
    return 'Rice is a staple food crop grown in flooded fields. It requires warm climate, abundant water, and fertile soil. Major types include indica, japonica, and aromatic varieties.'
  }
  
  if (q.includes('cotton')) {
    return 'Cotton grows best in warm climate (21-27°C) with 50-100cm rainfall. Plant in April-May, requires deep, well-drained soil. Apply high potassium fertilizer for fiber quality. Hand-pick when bolls open fully.'
  }
  
  if (q.includes('tomato')) {
    return 'Tomato cultivation: Start in nursery, transplant after 4-6 weeks. Needs 20-25°C temperature, regular watering without waterlogging. Apply balanced NPK fertilizer and extra calcium. Harvest when fruits are mature but firm.'
  }
  
  if (q.includes('soil')) {
    if (q.includes('test')) return 'Soil testing: Check pH, NPK levels, organic matter annually. Collect samples from multiple spots, 6 inches deep. Optimal pH for most crops is 6.0-7.5. Test before planting season.'
    if (q.includes('improve')) return 'Improve soil fertility: Add organic matter (compost, farmyard manure), practice crop rotation with legumes, use cover crops, maintain proper drainage, and apply lime for acidic soils.'
    return 'Soil is the foundation of agriculture. Good soil has proper pH (6.0-7.5), adequate nutrients (NPK), organic matter (3-5%), good drainage, and beneficial microorganisms.'
  }
  
  if (q.includes('pest') || q.includes('insect')) {
    if (q.includes('organic') || q.includes('natural')) return 'Organic pest control: Use neem oil, bt spray, pheromone traps, beneficial insects (ladybugs, lacewings), companion planting, and crop rotation. Encourage natural predators.'
    return 'Integrated Pest Management (IPM): Combine biological control, resistant varieties, cultural practices, and minimal pesticide use. Monitor regularly, identify pests correctly, and use targeted treatments.'
  }
  
  if (q.includes('irrigation') || q.includes('water')) {
    return 'Irrigation methods: Drip irrigation (90% efficient), sprinkler systems for field crops, flood irrigation for rice. Schedule based on soil moisture, crop stage, and weather. Use mulching to conserve water.'
  }
  
  if (q.includes('fertilizer') || q.includes('nutrient')) {
    return 'Fertilizer application: Use soil test results to determine NPK needs. Apply organic fertilizers (compost, manure) for long-term soil health. Split nitrogen application for better uptake. Time application with crop growth stages.'
  }
  
  // Science and Technology
  if (q.includes('photosynthesis')) {
    return 'Photosynthesis is the process where plants convert sunlight, carbon dioxide, and water into glucose and oxygen. It occurs in chloroplasts using chlorophyll. The equation: 6CO2 + 6H2O + light energy → C6H12O6 + 6O2.'
  }
  
  if (q.includes('climate change')) {
    return 'Climate change affects agriculture through altered rainfall patterns, temperature extremes, increased pest pressure, and soil degradation. Adaptation strategies include drought-resistant crops, efficient irrigation, and sustainable farming practices.'
  }
  
  if (q.includes('technology') || q.includes('modern')) {
    return 'Modern farming technology includes GPS-guided tractors, drones for crop monitoring, soil sensors, precision agriculture, satellite imagery, and farm management software. These tools optimize inputs and increase efficiency.'
  }
  
  if (q.includes('drone')) {
    return 'Agricultural drones are used for crop monitoring, pest detection, spraying pesticides, mapping fields, and assessing crop health. They provide real-time data and reduce labor costs while improving precision.'
  }
  
  // Business and Economics
  if (q.includes('business') || q.includes('plan')) {
    return 'Farm business planning: Calculate production costs (seeds, fertilizers, labor), analyze market prices, plan crop rotation, consider insurance, maintain financial records, and explore value-addition opportunities.'
  }
  
  if (q.includes('market') || q.includes('price')) {
    return 'Agricultural marketing: Study market trends, use direct selling for better prices, join farmer producer organizations (FPOs), maintain quality standards, and explore online platforms for wider reach.'
  }
  
  if (q.includes('insurance')) {
    return 'Crop insurance protects against weather risks, pests, and diseases. PMFBY (Pradhan Mantri Fasal Bima Yojana) covers most crops in India. Premium is subsidized by government. Claim process requires proper documentation.'
  }
  
  // Environment and Sustainability
  if (q.includes('organic')) {
    return 'Organic farming uses natural inputs: compost, farmyard manure, green manure, biological pest control, and crop rotation. Avoid synthetic chemicals. Certification required for premium markets. Focus on soil health and biodiversity.'
  }
  
  if (q.includes('sustainable')) {
    return 'Sustainable agriculture maintains productivity while preserving environment. Practices include crop rotation, integrated pest management, water conservation, soil health management, and reduced chemical inputs.'
  }
  
  // General Science
  if (q.includes('physics')) {
    return 'Physics in agriculture: Understanding light for photosynthesis, water pressure for irrigation systems, soil mechanics for tillage, and weather patterns for crop planning. Physics principles help optimize farming operations.'
  }
  
  if (q.includes('chemistry')) {
    return 'Agricultural chemistry involves soil nutrients (NPK), pH management, fertilizer reactions, pesticide chemistry, and plant biochemistry. Understanding chemical processes helps in nutrient management and crop protection.'
  }
  
  if (q.includes('biology')) {
    return 'Agricultural biology covers plant physiology, genetics, soil microbiology, pest biology, and ecosystem interactions. Knowledge of biological processes is essential for crop improvement and sustainable farming.'
  }
  
  // Mathematics and Calculations
  if (q.includes('calculate') || q.includes('area')) {
    return 'Farm calculations: Area = length × width (rectangular), Area = πr² (circular). Seed rate = (Area × recommended rate per unit). Fertilizer calculation based on soil test and crop requirement. Use conversion factors for different units.'
  }
  
  // Weather and Climate
  if (q.includes('weather')) {
    return 'Weather monitoring is crucial for farming decisions. Track temperature, rainfall, humidity, and wind speed. Use weather forecasts for irrigation scheduling, pest management, and harvest planning. Install weather stations for local data.'
  }
  
  // General Greetings and Help
  if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
    return 'Hello! I\'m your AI farming assistant with comprehensive knowledge in agriculture, science, technology, and business. I can help with crop cultivation, soil management, pest control, modern farming techniques, and much more. What would you like to know?'
  }
  
  if (q.includes('help') || q.includes('what can you do')) {
    return 'I can help you with: 🌾 Crop cultivation and management, 🌱 Soil health and fertilization, 🐛 Pest and disease control, 💧 Irrigation and water management, 🚜 Modern farming technology, 📊 Farm business planning, 🌍 Sustainable agriculture, 🔬 Agricultural science, and much more!'
  }
  
  // Default response
  return 'I\'m here to help with all your farming and agricultural questions! I have extensive knowledge about crop cultivation, soil management, pest control, irrigation, modern farming technology, agricultural business, and scientific principles. Please ask me something specific, and I\'ll provide detailed, practical guidance.'
}