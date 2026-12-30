const irrigationData = {
  // Comprehensive dataset for Indian crops and soil types
  "Rice": {
    // Primary Soil Orders (USDA Soil Taxonomy)
    "Alfisols": {
      waterPerIrrigation: "1100 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "20900 liters/hectare (for full season)",
      irrigationCycles: 19,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Andisols": {
      waterPerIrrigation: "950 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "19475 liters/hectare (for full season)",
      irrigationCycles: 20.5,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Aridisols": {
      waterPerIrrigation: "1400 liters/hectare",
      irrigationFrequency: "4 days",
      totalWaterRequirement: "25200 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Entisols": {
      waterPerIrrigation: "800 liters/hectare",
      irrigationFrequency: "4 days",
      totalWaterRequirement: "19200 liters/hectare (for full season)",
      irrigationCycles: 24,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Histosols": {
      waterPerIrrigation: "700 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "16800 liters/hectare (for full season)",
      irrigationCycles: 24,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Inceptisols": {
      waterPerIrrigation: "1000 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "20000 liters/hectare (for full season)",
      irrigationCycles: 20,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Mollisols": {
      waterPerIrrigation: "1150 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "21850 liters/hectare (for full season)",
      irrigationCycles: 19,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Oxisols": {
      waterPerIrrigation: "900 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "18900 liters/hectare (for full season)",
      irrigationCycles: 21,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Spodosols": {
      waterPerIrrigation: "850 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "17850 liters/hectare (for full season)",
      irrigationCycles: 21,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Ultisols": {
      waterPerIrrigation: "950 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "19950 liters/hectare (for full season)",
      irrigationCycles: 21,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Vertisols": {
      waterPerIrrigation: "1300 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "23400 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    // FAO World Reference Base Soil Groups
    "Acrisols": {
      waterPerIrrigation: "920 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "19320 liters/hectare (for full season)",
      irrigationCycles: 21,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Alisols": {
      waterPerIrrigation: "980 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "20580 liters/hectare (for full season)",
      irrigationCycles: 21,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Arenosols": {
      waterPerIrrigation: "750 liters/hectare",
      irrigationFrequency: "3 days",
      totalWaterRequirement: "18000 liters/hectare (for full season)",
      irrigationCycles: 24,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Calcisols": {
      waterPerIrrigation: "1250 liters/hectare",
      irrigationFrequency: "7 days",
      totalWaterRequirement: "22500 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Cambisols": {
      waterPerIrrigation: "1000 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "20000 liters/hectare (for full season)",
      irrigationCycles: 20,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Chernozems": {
      waterPerIrrigation: "1200 liters/hectare",
      irrigationFrequency: "7 days",
      totalWaterRequirement: "21600 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Ferralsols": {
      waterPerIrrigation: "850 liters/hectare",
      irrigationFrequency: "4 days",
      totalWaterRequirement: "18700 liters/hectare (for full season)",
      irrigationCycles: 22,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Fluvisols": {
      waterPerIrrigation: "1050 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "20475 liters/hectare (for full season)",
      irrigationCycles: 19.5,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Gleysols": {
      waterPerIrrigation: "600 liters/hectare",
      irrigationFrequency: "10 days",
      totalWaterRequirement: "14400 liters/hectare (for full season)",
      irrigationCycles: 24,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Gypsisols": {
      waterPerIrrigation: "1350 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "24300 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Kastanozems": {
      waterPerIrrigation: "1100 liters/hectare",
      irrigationFrequency: "7 days",
      totalWaterRequirement: "19800 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Leptosols": {
      waterPerIrrigation: "900 liters/hectare",
      irrigationFrequency: "4 days",
      totalWaterRequirement: "19800 liters/hectare (for full season)",
      irrigationCycles: 22,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Luvisols": {
      waterPerIrrigation: "1100 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "20900 liters/hectare (for full season)",
      irrigationCycles: 19,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Nitisols": {
      waterPerIrrigation: "950 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "19950 liters/hectare (for full season)",
      irrigationCycles: 21,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Phaeozems": {
      waterPerIrrigation: "1150 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "21850 liters/hectare (for full season)",
      irrigationCycles: 19,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Planosols": {
      waterPerIrrigation: "800 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "17600 liters/hectare (for full season)",
      irrigationCycles: 22,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Podzols": {
      waterPerIrrigation: "850 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "17850 liters/hectare (for full season)",
      irrigationCycles: 21,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Regosols": {
      waterPerIrrigation: "800 liters/hectare",
      irrigationFrequency: "4 days",
      totalWaterRequirement: "19200 liters/hectare (for full season)",
      irrigationCycles: 24,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Solonchaks": {
      waterPerIrrigation: "1500 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "27000 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Solonetz": {
      waterPerIrrigation: "1400 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "25200 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Stagnosols": {
      waterPerIrrigation: "700 liters/hectare",
      irrigationFrequency: "9 days",
      totalWaterRequirement: "15400 liters/hectare (for full season)",
      irrigationCycles: 22,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Umbrisols": {
      waterPerIrrigation: "950 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "19950 liters/hectare (for full season)",
      irrigationCycles: 21,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    // Additional FAO World Reference Base Soil Groups
    "Cryosols": {
      waterPerIrrigation: "600 liters/hectare",
      irrigationFrequency: "12 days",
      totalWaterRequirement: "14400 liters/hectare (for full season)",
      irrigationCycles: 24,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Durisols": {
      waterPerIrrigation: "1300 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "23400 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Plinthosols": {
      waterPerIrrigation: "900 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "18900 liters/hectare (for full season)",
      irrigationCycles: 21,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Retisols": {
      waterPerIrrigation: "950 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "19950 liters/hectare (for full season)",
      irrigationCycles: 21,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Technosols": {
      waterPerIrrigation: "1000 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "20000 liters/hectare (for full season)",
      irrigationCycles: 20,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Anthrosols": {
      waterPerIrrigation: "1000 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "20000 liters/hectare (for full season)",
      irrigationCycles: 20,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    // Traditional/Regional Soil Types
    "Clay": {
      waterPerIrrigation: "1200 liters/hectare",
      irrigationFrequency: "7 days",
      totalWaterRequirement: "21600 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Sandy": {
      waterPerIrrigation: "800 liters/hectare",
      irrigationFrequency: "4 days",
      totalWaterRequirement: "19200 liters/hectare (for full season)",
      irrigationCycles: 24,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Loamy": {
      waterPerIrrigation: "1000 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "20000 liters/hectare (for full season)",
      irrigationCycles: 20,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Red soil": {
      waterPerIrrigation: "900 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "18900 liters/hectare (for full season)",
      irrigationCycles: 21,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Black soil": {
      waterPerIrrigation: "1100 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "20900 liters/hectare (for full season)",
      irrigationCycles: 19,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Alluvial soil": {
      waterPerIrrigation: "1050 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "20475 liters/hectare (for full season)",
      irrigationCycles: 19.5,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    // Additional Global Soil Types
    "Laterite": {
      waterPerIrrigation: "850 liters/hectare",
      irrigationFrequency: "4 days",
      totalWaterRequirement: "18700 liters/hectare (for full season)",
      irrigationCycles: 22,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Peat": {
      waterPerIrrigation: "600 liters/hectare",
      irrigationFrequency: "10 days",
      totalWaterRequirement: "14400 liters/hectare (for full season)",
      irrigationCycles: 24,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Saline": {
      waterPerIrrigation: "1600 liters/hectare",
      irrigationFrequency: "4 days",
      totalWaterRequirement: "28800 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Alkaline": {
      waterPerIrrigation: "1200 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "21600 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Acidic": {
      waterPerIrrigation: "950 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "19950 liters/hectare (for full season)",
      irrigationCycles: 21,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Volcanic": {
      waterPerIrrigation: "950 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "19475 liters/hectare (for full season)",
      irrigationCycles: 20.5,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Desert": {
      waterPerIrrigation: "1800 liters/hectare",
      irrigationFrequency: "3 days",
      totalWaterRequirement: "32400 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Tundra": {
      waterPerIrrigation: "500 liters/hectare",
      irrigationFrequency: "12 days",
      totalWaterRequirement: "12000 liters/hectare (for full season)",
      irrigationCycles: 24,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Prairie": {
      waterPerIrrigation: "1100 liters/hectare",
      irrigationFrequency: "7 days",
      totalWaterRequirement: "19800 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Forest": {
      waterPerIrrigation: "900 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "18900 liters/hectare (for full season)",
      irrigationCycles: 21,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Mountain": {
      waterPerIrrigation: "800 liters/hectare",
      irrigationFrequency: "4 days",
      totalWaterRequirement: "17600 liters/hectare (for full season)",
      irrigationCycles: 22,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Coastal": {
      waterPerIrrigation: "1300 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "23400 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Wetland": {
      waterPerIrrigation: "400 liters/hectare",
      irrigationFrequency: "12 days",
      totalWaterRequirement: "9600 liters/hectare (for full season)",
      irrigationCycles: 24,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Permafrost": {
      waterPerIrrigation: "300 liters/hectare",
      irrigationFrequency: "15 days",
      totalWaterRequirement: "7200 liters/hectare (for full season)",
      irrigationCycles: 24,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Tropical": {
      waterPerIrrigation: "1200 liters/hectare",
      irrigationFrequency: "4 days",
      totalWaterRequirement: "21600 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Temperate": {
      waterPerIrrigation: "1000 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "20000 liters/hectare (for full season)",
      irrigationCycles: 20,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Boreal": {
      waterPerIrrigation: "800 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "17600 liters/hectare (for full season)",
      irrigationCycles: 22,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Organic": {
      waterPerIrrigation: "700 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "16800 liters/hectare (for full season)",
      irrigationCycles: 24,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Calcareous": {
      waterPerIrrigation: "1200 liters/hectare",
      irrigationFrequency: "7 days",
      totalWaterRequirement: "21600 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Silty": {
      waterPerIrrigation: "1050 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "20475 liters/hectare (for full season)",
      irrigationCycles: 19.5,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Gravelly": {
      waterPerIrrigation: "900 liters/hectare",
      irrigationFrequency: "4 days",
      totalWaterRequirement: "19800 liters/hectare (for full season)",
      irrigationCycles: 22,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Rocky": {
      waterPerIrrigation: "1100 liters/hectare",
      irrigationFrequency: "3 days",
      totalWaterRequirement: "24200 liters/hectare (for full season)",
      irrigationCycles: 22,
      criticalStages: ["Seedling", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    }
  },
  "Wheat": {
    "Clay": {
      waterPerIrrigation: "800 liters/hectare",
      irrigationFrequency: "10 days",
      totalWaterRequirement: "12800 liters/hectare (for full season)",
      irrigationCycles: 16,
      criticalStages: ["Crown root initiation", "Tillering", "Jointing", "Flowering", "Grain filling"],
      season: "Rabi"
    },
    "Sandy": {
      waterPerIrrigation: "600 liters/hectare",
      irrigationFrequency: "7 days",
      totalWaterRequirement: "12600 liters/hectare (for full season)",
      irrigationCycles: 21,
      criticalStages: ["Crown root initiation", "Tillering", "Jointing", "Flowering", "Grain filling"],
      season: "Rabi"
    },
    "Loamy": {
      waterPerIrrigation: "700 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "12600 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Crown root initiation", "Tillering", "Jointing", "Flowering", "Grain filling"],
      season: "Rabi"
    },
    "Red soil": {
      waterPerIrrigation: "650 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "12350 liters/hectare (for full season)",
      irrigationCycles: 19,
      criticalStages: ["Crown root initiation", "Tillering", "Jointing", "Flowering", "Grain filling"],
      season: "Rabi"
    },
    "Black soil": {
      waterPerIrrigation: "750 liters/hectare",
      irrigationFrequency: "9 days",
      totalWaterRequirement: "12750 liters/hectare (for full season)",
      irrigationCycles: 17,
      criticalStages: ["Crown root initiation", "Tillering", "Jointing", "Flowering", "Grain filling"],
      season: "Rabi"
    },
    "Alluvial soil": {
      waterPerIrrigation: "725 liters/hectare",
      irrigationFrequency: "9 days",
      totalWaterRequirement: "12625 liters/hectare (for full season)",
      irrigationCycles: 17.4,
      criticalStages: ["Crown root initiation", "Tillering", "Jointing", "Flowering", "Grain filling"],
      season: "Rabi"
    }
  },
  "Maize": {
    "Clay": {
      waterPerIrrigation: "900 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "14400 liters/hectare (for full season)",
      irrigationCycles: 16,
      criticalStages: ["Germination", "Knee high", "Tasseling", "Silking", "Grain filling"],
      season: "Kharif/Rabi/Zaid"
    },
    "Sandy": {
      waterPerIrrigation: "700 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "14000 liters/hectare (for full season)",
      irrigationCycles: 20,
      criticalStages: ["Germination", "Knee high", "Tasseling", "Silking", "Grain filling"],
      season: "Kharif/Rabi/Zaid"
    },
    "Loamy": {
      waterPerIrrigation: "800 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "14400 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Germination", "Knee high", "Tasseling", "Silking", "Grain filling"],
      season: "Kharif/Rabi/Zaid"
    },
    "Red soil": {
      waterPerIrrigation: "750 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "13500 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Germination", "Knee high", "Tasseling", "Silking", "Grain filling"],
      season: "Kharif/Rabi/Zaid"
    },
    "Black soil": {
      waterPerIrrigation: "850 liters/hectare",
      irrigationFrequency: "7 days",
      totalWaterRequirement: "14450 liters/hectare (for full season)",
      irrigationCycles: 17,
      criticalStages: ["Germination", "Knee high", "Tasseling", "Silking", "Grain filling"],
      season: "Kharif/Rabi/Zaid"
    },
    "Alluvial soil": {
      waterPerIrrigation: "825 liters/hectare",
      irrigationFrequency: "7 days",
      totalWaterRequirement: "14025 liters/hectare (for full season)",
      irrigationCycles: 17,
      criticalStages: ["Germination", "Knee high", "Tasseling", "Silking", "Grain filling"],
      season: "Kharif/Rabi/Zaid"
    }
  },
  "Cotton": {
    "Clay": {
      waterPerIrrigation: "1500 liters/hectare",
      irrigationFrequency: "12 days",
      totalWaterRequirement: "27000 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Germination", "Squaring", "Flowering", "Boll development", "Boll opening"],
      season: "Kharif"
    },
    "Sandy": {
      waterPerIrrigation: "1200 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "26400 liters/hectare (for full season)",
      irrigationCycles: 22,
      criticalStages: ["Germination", "Squaring", "Flowering", "Boll development", "Boll opening"],
      season: "Kharif"
    },
    "Loamy": {
      waterPerIrrigation: "1350 liters/hectare",
      irrigationFrequency: "10 days",
      totalWaterRequirement: "27000 liters/hectare (for full season)",
      irrigationCycles: 20,
      criticalStages: ["Germination", "Squaring", "Flowering", "Boll development", "Boll opening"],
      season: "Kharif"
    },
    "Red soil": {
      waterPerIrrigation: "1250 liters/hectare",
      irrigationFrequency: "9 days",
      totalWaterRequirement: "25000 liters/hectare (for full season)",
      irrigationCycles: 20,
      criticalStages: ["Germination", "Squaring", "Flowering", "Boll development", "Boll opening"],
      season: "Kharif"
    },
    "Black soil": {
      waterPerIrrigation: "1400 liters/hectare",
      irrigationFrequency: "11 days",
      totalWaterRequirement: "26600 liters/hectare (for full season)",
      irrigationCycles: 19,
      criticalStages: ["Germination", "Squaring", "Flowering", "Boll development", "Boll opening"],
      season: "Kharif"
    },
    "Alluvial soil": {
      waterPerIrrigation: "1375 liters/hectare",
      irrigationFrequency: "10 days",
      totalWaterRequirement: "26125 liters/hectare (for full season)",
      irrigationCycles: 19,
      criticalStages: ["Germination", "Squaring", "Flowering", "Boll development", "Boll opening"],
      season: "Kharif"
    }
  },
  "Sugarcane": {
    "Clay": {
      waterPerIrrigation: "2500 liters/hectare",
      irrigationFrequency: "15 days",
      totalWaterRequirement: "60000 liters/hectare (for full season)",
      irrigationCycles: 24,
      criticalStages: ["Germination", "Tillering", "Grand growth", "Maturity"],
      season: "Annual crop"
    },
    "Sandy": {
      waterPerIrrigation: "2000 liters/hectare",
      irrigationFrequency: "10 days",
      totalWaterRequirement: "58000 liters/hectare (for full season)",
      irrigationCycles: 29,
      criticalStages: ["Germination", "Tillering", "Grand growth", "Maturity"],
      season: "Annual crop"
    },
    "Loamy": {
      waterPerIrrigation: "2250 liters/hectare",
      irrigationFrequency: "12 days",
      totalWaterRequirement: "58500 liters/hectare (for full season)",
      irrigationCycles: 26,
      criticalStages: ["Germination", "Tillering", "Grand growth", "Maturity"],
      season: "Annual crop"
    },
    "Red soil": {
      waterPerIrrigation: "2100 liters/hectare",
      irrigationFrequency: "11 days",
      totalWaterRequirement: "56700 liters/hectare (for full season)",
      irrigationCycles: 27,
      criticalStages: ["Germination", "Tillering", "Grand growth", "Maturity"],
      season: "Annual crop"
    },
    "Black soil": {
      waterPerIrrigation: "2400 liters/hectare",
      irrigationFrequency: "14 days",
      totalWaterRequirement: "59200 liters/hectare (for full season)",
      irrigationCycles: 24.7,
      criticalStages: ["Germination", "Tillering", "Grand growth", "Maturity"],
      season: "Annual crop"
    },
    "Alluvial soil": {
      waterPerIrrigation: "2350 liters/hectare",
      irrigationFrequency: "13 days",
      totalWaterRequirement: "58750 liters/hectare (for full season)",
      irrigationCycles: 25,
      criticalStages: ["Germination", "Tillering", "Grand growth", "Maturity"],
      season: "Annual crop"
    }
  },
  "Sorghum": {
    "Clay": {
      waterPerIrrigation: "700 liters/hectare",
      irrigationFrequency: "10 days",
      totalWaterRequirement: "10500 liters/hectare (for full season)",
      irrigationCycles: 15,
      criticalStages: ["Germination", "Tillering", "Booting", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Sandy": {
      waterPerIrrigation: "500 liters/hectare",
      irrigationFrequency: "7 days",
      totalWaterRequirement: "10000 liters/hectare (for full season)",
      irrigationCycles: 20,
      criticalStages: ["Germination", "Tillering", "Booting", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Loamy": {
      waterPerIrrigation: "600 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "10200 liters/hectare (for full season)",
      irrigationCycles: 17,
      criticalStages: ["Germination", "Tillering", "Booting", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Red soil": {
      waterPerIrrigation: "550 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "9900 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Germination", "Tillering", "Booting", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Black soil": {
      waterPerIrrigation: "650 liters/hectare",
      irrigationFrequency: "9 days",
      totalWaterRequirement: "10400 liters/hectare (for full season)",
      irrigationCycles: 16,
      criticalStages: ["Germination", "Tillering", "Booting", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Alluvial soil": {
      waterPerIrrigation: "625 liters/hectare",
      irrigationFrequency: "9 days",
      totalWaterRequirement: "10000 liters/hectare (for full season)",
      irrigationCycles: 16,
      criticalStages: ["Germination", "Tillering", "Booting", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    }
  },
  "Pulses": {
    "Clay": {
      waterPerIrrigation: "400 liters/hectare",
      irrigationFrequency: "12 days",
      totalWaterRequirement: "4800 liters/hectare (for full season)",
      irrigationCycles: 12,
      criticalStages: ["Germination", "Flowering", "Pod formation", "Pod filling"],
      season: "Kharif/Rabi"
    },
    "Sandy": {
      waterPerIrrigation: "300 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "4500 liters/hectare (for full season)",
      irrigationCycles: 15,
      criticalStages: ["Germination", "Flowering", "Pod formation", "Pod filling"],
      season: "Kharif/Rabi"
    },
    "Loamy": {
      waterPerIrrigation: "350 liters/hectare",
      irrigationFrequency: "10 days",
      totalWaterRequirement: "4550 liters/hectare (for full season)",
      irrigationCycles: 13,
      criticalStages: ["Germination", "Flowering", "Pod formation", "Pod filling"],
      season: "Kharif/Rabi"
    },
    "Red soil": {
      waterPerIrrigation: "325 liters/hectare",
      irrigationFrequency: "9 days",
      totalWaterRequirement: "4225 liters/hectare (for full season)",
      irrigationCycles: 13,
      criticalStages: ["Germination", "Flowering", "Pod formation", "Pod filling"],
      season: "Kharif/Rabi"
    },
    "Black soil": {
      waterPerIrrigation: "375 liters/hectare",
      irrigationFrequency: "11 days",
      totalWaterRequirement: "4500 liters/hectare (for full season)",
      irrigationCycles: 12,
      criticalStages: ["Germination", "Flowering", "Pod formation", "Pod filling"],
      season: "Kharif/Rabi"
    },
    "Alluvial soil": {
      waterPerIrrigation: "362 liters/hectare",
      irrigationFrequency: "10 days",
      totalWaterRequirement: "4344 liters/hectare (for full season)",
      irrigationCycles: 12,
      criticalStages: ["Germination", "Flowering", "Pod formation", "Pod filling"],
      season: "Kharif/Rabi"
    }
  },
  "Groundnut": {
    "Clay": {
      waterPerIrrigation: "600 liters/hectare",
      irrigationFrequency: "10 days",
      totalWaterRequirement: "9000 liters/hectare (for full season)",
      irrigationCycles: 15,
      criticalStages: ["Germination", "Flowering", "Pegging", "Pod development", "Maturity"],
      season: "Kharif/Rabi"
    },
    "Sandy": {
      waterPerIrrigation: "450 liters/hectare",
      irrigationFrequency: "7 days",
      totalWaterRequirement: "8550 liters/hectare (for full season)",
      irrigationCycles: 19,
      criticalStages: ["Germination", "Flowering", "Pegging", "Pod development", "Maturity"],
      season: "Kharif/Rabi"
    },
    "Loamy": {
      waterPerIrrigation: "525 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "8925 liters/hectare (for full season)",
      irrigationCycles: 17,
      criticalStages: ["Germination", "Flowering", "Pegging", "Pod development", "Maturity"],
      season: "Kharif/Rabi"
    },
    "Red soil": {
      waterPerIrrigation: "500 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "8500 liters/hectare (for full season)",
      irrigationCycles: 17,
      criticalStages: ["Germination", "Flowering", "Pegging", "Pod development", "Maturity"],
      season: "Kharif/Rabi"
    },
    "Black soil": {
      waterPerIrrigation: "575 liters/hectare",
      irrigationFrequency: "9 days",
      totalWaterRequirement: "8625 liters/hectare (for full season)",
      irrigationCycles: 15,
      criticalStages: ["Germination", "Flowering", "Pegging", "Pod development", "Maturity"],
      season: "Kharif/Rabi"
    },
    "Alluvial soil": {
      waterPerIrrigation: "550 liters/hectare",
      irrigationFrequency: "9 days",
      totalWaterRequirement: "8250 liters/hectare (for full season)",
      irrigationCycles: 15,
      criticalStages: ["Germination", "Flowering", "Pegging", "Pod development", "Maturity"],
      season: "Kharif/Rabi"
    }
  },
  "Mustard": {
    "Clay": {
      waterPerIrrigation: "500 liters/hectare",
      irrigationFrequency: "15 days",
      totalWaterRequirement: "6000 liters/hectare (for full season)",
      irrigationCycles: 12,
      criticalStages: ["Germination", "Rosette stage", "Flowering", "Pod formation", "Seed filling"],
      season: "Rabi"
    },
    "Sandy": {
      waterPerIrrigation: "400 liters/hectare",
      irrigationFrequency: "10 days",
      totalWaterRequirement: "5600 liters/hectare (for full season)",
      irrigationCycles: 14,
      criticalStages: ["Germination", "Rosette stage", "Flowering", "Pod formation", "Seed filling"],
      season: "Rabi"
    },
    "Loamy": {
      waterPerIrrigation: "450 liters/hectare",
      irrigationFrequency: "12 days",
      totalWaterRequirement: "5850 liters/hectare (for full season)",
      irrigationCycles: 13,
      criticalStages: ["Germination", "Rosette stage", "Flowering", "Pod formation", "Seed filling"],
      season: "Rabi"
    },
    "Red soil": {
      waterPerIrrigation: "425 liters/hectare",
      irrigationFrequency: "11 days",
      totalWaterRequirement: "5525 liters/hectare (for full season)",
      irrigationCycles: 13,
      criticalStages: ["Germination", "Rosette stage", "Flowering", "Pod formation", "Seed filling"],
      season: "Rabi"
    },
    "Black soil": {
      waterPerIrrigation: "475 liters/hectare",
      irrigationFrequency: "13 days",
      totalWaterRequirement: "5700 liters/hectare (for full season)",
      irrigationCycles: 12,
      criticalStages: ["Germination", "Rosette stage", "Flowering", "Pod formation", "Seed filling"],
      season: "Rabi"
    },
    "Alluvial soil": {
      waterPerIrrigation: "462 liters/hectare",
      irrigationFrequency: "12 days",
      totalWaterRequirement: "5544 liters/hectare (for full season)",
      irrigationCycles: 12,
      criticalStages: ["Germination", "Rosette stage", "Flowering", "Pod formation", "Seed filling"],
      season: "Rabi"
    }
  },
  "Tea": {
    "Clay": {
      waterPerIrrigation: "1800 liters/hectare",
      irrigationFrequency: "7 days",
      totalWaterRequirement: "93600 liters/hectare (annual)",
      irrigationCycles: 52,
      criticalStages: ["New flush development", "Monsoon preparation", "Winter dormancy"],
      season: "Perennial crop"
    },
    "Sandy": {
      waterPerIrrigation: "1500 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "109500 liters/hectare (annual)",
      irrigationCycles: 73,
      criticalStages: ["New flush development", "Monsoon preparation", "Winter dormancy"],
      season: "Perennial crop"
    },
    "Loamy": {
      waterPerIrrigation: "1650 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "100425 liters/hectare (annual)",
      irrigationCycles: 61,
      criticalStages: ["New flush development", "Monsoon preparation", "Winter dormancy"],
      season: "Perennial crop"
    },
    "Red soil": {
      waterPerIrrigation: "1600 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "97600 liters/hectare (annual)",
      irrigationCycles: 61,
      criticalStages: ["New flush development", "Monsoon preparation", "Winter dormancy"],
      season: "Perennial crop"
    },
    "Black soil": {
      waterPerIrrigation: "1750 liters/hectare",
      irrigationFrequency: "7 days",
      totalWaterRequirement: "91000 liters/hectare (annual)",
      irrigationCycles: 52,
      criticalStages: ["New flush development", "Monsoon preparation", "Winter dormancy"],
      season: "Perennial crop"
    },
    "Alluvial soil": {
      waterPerIrrigation: "1700 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "103700 liters/hectare (annual)",
      irrigationCycles: 61,
      criticalStages: ["New flush development", "Monsoon preparation", "Winter dormancy"],
      season: "Perennial crop"
    }
  },
  "Coffee": {
    "Clay": {
      waterPerIrrigation: "2000 liters/hectare",
      irrigationFrequency: "10 days",
      totalWaterRequirement: "73000 liters/hectare (annual)",
      irrigationCycles: 36.5,
      criticalStages: ["Flowering", "Berry development", "Ripening", "Post-harvest recovery"],
      season: "Perennial crop"
    },
    "Sandy": {
      waterPerIrrigation: "1600 liters/hectare",
      irrigationFrequency: "7 days",
      totalWaterRequirement: "83200 liters/hectare (annual)",
      irrigationCycles: 52,
      criticalStages: ["Flowering", "Berry development", "Ripening", "Post-harvest recovery"],
      season: "Perennial crop"
    },
    "Loamy": {
      waterPerIrrigation: "1800 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "82350 liters/hectare (annual)",
      irrigationCycles: 45.75,
      criticalStages: ["Flowering", "Berry development", "Ripening", "Post-harvest recovery"],
      season: "Perennial crop"
    },
    "Red soil": {
      waterPerIrrigation: "1700 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "77775 liters/hectare (annual)",
      irrigationCycles: 45.75,
      criticalStages: ["Flowering", "Berry development", "Ripening", "Post-harvest recovery"],
      season: "Perennial crop"
    },
    "Black soil": {
      waterPerIrrigation: "1900 liters/hectare",
      irrigationFrequency: "9 days",
      totalWaterRequirement: "77045 liters/hectare (annual)",
      irrigationCycles: 40.55,
      criticalStages: ["Flowering", "Berry development", "Ripening", "Post-harvest recovery"],
      season: "Perennial crop"
    },
    "Alluvial soil": {
      waterPerIrrigation: "1850 liters/hectare",
      irrigationFrequency: "9 days",
      totalWaterRequirement: "75075 liters/hectare (annual)",
      irrigationCycles: 40.55,
      criticalStages: ["Flowering", "Berry development", "Ripening", "Post-harvest recovery"],
      season: "Perennial crop"
    }
  },
  "Millets": {
    "Clay": {
      waterPerIrrigation: "400 liters/hectare",
      irrigationFrequency: "12 days",
      totalWaterRequirement: "4000 liters/hectare (for full season)",
      irrigationCycles: 10,
      criticalStages: ["Germination", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Sandy": {
      waterPerIrrigation: "300 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "3600 liters/hectare (for full season)",
      irrigationCycles: 12,
      criticalStages: ["Germination", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Loamy": {
      waterPerIrrigation: "350 liters/hectare",
      irrigationFrequency: "10 days",
      totalWaterRequirement: "3850 liters/hectare (for full season)",
      irrigationCycles: 11,
      criticalStages: ["Germination", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Red soil": {
      waterPerIrrigation: "325 liters/hectare",
      irrigationFrequency: "9 days",
      totalWaterRequirement: "3575 liters/hectare (for full season)",
      irrigationCycles: 11,
      criticalStages: ["Germination", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Black soil": {
      waterPerIrrigation: "375 liters/hectare",
      irrigationFrequency: "11 days",
      totalWaterRequirement: "3750 liters/hectare (for full season)",
      irrigationCycles: 10,
      criticalStages: ["Germination", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    },
    "Alluvial soil": {
      waterPerIrrigation: "362 liters/hectare",
      irrigationFrequency: "10 days",
      totalWaterRequirement: "3620 liters/hectare (for full season)",
      irrigationCycles: 10,
      criticalStages: ["Germination", "Tillering", "Flowering", "Grain filling"],
      season: "Kharif/Rabi"
    }
  },
  "Vegetables": {
    "Clay": {
      waterPerIrrigation: "800 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "12000 liters/hectare (for full season)",
      irrigationCycles: 15,
      criticalStages: ["Germination", "Vegetative growth", "Flowering", "Fruit development"],
      season: "All seasons"
    },
    "Sandy": {
      waterPerIrrigation: "600 liters/hectare",
      irrigationFrequency: "3 days",
      totalWaterRequirement: "10800 liters/hectare (for full season)",
      irrigationCycles: 18,
      criticalStages: ["Germination", "Vegetative growth", "Flowering", "Fruit development"],
      season: "All seasons"
    },
    "Loamy": {
      waterPerIrrigation: "700 liters/hectare",
      irrigationFrequency: "4 days",
      totalWaterRequirement: "11550 liters/hectare (for full season)",
      irrigationCycles: 16.5,
      criticalStages: ["Germination", "Vegetative growth", "Flowering", "Fruit development"],
      season: "All seasons"
    },
    "Red soil": {
      waterPerIrrigation: "650 liters/hectare",
      irrigationFrequency: "4 days",
      totalWaterRequirement: "11050 liters/hectare (for full season)",
      irrigationCycles: 17,
      criticalStages: ["Germination", "Vegetative growth", "Flowering", "Fruit development"],
      season: "All seasons"
    },
    "Black soil": {
      waterPerIrrigation: "750 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "11250 liters/hectare (for full season)",
      irrigationCycles: 15,
      criticalStages: ["Germination", "Vegetative growth", "Flowering", "Fruit development"],
      season: "All seasons"
    },
    "Alluvial soil": {
      waterPerIrrigation: "725 liters/hectare",
      irrigationFrequency: "4 days",
      totalWaterRequirement: "11600 liters/hectare (for full season)",
      irrigationCycles: 16,
      criticalStages: ["Germination", "Vegetative growth", "Flowering", "Fruit development"],
      season: "All seasons"
    }
  },
  "Fruits": {
    "Clay": {
      waterPerIrrigation: "2200 liters/hectare",
      irrigationFrequency: "8 days",
      totalWaterRequirement: "80300 liters/hectare (annual)",
      irrigationCycles: 36.5,
      criticalStages: ["Flowering", "Fruit set", "Fruit development", "Ripening"],
      season: "Perennial crop"
    },
    "Sandy": {
      waterPerIrrigation: "1800 liters/hectare",
      irrigationFrequency: "5 days",
      totalWaterRequirement: "131400 liters/hectare (annual)",
      irrigationCycles: 73,
      criticalStages: ["Flowering", "Fruit set", "Fruit development", "Ripening"],
      season: "Perennial crop"
    },
    "Loamy": {
      waterPerIrrigation: "2000 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "121666 liters/hectare (annual)",
      irrigationCycles: 60.8,
      criticalStages: ["Flowering", "Fruit set", "Fruit development", "Ripening"],
      season: "Perennial crop"
    },
    "Red soil": {
      waterPerIrrigation: "1900 liters/hectare",
      irrigationFrequency: "6 days",
      totalWaterRequirement: "115700 liters/hectare (annual)",
      irrigationCycles: 60.9,
      criticalStages: ["Flowering", "Fruit set", "Fruit development", "Ripening"],
      season: "Perennial crop"
    },
    "Black soil": {
      waterPerIrrigation: "2100 liters/hectare",
      irrigationFrequency: "7 days",
      totalWaterRequirement: "109200 liters/hectare (annual)",
      irrigationCycles: 52,
      criticalStages: ["Flowering", "Fruit set", "Fruit development", "Ripening"],
      season: "Perennial crop"
    },
    "Alluvial soil": {
      waterPerIrrigation: "2050 liters/hectare",
      irrigationFrequency: "7 days",
      totalWaterRequirement: "106600 liters/hectare (annual)",
      irrigationCycles: 52,
      criticalStages: ["Flowering", "Fruit set", "Fruit development", "Ripening"],
      season: "Perennial crop"
    }
  }
};

// AI recommendation generator
const generateRecommendation = (crop, soil, data) => {
  const recommendations = {
    "Rice": {
      waterSaving: "Use System of Rice Intensification (SRI) method and alternate wetting-drying technique",
      method: "Flood irrigation or drip irrigation with controlled flooding",
      timing: "Early morning (5-7 AM) irrigation is most effective"
    },
    "Wheat": {
      waterSaving: "Use sprinkler irrigation to reduce water usage by 30-40%",
      method: "Furrow irrigation or sprinkler system",
      timing: "Irrigate during evening hours to minimize evaporation"
    },
    "Maize": {
      waterSaving: "Drip irrigation can save 40-50% water compared to flood irrigation",
      method: "Drip or sprinkler irrigation recommended",
      timing: "Morning irrigation (6-8 AM) for better water uptake"
    },
    "Cotton": {
      waterSaving: "Drip irrigation with mulching can reduce water requirement by 35%",
      method: "Drip irrigation is most efficient for cotton",
      timing: "Early morning irrigation to avoid water stress during hot hours"
    },
    "Sugarcane": {
      waterSaving: "Sub-surface drip irrigation can save 25-30% water",
      method: "Furrow or drip irrigation systems",
      timing: "Deep irrigation every 10-15 days is more effective than frequent light irrigation"
    },
    "Sorghum": {
      waterSaving: "Drought-tolerant crop, use deficit irrigation during non-critical stages",
      method: "Sprinkler or drip irrigation systems",
      timing: "Morning irrigation preferred, avoid midday watering"
    },
    "Pulses": {
      waterSaving: "Light irrigation is sufficient, avoid waterlogging which causes root rot",
      method: "Sprinkler irrigation or light furrow irrigation",
      timing: "Evening irrigation to reduce evaporation losses"
    },
    "Groundnut": {
      waterSaving: "Drip irrigation with plastic mulching saves 40% water",
      method: "Drip irrigation or controlled furrow irrigation",
      timing: "Early morning irrigation during pegging and pod development stages"
    },
    "Mustard": {
      waterSaving: "Requires minimal irrigation, use sprinkler for water conservation",
      method: "Sprinkler irrigation or light furrow irrigation",
      timing: "Irrigate during rosette and flowering stages only"
    },
    "Tea": {
      waterSaving: "Micro-sprinkler irrigation maintains humidity and saves water",
      method: "Micro-sprinkler or drip irrigation systems",
      timing: "Light frequent irrigation during dry periods, avoid overwatering"
    },
    "Coffee": {
      waterSaving: "Drip irrigation with shade management reduces water stress",
      method: "Drip irrigation under shade trees",
      timing: "Regular irrigation during flowering and berry development"
    },
    "Millets": {
      waterSaving: "Highly drought-tolerant, minimal irrigation required",
      method: "Rain-fed cultivation preferred, supplemental sprinkler if needed",
      timing: "Light irrigation only during germination and grain filling"
    },
    "Vegetables": {
      waterSaving: "Drip irrigation with plastic mulching saves 50% water",
      method: "Drip irrigation or micro-sprinkler systems",
      timing: "Early morning and evening irrigation to reduce evaporation"
    },
    "Fruits": {
      waterSaving: "Micro-irrigation systems with fertigation reduce water usage by 40%",
      method: "Drip irrigation with mulching and canopy management",
      timing: "Deep irrigation during fruit development stages, light frequent irrigation otherwise"
    },
    // Global Soil Type Recommendations
    "Alfisols": {
      waterSaving: "Moderate drainage soils - use controlled irrigation to prevent waterlogging",
      method: "Sprinkler or drip irrigation systems",
      timing: "Regular irrigation schedule with good water retention"
    },
    "Andisols": {
      waterSaving: "Volcanic soils with high water retention - reduce irrigation frequency",
      method: "Drip irrigation preferred for precise water control",
      timing: "Less frequent but deeper irrigation due to high water holding capacity"
    },
    "Aridisols": {
      waterSaving: "Desert soils require frequent irrigation and salt management",
      method: "Drip irrigation with leaching cycles for salt control",
      timing: "Frequent light irrigation to maintain soil moisture"
    },
    "Entisols": {
      waterSaving: "Young soils with variable drainage - adjust irrigation based on local conditions",
      method: "Flexible irrigation systems - sprinkler or drip",
      timing: "Monitor soil moisture closely due to variable characteristics"
    },
    "Histosols": {
      waterSaving: "Organic soils retain water well - minimal irrigation needed",
      method: "Light sprinkler irrigation to maintain moisture",
      timing: "Infrequent irrigation, focus on maintaining consistent moisture"
    },
    "Mollisols": {
      waterSaving: "Prairie soils with excellent water retention - efficient irrigation",
      method: "Sprinkler irrigation works well",
      timing: "Moderate irrigation frequency due to good water holding"
    },
    "Oxisols": {
      waterSaving: "Tropical soils with low fertility - combine irrigation with fertilization",
      method: "Drip irrigation with fertigation",
      timing: "Regular irrigation needed due to low water retention"
    },
    "Spodosols": {
      waterSaving: "Sandy forest soils - frequent light irrigation required",
      method: "Sprinkler irrigation to prevent leaching",
      timing: "Frequent irrigation due to rapid drainage"
    },
    "Ultisols": {
      waterSaving: "Weathered soils - use precision irrigation to optimize water use",
      method: "Drip irrigation with soil moisture monitoring",
      timing: "Regular irrigation with careful moisture management"
    },
    "Vertisols": {
      waterSaving: "Clay soils that swell and shrink - careful water management needed",
      method: "Controlled irrigation to prevent cracking and waterlogging",
      timing: "Deep, infrequent irrigation during dry periods"
    },
    "Saline": {
      waterSaving: "Salt-affected soils require leaching irrigation",
      method: "Drip irrigation with periodic leaching cycles",
      timing: "Extra water needed for salt leaching, especially during establishment"
    },
    "Alkaline": {
      waterSaving: "High pH soils may need acidifying irrigation water",
      method: "Drip irrigation with pH management",
      timing: "Regular irrigation with water quality monitoring"
    },
    "Desert": {
      waterSaving: "Extreme water conservation needed - use micro-irrigation",
      method: "Drip irrigation with mulching and shade",
      timing: "Frequent irrigation during hot periods, water conservation critical"
    },
    "Tropical": {
      waterSaving: "High evaporation rates - use efficient irrigation systems",
      method: "Drip or micro-sprinkler irrigation",
      timing: "Early morning or evening irrigation to reduce evaporation"
    },
    "Permafrost": {
      waterSaving: "Frozen subsoil limits drainage - minimal irrigation needed",
      method: "Surface irrigation only when soil thaws",
      timing: "Very limited irrigation during short growing season"
    },
    "Volcanic": {
      waterSaving: "Porous volcanic soils drain quickly - frequent irrigation needed",
      method: "Drip irrigation for water efficiency",
      timing: "Regular irrigation due to high drainage rates"
    },
    "Coastal": {
      waterSaving: "Salt spray and sandy conditions - use salt-tolerant irrigation",
      method: "Drip irrigation with salt-resistant components",
      timing: "Regular irrigation to leach salt and maintain moisture"
    }
  };

  const cropRec = recommendations[crop] || recommendations["Rice"];
  const stages = data.criticalStages.join(", ");
  
  return `Critical irrigation stages: ${stages}. ${cropRec.waterSaving}. Recommended method: ${cropRec.method}. Best timing: ${cropRec.timing}. Season: ${data.season}.`;
};

module.exports = { irrigationData, generateRecommendation };
