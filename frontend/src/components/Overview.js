import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { TrendingDown, Leaf, Droplet, Zap, Bus } from 'lucide-react';
import { getTotalCO2 } from '../data/mockData';

const Overview = () => {
  const co2Data = getTotalCO2();
  
  const pieData = [
    { name: 'Electricity', value: co2Data.electricity, color: '#00ff9d' },
    { name: 'Water', value: co2Data.water, color: '#10b981' },
    { name: 'Transport', value: co2Data.transport, color: '#ccff00' },
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-popover border border-primary/30 p-3 rounded-lg shadow-lg">
          <p className="text-sm font-medium text-white">{payload[0].name}</p>
          <p className="text-lg font-bold text-primary">{payload[0].value.toFixed(1)} kg CO₂</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6" data-testid="overview-section">
      {/* Hero Section - Total CO2 */}
      <div 
        className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md p-8 text-center"
        style={{
          backgroundImage: 'radial-gradient(circle at center, rgba(0, 255, 157, 0.08) 0%, transparent 70%)'
        }}
        data-testid="total-co2-card"
      >
        <Leaf className="w-12 h-12 text-primary mx-auto mb-4 opacity-80" />
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-[0.2em] mb-2">
          Today's Carbon Footprint
        </h2>
        <div className="font-heading text-6xl md:text-8xl font-bold text-primary tracking-tight mb-2" data-testid="total-co2-value">
          {co2Data.total.toFixed(1)}
        </div>
        <p className="text-xl text-muted-foreground">kg CO₂</p>
        
        <div className="mt-6 flex items-center justify-center gap-2 text-secondary">
          <TrendingDown size={20} />
          <span className="text-sm font-medium">12.3% lower than yesterday</span>
        </div>
      </div>

      {/* Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Electricity Card */}
        <div 
          className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md p-6 hover:border-primary/50 transition-all duration-300"
          data-testid="electricity-breakdown-card"
        >
          <div className="flex items-center justify-between mb-4">
            <Zap className="w-8 h-8 text-primary" />
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Electricity</span>
          </div>
          <div className="font-heading text-4xl font-bold text-white mb-1" data-testid="electricity-co2">
            {co2Data.electricity.toFixed(1)}
          </div>
          <p className="text-sm text-muted-foreground">kg CO₂ today</p>
          <div className="mt-4 w-full h-1 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary rounded-full"
              style={{ width: `${(co2Data.electricity / co2Data.total) * 100}%` }}
            />
          </div>
        </div>

        {/* Water Card */}
        <div 
          className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md p-6 hover:border-primary/50 transition-all duration-300"
          data-testid="water-breakdown-card"
        >
          <div className="flex items-center justify-between mb-4">
            <Droplet className="w-8 h-8 text-secondary" />
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Water</span>
          </div>
          <div className="font-heading text-4xl font-bold text-white mb-1" data-testid="water-co2">
            {co2Data.water.toFixed(1)}
          </div>
          <p className="text-sm text-muted-foreground">kg CO₂ today</p>
          <div className="mt-4 w-full h-1 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-secondary rounded-full"
              style={{ width: `${(co2Data.water / co2Data.total) * 100}%` }}
            />
          </div>
        </div>

        {/* Transport Card */}
        <div 
          className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md p-6 hover:border-primary/50 transition-all duration-300"
          data-testid="transport-breakdown-card"
        >
          <div className="flex items-center justify-between mb-4">
            <Bus className="w-8 h-8 text-accent" />
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Transport</span>
          </div>
          <div className="font-heading text-4xl font-bold text-white mb-1" data-testid="transport-co2">
            {co2Data.transport.toFixed(1)}
          </div>
          <p className="text-sm text-muted-foreground">kg CO₂ today</p>
          <div className="mt-4 w-full h-1 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-accent rounded-full"
              style={{ width: `${(co2Data.transport / co2Data.total) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Pie Chart */}
      <div 
        className="relative overflow-hidden rounded-xl border border-white/10 bg-card backdrop-blur-md p-6"
        data-testid="co2-breakdown-chart"
      >
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6">
          CO₂ Breakdown by Source
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* CO2 Avoided Today (if automation applied) */}
      <div 
        className="relative overflow-hidden rounded-xl border border-secondary/30 bg-secondary/5 backdrop-blur-md p-6"
        data-testid="co2-avoided-card"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
            <TrendingDown className="w-6 h-6 text-secondary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">CO₂ Avoided Today</p>
            <p className="text-3xl font-heading font-bold text-secondary" data-testid="co2-avoided-value">22.7 kg</p>
            <p className="text-xs text-muted-foreground mt-1">Through automation & optimization</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
