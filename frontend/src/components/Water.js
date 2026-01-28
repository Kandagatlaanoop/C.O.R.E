import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Droplet, Activity, Zap, Clock } from 'lucide-react';
import { waterData, waterStats, automationSuggestions } from '../data/mockData';
import { Switch } from './ui/switch';

const Water = () => {
  const [appliedSuggestions, setAppliedSuggestions] = useState([]);

  const toggleSuggestion = (id) => {
    setAppliedSuggestions(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-popover border border-secondary/30 p-3 rounded-lg shadow-lg">
          <p className="text-sm text-muted-foreground">{payload[0].payload.day}</p>
          <p className="text-lg font-bold text-secondary">{payload[0].value} L</p>
          <p className="text-sm text-primary">{payload[0].payload.co2} kg CO₂</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6" data-testid="water-section">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Today's Usage */}
        <div 
          className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md p-6"
          data-testid="water-usage-card"
        >
          <Droplet className="w-8 h-8 text-secondary mb-4" />
          <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Today's Usage</h3>
          <div className="font-heading text-4xl font-bold text-white mb-1" data-testid="water-usage-value">
            {waterStats.todayLiters.toLocaleString()}
          </div>
          <p className="text-sm text-muted-foreground">liters</p>
        </div>

        {/* Pumping Energy */}
        <div 
          className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md p-6"
          data-testid="pumping-energy-card"
        >
          <Zap className="w-8 h-8 text-primary mb-4" />
          <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Pumping Energy</h3>
          <div className="font-heading text-4xl font-bold text-white mb-1" data-testid="pumping-energy-value">
            {waterStats.pumpingEnergy}
          </div>
          <p className="text-sm text-muted-foreground">kWh used</p>
        </div>

        {/* CO2 Footprint */}
        <div 
          className="relative overflow-hidden rounded-xl border border-destructive/30 bg-destructive/5 backdrop-blur-md p-6"
          data-testid="water-co2-card"
        >
          <div className="w-8 h-8 rounded-full bg-destructive/20 flex items-center justify-center mb-4">
            <span className="text-destructive font-bold">CO₂</span>
          </div>
          <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">CO₂ Footprint</h3>
          <div className="font-heading text-4xl font-bold text-destructive mb-1" data-testid="water-co2-value">
            {waterStats.co2Today}
          </div>
          <p className="text-sm text-muted-foreground">kg CO₂ today</p>
        </div>

        {/* Weekly Average */}
        <div 
          className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md p-6"
          data-testid="weekly-average-card"
        >
          <Activity className="w-8 h-8 text-accent mb-4" />
          <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Weekly Average</h3>
          <div className="font-heading text-4xl font-bold text-white mb-1" data-testid="weekly-average-value">
            {waterStats.weeklyAverage.toLocaleString()}
          </div>
          <p className="text-sm text-muted-foreground">liters/day</p>
        </div>
      </div>

      {/* Usage Chart */}
      <div 
        className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md p-6"
        data-testid="water-chart-card"
      >
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6">
          Weekly Water Consumption
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={waterData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
            <XAxis 
              dataKey="day" 
              stroke="#94a3b8" 
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#94a3b8" 
              style={{ fontSize: '12px' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="liters" 
              fill="#10b981" 
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
        <div className="flex items-center gap-2 mt-4 justify-center">
          <div className="w-3 h-3 rounded-full bg-secondary"></div>
          <span className="text-xs text-muted-foreground">Daily Water Consumption (Liters)</span>
        </div>
      </div>

      {/* Predicted Low Demand Window */}
      <div 
        className="relative overflow-hidden rounded-xl border border-secondary/30 bg-secondary/5 backdrop-blur-md p-6"
        data-testid="water-prediction-card"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
            <Clock className="w-6 h-6 text-secondary" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-medium text-white uppercase tracking-wider mb-2">Predicted Low Demand Period</h3>
            <p className="text-2xl font-heading font-bold text-secondary mb-2" data-testid="water-prediction-time">
              {waterStats.predictedLowDemand}
            </p>
            <p className="text-sm text-muted-foreground">
              Optimal window for maintenance or supply optimization. Reducing non-essential water supply during this period can save pumping energy.
            </p>
          </div>
        </div>
      </div>

      {/* Water Automation Section */}
      <div 
        className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md p-6"
        data-testid="water-automation-section"
      >
        <div className="flex items-center gap-3 mb-6">
          <Droplet className="w-6 h-6 text-secondary" />
          <h3 className="text-lg font-heading font-bold text-white uppercase tracking-wider">
            Water Automation
          </h3>
        </div>

        <div className="space-y-4">
          {automationSuggestions.water.map((suggestion) => (
            <div
              key={suggestion.id}
              className={`p-5 rounded-lg border transition-all duration-300 ${
                appliedSuggestions.includes(suggestion.id)
                  ? 'border-secondary/50 bg-secondary/10'
                  : 'border-white/10 bg-white/5 hover:bg-white/10'
              }`}
              data-testid={`water-automation-card-${suggestion.id}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h4 className="font-medium text-white mb-2">{suggestion.title}</h4>
                  <p className="text-sm text-muted-foreground mb-3">{suggestion.description}</p>
                  <div className="flex flex-wrap gap-3 text-xs">
                    <span className="px-2 py-1 rounded bg-white/5 text-muted-foreground">
                      ⏰ {suggestion.timeWindow}
                    </span>
                    <span className="px-2 py-1 rounded bg-secondary/10 text-secondary font-medium">
                      💧 Save {suggestion.estimatedSavings} kg CO₂/day
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Switch
                    checked={appliedSuggestions.includes(suggestion.id)}
                    onCheckedChange={() => toggleSuggestion(suggestion.id)}
                    data-testid={`water-automation-toggle-${suggestion.id}`}
                  />
                  <span className="text-xs text-muted-foreground">
                    {appliedSuggestions.includes(suggestion.id) ? 'Applied' : 'Apply'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {appliedSuggestions.length > 0 && (
          <div className="mt-6 p-4 rounded-lg bg-secondary/10 border border-secondary/30">
            <p className="text-sm text-secondary font-medium">
              ✅ {appliedSuggestions.length} optimization(s) active - Estimated savings: {
                automationSuggestions.water
                  .filter(s => appliedSuggestions.includes(s.id))
                  .reduce((sum, s) => sum + s.estimatedSavings, 0)
                  .toFixed(1)
              } kg CO₂/day
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Water;
