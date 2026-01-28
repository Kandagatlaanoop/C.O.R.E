// Mock data for C.O.R.E Dashboard

// Electricity data - hourly consumption for today
export const electricityData = [
  { time: '00:00', kwh: 45, co2: 22.5 },
  { time: '03:00', kwh: 38, co2: 19.0 },
  { time: '06:00', kwh: 52, co2: 26.0 },
  { time: '09:00', kwh: 78, co2: 39.0 },
  { time: '12:00', kwh: 92, co2: 46.0 },
  { time: '15:00', kwh: 88, co2: 44.0 },
  { time: '18:00', kwh: 105, co2: 52.5 },
  { time: '21:00', kwh: 68, co2: 34.0 },
];

// Current electricity stats
export const electricityStats = {
  currentKwh: 88,
  todayTotal: 566,
  co2Today: 283, // kg
  predictedLowWindow: '02:00 - 06:00',
  peakHours: '18:00 - 21:00'
};

// Water data - daily consumption
export const waterData = [
  { day: 'Mon', liters: 12500, co2: 31.25 },
  { day: 'Tue', liters: 13200, co2: 33.0 },
  { day: 'Wed', liters: 11800, co2: 29.5 },
  { day: 'Thu', liters: 14100, co2: 35.25 },
  { day: 'Fri', liters: 13500, co2: 33.75 },
  { day: 'Sat', liters: 10200, co2: 25.5 },
  { day: 'Sun', liters: 9800, co2: 24.5 },
];

// Current water stats
export const waterStats = {
  todayLiters: 13500,
  co2Today: 33.75, // kg (0.0025 kg CO2 per liter for pumping)
  pumpingEnergy: 67.5, // kWh (0.005 kWh per liter)
  predictedLowDemand: '13:00 - 16:00',
  weeklyAverage: 12157
};

// Transport data - bus fleet
export const transportData = [
  {
    id: 'BUS-001',
    route: 'Central Loop',
    distanceKm: 285,
    fuelLiters: 95,
    co2Kg: 252,
    efficiency: 'Poor',
    status: 'active'
  },
  {
    id: 'BUS-002',
    route: 'North Express',
    distanceKm: 320,
    fuelLiters: 102,
    co2Kg: 270,
    efficiency: 'Poor',
    status: 'active'
  },
  {
    id: 'BUS-003',
    route: 'South Connector',
    distanceKm: 240,
    fuelLiters: 76,
    co2Kg: 201,
    efficiency: 'Average',
    status: 'active'
  },
  {
    id: 'BUS-004',
    route: 'East Line',
    distanceKm: 195,
    fuelLiters: 58,
    co2Kg: 154,
    efficiency: 'Good',
    status: 'active'
  },
  {
    id: 'BUS-005',
    route: 'West Circuit',
    distanceKm: 265,
    fuelLiters: 83,
    co2Kg: 220,
    efficiency: 'Average',
    status: 'active'
  },
  {
    id: 'BUS-006',
    route: 'Downtown Shuttle',
    distanceKm: 160,
    fuelLiters: 48,
    co2Kg: 127,
    efficiency: 'Good',
    status: 'active'
  },
  {
    id: 'BUS-007',
    route: 'Airport Route',
    distanceKm: 380,
    fuelLiters: 118,
    co2Kg: 313,
    efficiency: 'Poor',
    status: 'active'
  }
];

// Transport stats
export const transportStats = {
  totalBuses: 7,
  totalDistanceKm: 1845,
  totalFuelLiters: 580,
  totalCo2Kg: 1537,
  averageEfficiency: 3.18, // km per liter
  highestEmitter: 'BUS-007'
};

// Automation suggestions
export const automationSuggestions = {
  electricity: [
    {
      id: 'elec-1',
      title: 'Off-Peak Load Shifting',
      description: 'Low electricity demand detected between 02:00-06:00. Shifting non-critical loads can reduce peak consumption.',
      estimatedSavings: 14.2,
      timeWindow: '02:00 - 06:00',
      type: 'schedule',
      applied: false
    },
    {
      id: 'elec-2',
      title: 'HVAC Optimization',
      description: 'Reduce HVAC intensity during predicted low occupancy hours (18:00-21:00).',
      estimatedSavings: 8.5,
      timeWindow: '18:00 - 21:00',
      type: 'optimization',
      applied: false
    }
  ],
  water: [
    {
      id: 'water-1',
      title: 'Non-Essential Supply Reduction',
      description: 'Low demand predicted from 13:00-16:00. Reducing non-essential water supply can save pumping energy.',
      estimatedSavings: 4.2,
      timeWindow: '13:00 - 16:00',
      type: 'schedule',
      applied: false
    },
    {
      id: 'water-2',
      title: 'Pressure Optimization',
      description: 'Optimize water pressure during off-peak hours to reduce pump load.',
      estimatedSavings: 2.8,
      timeWindow: '22:00 - 05:00',
      type: 'optimization',
      applied: false
    }
  ]
};

// Calculate total CO2
export const getTotalCO2 = () => {
  return {
    electricity: electricityStats.co2Today,
    water: waterStats.co2Today,
    transport: transportStats.totalCo2Kg,
    total: electricityStats.co2Today + waterStats.co2Today + transportStats.totalCo2Kg
  };
};
