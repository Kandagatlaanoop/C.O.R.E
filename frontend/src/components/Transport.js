import React from 'react';
import { Bus, AlertTriangle, TrendingUp, Fuel } from 'lucide-react';
import { transportData, transportStats } from '../data/mockData';

const Transport = () => {
  const getEfficiencyColor = (efficiency) => {
    switch (efficiency) {
      case 'Good': return 'text-secondary border-secondary/30 bg-secondary/10';
      case 'Average': return 'text-accent border-accent/30 bg-accent/10';
      case 'Poor': return 'text-destructive border-destructive/30 bg-destructive/10';
      default: return 'text-muted-foreground border-white/10 bg-white/5';
    }
  };

  return (
    <div className="space-y-6" data-testid="transport-section">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Total Buses */}
        <div 
          className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md p-6"
          data-testid="total-buses-card"
        >
          <Bus className="w-8 h-8 text-accent mb-4" />
          <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Active Buses</h3>
          <div className="font-heading text-4xl font-bold text-white mb-1" data-testid="total-buses-value">
            {transportStats.totalBuses}
          </div>
          <p className="text-sm text-muted-foreground">in fleet</p>
        </div>

        {/* Total Distance */}
        <div 
          className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md p-6"
          data-testid="total-distance-card"
        >
          <TrendingUp className="w-8 h-8 text-primary mb-4" />
          <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Total Distance</h3>
          <div className="font-heading text-4xl font-bold text-white mb-1" data-testid="total-distance-value">
            {transportStats.totalDistanceKm}
          </div>
          <p className="text-sm text-muted-foreground">km today</p>
        </div>

        {/* Total Fuel */}
        <div 
          className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md p-6"
          data-testid="total-fuel-card"
        >
          <Fuel className="w-8 h-8 text-secondary mb-4" />
          <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Fuel Consumed</h3>
          <div className="font-heading text-4xl font-bold text-white mb-1" data-testid="total-fuel-value">
            {transportStats.totalFuelLiters}
          </div>
          <p className="text-sm text-muted-foreground">liters</p>
        </div>

        {/* Total CO2 */}
        <div 
          className="relative overflow-hidden rounded-xl border border-destructive/30 bg-destructive/5 backdrop-blur-md p-6"
          data-testid="transport-co2-card"
        >
          <div className="w-8 h-8 rounded-full bg-destructive/20 flex items-center justify-center mb-4">
            <span className="text-destructive font-bold">CO₂</span>
          </div>
          <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Total Emissions</h3>
          <div className="font-heading text-4xl font-bold text-destructive mb-1" data-testid="transport-co2-value">
            {transportStats.totalCo2Kg}
          </div>
          <p className="text-sm text-muted-foreground">kg CO₂ today</p>
        </div>
      </div>

      {/* Highest Emitter Alert */}
      <div 
        className="relative overflow-hidden rounded-xl border border-destructive/30 bg-destructive/5 backdrop-blur-md p-6"
        data-testid="highest-emitter-card"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-destructive/20 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6 text-destructive" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-medium text-white uppercase tracking-wider mb-2">Highest CO₂ Emitter</h3>
            <p className="text-2xl font-heading font-bold text-destructive mb-2" data-testid="highest-emitter-value">
              {transportStats.highestEmitter}
            </p>
            <p className="text-sm text-muted-foreground">
              This bus produces{' '}
              {transportData.find(b => b.id === transportStats.highestEmitter)?.co2Kg} kg CO₂/day. 
              Consider route optimization or fuel efficiency improvements.
            </p>
          </div>
        </div>
      </div>

      {/* Bus Fleet Table */}
      <div 
        className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md"
        data-testid="bus-fleet-table"
      >
        <div className="p-6 border-b border-white/10">
          <h3 className="text-lg font-heading font-bold text-white uppercase tracking-wider">
            Bus Fleet Overview
          </h3>
          <p className="text-sm text-muted-foreground mt-1">Daily performance metrics for each bus</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5 border-b border-white/10">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Bus ID
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Route
                </th>
                <th className="px-6 py-4 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Distance (km)
                </th>
                <th className="px-6 py-4 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Fuel (L)
                </th>
                <th className="px-6 py-4 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  CO₂ (kg)
                </th>
                <th className="px-6 py-4 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Efficiency
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {transportData.map((bus, index) => (
                <tr 
                  key={bus.id}
                  className="hover:bg-white/5 transition-colors"
                  data-testid={`bus-row-${bus.id}`}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-heading font-bold text-primary">{bus.id}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-white">
                    {bus.route}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-white font-medium">
                    {bus.distanceKm}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-white font-medium">
                    {bus.fuelLiters}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <span className={`font-bold ${
                      bus.co2Kg > 250 ? 'text-destructive' : 
                      bus.co2Kg > 200 ? 'text-accent' : 
                      'text-secondary'
                    }`}>
                      {bus.co2Kg}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getEfficiencyColor(bus.efficiency)}`}>
                      {bus.efficiency}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Insights */}
      <div 
        className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md p-6"
        data-testid="transport-insights-card"
      >
        <h3 className="text-lg font-heading font-bold text-white uppercase tracking-wider mb-4">
          Key Insights
        </h3>
        
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-white/5 border border-white/10">
            <h4 className="font-medium text-white mb-2">🎯 Average Fleet Efficiency</h4>
            <p className="text-sm text-muted-foreground">
              Current fleet averages <span className="text-primary font-bold">{transportStats.averageEfficiency.toFixed(2)} km/L</span>.
              Improving efficiency by 10% could reduce daily CO₂ emissions by{' '}
              <span className="text-secondary font-bold">{(transportStats.totalCo2Kg * 0.1).toFixed(1)} kg</span>.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-destructive/5 border border-destructive/30">
            <h4 className="font-medium text-white mb-2">⚠️ High-Emission Routes</h4>
            <p className="text-sm text-muted-foreground">
              {transportData.filter(b => b.efficiency === 'Poor').length} buses show poor fuel efficiency.
              Consider route optimization, vehicle maintenance, or fleet modernization for maximum impact.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-secondary/5 border border-secondary/30">
            <h4 className="font-medium text-white mb-2">💡 Optimization Potential</h4>
            <p className="text-sm text-muted-foreground">
              Switching high-emission routes to electric buses could eliminate up to{' '}
              <span className="text-secondary font-bold">
                {transportData
                  .filter(b => b.efficiency === 'Poor')
                  .reduce((sum, b) => sum + b.co2Kg, 0)
                  .toFixed(0)} kg CO₂/day
              </span> (approximately 51% of transport emissions).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transport;
