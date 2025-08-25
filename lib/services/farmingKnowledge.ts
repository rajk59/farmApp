export const farmingKnowledge = {
  crops: {
    wheat: {
      planting: "Plant wheat in October-November. Optimal temperature: 15-25°C. Requires well-drained soil with pH 6.0-7.5.",
      watering: "Water immediately after sowing, then weekly. Reduce watering during grain filling stage.",
      fertilizer: "Apply NPK 120:60:40 kg/ha. Use urea for nitrogen, DAP for phosphorus.",
      diseases: "Common diseases: rust, smut, blight. Use fungicides like propiconazole.",
      harvest: "Harvest when moisture content is 12-14%. Usually 4-6 months after planting."
    },
    rice: {
      planting: "Plant rice in June-July (Kharif) or December-January (Rabi). Requires flooded fields.",
      watering: "Maintain 2-5cm water level throughout growing season. Drain before harvest.",
      fertilizer: "Apply NPK 100:50:50 kg/ha. Split nitrogen application in 3 doses.",
      diseases: "Watch for blast, bacterial blight, sheath rot. Use copper-based fungicides.",
      harvest: "Harvest when 80% grains turn golden yellow. Takes 3-6 months depending on variety."
    },
    cotton: {
      planting: "Plant cotton in April-May. Requires warm climate (21-27°C) and 50-100cm rainfall.",
      watering: "Critical watering at flowering and boll development. Avoid waterlogging.",
      fertilizer: "Apply NPK 150:75:75 kg/ha. High potassium requirement for fiber quality.",
      diseases: "Common: bollworm, aphids, whitefly. Use integrated pest management.",
      harvest: "Hand-pick when bolls are fully opened. Multiple pickings required."
    },
    tomato: {
      planting: "Plant tomatoes in nursery first, transplant after 4-6 weeks. Optimal temp: 20-25°C.",
      watering: "Regular watering but avoid waterlogging. Drip irrigation recommended.",
      fertilizer: "Apply NPK 150:100:100 kg/ha. Extra calcium to prevent blossom end rot.",
      diseases: "Watch for blight, wilt, mosaic virus. Use resistant varieties and crop rotation.",
      harvest: "Harvest when fruits are mature but still firm. Pick regularly to encourage production."
    }
  },
  
  soilManagement: {
    testing: "Test soil pH, NPK, organic matter annually. Optimal pH for most crops: 6.0-7.5.",
    improvement: "Add organic matter through compost, farmyard manure. Use green manuring with legumes.",
    erosion: "Prevent erosion with contour farming, terracing, cover crops, and windbreaks.",
    salinity: "For saline soils, use gypsum, improve drainage, grow salt-tolerant crops."
  },

  pestManagement: {
    integrated: "Use IPM: biological control, resistant varieties, cultural practices, minimal pesticides.",
    organic: "Neem oil, bt spray, pheromone traps, beneficial insects like ladybugs.",
    chemical: "Use pesticides only when necessary. Follow label instructions, maintain spray records.",
    prevention: "Crop rotation, field sanitation, proper spacing, timely planting."
  },

  irrigation: {
    methods: "Drip irrigation most efficient (90% efficiency). Sprinkler good for field crops.",
    scheduling: "Water when soil moisture drops to 50% of field capacity. Use tensiometers.",
    conservation: "Mulching reduces water loss by 50%. Use drought-resistant varieties.",
    quality: "Test water for salinity, pH. EC should be <2 dS/m for most crops."
  },

  weather: {
    monitoring: "Use weather stations, mobile apps. Critical for spray timing and irrigation.",
    protection: "Use shade nets for heat, polytunnels for cold, windbreaks for wind damage.",
    adaptation: "Choose climate-resilient varieties. Adjust planting dates based on weather patterns.",
    forecasting: "7-day forecasts reliable for farm planning. Seasonal forecasts for crop selection."
  },

  economics: {
    budgeting: "Calculate cost of cultivation: seeds, fertilizers, labor, irrigation, harvesting.",
    marketing: "Direct marketing gives better prices. Use FPOs for collective bargaining.",
    insurance: "Crop insurance protects against weather risks. PMFBY covers most crops.",
    subsidies: "Available for seeds, fertilizers, equipment. Check with local agriculture office."
  },

  technology: {
    precision: "GPS-guided tractors, variable rate application, soil sensors improve efficiency.",
    drones: "Use for crop monitoring, spraying, mapping. Detect problems early.",
    sensors: "Soil moisture, weather sensors help optimize irrigation and spraying.",
    apps: "Use farm management apps for record keeping, market prices, weather updates."
  }
}

export const getAIResponse = (question: string): string => {
  const q = question.toLowerCase()
  
  // Crop-specific questions
  if (q.includes('wheat')) {
    if (q.includes('plant') || q.includes('sow')) return farmingKnowledge.crops.wheat.planting
    if (q.includes('water') || q.includes('irrigat')) return farmingKnowledge.crops.wheat.watering
    if (q.includes('fertiliz') || q.includes('nutri')) return farmingKnowledge.crops.wheat.fertilizer
    if (q.includes('diseas') || q.includes('pest')) return farmingKnowledge.crops.wheat.diseases
    if (q.includes('harvest')) return farmingKnowledge.crops.wheat.harvest
  }
  
  if (q.includes('rice') || q.includes('paddy')) {
    if (q.includes('plant') || q.includes('sow')) return farmingKnowledge.crops.rice.planting
    if (q.includes('water') || q.includes('irrigat')) return farmingKnowledge.crops.rice.watering
    if (q.includes('fertiliz') || q.includes('nutri')) return farmingKnowledge.crops.rice.fertilizer
    if (q.includes('diseas') || q.includes('pest')) return farmingKnowledge.crops.rice.diseases
    if (q.includes('harvest')) return farmingKnowledge.crops.rice.harvest
  }
  
  if (q.includes('cotton')) {
    if (q.includes('plant') || q.includes('sow')) return farmingKnowledge.crops.cotton.planting
    if (q.includes('water') || q.includes('irrigat')) return farmingKnowledge.crops.cotton.watering
    if (q.includes('fertiliz') || q.includes('nutri')) return farmingKnowledge.crops.cotton.fertilizer
    if (q.includes('diseas') || q.includes('pest')) return farmingKnowledge.crops.cotton.diseases
    if (q.includes('harvest')) return farmingKnowledge.crops.cotton.harvest
  }
  
  if (q.includes('tomato')) {
    if (q.includes('plant') || q.includes('sow')) return farmingKnowledge.crops.tomato.planting
    if (q.includes('water') || q.includes('irrigat')) return farmingKnowledge.crops.tomato.watering
    if (q.includes('fertiliz') || q.includes('nutri')) return farmingKnowledge.crops.tomato.fertilizer
    if (q.includes('diseas') || q.includes('pest')) return farmingKnowledge.crops.tomato.diseases
    if (q.includes('harvest')) return farmingKnowledge.crops.tomato.harvest
  }
  
  // General farming topics
  if (q.includes('soil')) {
    if (q.includes('test')) return farmingKnowledge.soilManagement.testing
    if (q.includes('improv') || q.includes('fertil')) return farmingKnowledge.soilManagement.improvement
    if (q.includes('erosion')) return farmingKnowledge.soilManagement.erosion
    if (q.includes('salin') || q.includes('salt')) return farmingKnowledge.soilManagement.salinity
  }
  
  if (q.includes('pest') || q.includes('insect') || q.includes('bug')) {
    if (q.includes('organic') || q.includes('natural')) return farmingKnowledge.pestManagement.organic
    if (q.includes('integrated') || q.includes('ipm')) return farmingKnowledge.pestManagement.integrated
    if (q.includes('prevent')) return farmingKnowledge.pestManagement.prevention
    return farmingKnowledge.pestManagement.chemical
  }
  
  if (q.includes('water') || q.includes('irrigat')) {
    if (q.includes('method') || q.includes('type')) return farmingKnowledge.irrigation.methods
    if (q.includes('when') || q.includes('schedul')) return farmingKnowledge.irrigation.scheduling
    if (q.includes('save') || q.includes('conserv')) return farmingKnowledge.irrigation.conservation
    if (q.includes('quality')) return farmingKnowledge.irrigation.quality
  }
  
  if (q.includes('weather') || q.includes('climate')) {
    if (q.includes('monitor')) return farmingKnowledge.weather.monitoring
    if (q.includes('protect')) return farmingKnowledge.weather.protection
    if (q.includes('adapt')) return farmingKnowledge.weather.adaptation
    if (q.includes('forecast')) return farmingKnowledge.weather.forecasting
  }
  
  if (q.includes('cost') || q.includes('price') || q.includes('money') || q.includes('profit')) {
    if (q.includes('budget')) return farmingKnowledge.economics.budgeting
    if (q.includes('market') || q.includes('sell')) return farmingKnowledge.economics.marketing
    if (q.includes('insurance')) return farmingKnowledge.economics.insurance
    if (q.includes('subsidy') || q.includes('scheme')) return farmingKnowledge.economics.subsidies
  }
  
  if (q.includes('technology') || q.includes('modern') || q.includes('digital')) {
    if (q.includes('precision')) return farmingKnowledge.technology.precision
    if (q.includes('drone')) return farmingKnowledge.technology.drones
    if (q.includes('sensor')) return farmingKnowledge.technology.sensors
    if (q.includes('app')) return farmingKnowledge.technology.apps
  }
  
  // Seasonal advice
  if (q.includes('monsoon') || q.includes('rainy')) {
    return "During monsoon: Ensure proper drainage, watch for fungal diseases, avoid over-fertilization. Plant kharif crops like rice, cotton, sugarcane."
  }
  
  if (q.includes('winter') || q.includes('rabi')) {
    return "Winter season (Rabi): Plant wheat, barley, peas, mustard. Protect crops from frost. Reduce watering frequency."
  }
  
  if (q.includes('summer') || q.includes('zaid')) {
    return "Summer season (Zaid): Grow heat-tolerant crops like fodder, vegetables. Increase irrigation frequency. Use mulching to conserve moisture."
  }
  
  // Default responses for common farming questions
  if (q.includes('start') || q.includes('begin')) {
    return "To start farming: 1) Test your soil, 2) Choose suitable crops for your climate, 3) Prepare land properly, 4) Source quality seeds, 5) Plan irrigation, 6) Learn about local pests and diseases."
  }
  
  if (q.includes('organic')) {
    return "Organic farming: Use compost, farmyard manure, green manure. Avoid synthetic pesticides. Use neem, bt spray for pest control. Maintain soil health with crop rotation."
  }
  
  if (q.includes('yield') || q.includes('production')) {
    return "To increase yield: Use quality seeds, balanced fertilization, proper spacing, timely irrigation, pest management, and harvest at right time. Soil health is crucial."
  }
  
  // Default response
  return "I can help with crop cultivation, soil management, pest control, irrigation, weather planning, and farm economics. Please ask specific questions about farming practices, and I'll provide detailed guidance based on agricultural best practices."
}