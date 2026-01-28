import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Zap, TrendingUp, Clock, Sparkles } from 'lucide-react';
import { electricityData, electricityStats, automationSuggestions } from '../data/mockData';
import { Switch } from './ui/switch';

const Electricity = () => {
  const [appliedSuggestions, setAppliedSuggestions] = useState([]);

  const toggleSuggestion = (id) => {
    setAppliedSuggestions(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-popover border border-primary/30 p-3 rounded-lg shadow-lg">
          <p className="text-sm text-muted-foreground">{payload[0].payload.time}</p>
          <p className="text-lg font-bold text-primary">{payload[0].value} kWh</p>
          <p className="text-sm text-secondary">{payload[1].value} kg CO₂</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6" data-testid="electricity-section">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Current Usage */}
        <div 
          className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md p-6"
          data-testid="current-usage-card"
        >
          <div className="flex items-center justify-between mb-4">
            <Zap className="w-8 h-8 text-primary" />
            <span className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">LIVE</span>
          </div>
          <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Current Usage</h3>
          <div className="font-heading text-4xl font-bold text-white mb-1" data-testid="current-kwh">
            {electricityStats.currentKwh}
          </div>
          <p className="text-sm text-muted-foreground">kWh</p>
        </div>

        {/* Today's Total */}
        <div 
          className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md p-6"
          data-testid="today-total-card"
        >
          <TrendingUp className="w-8 h-8 text-secondary mb-4" />
          <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Today's Total</h3>
          <div className="font-heading text-4xl font-bold text-white mb-1" data-testid="today-total-kwh">
            {electricityStats.todayTotal}
          </div>
          <p className="text-sm text-muted-foreground">kWh consumed</p>
        </div>

        {/* CO2 Impact */}
        <div 
          className="relative overflow-hidden rounded-xl border border-destructive/30 bg-destructive/5 backdrop-blur-md p-6"
          data-testid="co2-impact-card"
        >
          <div className="w-8 h-8 rounded-full bg-destructive/20 flex items-center justify-center mb-4">
            <span className="text-destructive font-bold">CO₂</span>
          </div>
          <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Carbon Impact</h3>
          <div className="font-heading text-4xl font-bold text-destructive mb-1" data-testid="electricity-co2-impact">
            {electricityStats.co2Today}
          </div>
          <p className="text-sm text-muted-foreground">kg CO₂ emitted today</p>
        </div>
      </div>

      {/* Usage Chart */}
      <div 
        className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md p-6"
        data-testid="usage-chart-card"
      >
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6">
          Electricity Usage vs Time
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={electricityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
            <XAxis 
              dataKey="time" 
              stroke="#94a3b8" 
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#94a3b8" 
              style={{ fontSize: '12px' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="kwh" 
              stroke="#00ff9d" 
              strokeWidth={3}
              dot={{ fill: '#00ff9d', r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="co2" 
              stroke="#10b981" 
              strokeWidth={2}
              dot={{ fill: '#10b981', r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
        <div className="flex gap-6 mt-4 justify-center">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary"></div>
            <span className="text-xs text-muted-foreground">kWh Consumption</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-secondary"></div>
            <span className="text-xs text-muted-foreground">CO₂ Emissions (kg)</span>
          </div>
        </div>
      </div>

      {/* Predicted Low Usage Window */}
      <div 
        className="relative overflow-hidden rounded-xl border border-primary/30 bg-primary/5 backdrop-blur-md p-6"
        data-testid="predicted-window-card"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
            <Clock className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-medium text-white uppercase tracking-wider mb-2">Predicted Low-Usage Window</h3>
            <p className="text-2xl font-heading font-bold text-primary mb-2" data-testid="predicted-window-time">
              {electricityStats.predictedLowWindow}
            </p>
            <p className="text-sm text-muted-foreground">
              Optimal time for non-critical operations. Shifting loads to this window can reduce peak demand.
            </p>
          </div>
        </div>
      </div>

      {/* Automation Section */}
      <div 
        className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md p-6"
        data-testid="automation-section"
      >
        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="w-6 h-6 text-primary" />
          <h3 className="text-lg font-heading font-bold text-white uppercase tracking-wider">
            Automation Suggestions
          </h3>
        </div>

        <div className="space-y-4">
          {automationSuggestions.electricity.map((suggestion) => (
            <div
              key={suggestion.id}
              className={`p-5 rounded-lg border transition-all duration-300 ${
                appliedSuggestions.includes(suggestion.id)
                  ? 'border-primary/50 bg-primary/10'
                  : 'border-white/10 bg-white/5 hover:bg-white/10'
              }`}
              data-testid={`automation-card-${suggestion.id}`}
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
                      💚 Save {suggestion.estimatedSavings} kg CO₂/day
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Switch
                    checked={appliedSuggestions.includes(suggestion.id)}
                    onCheckedChange={() => toggleSuggestion(suggestion.id)}
                    data-testid={`automation-toggle-${suggestion.id}`}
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
              ✅ {appliedSuggestions.length} automation(s) active - Estimated savings: {
                automationSuggestions.electricity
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

export default Electricity;
