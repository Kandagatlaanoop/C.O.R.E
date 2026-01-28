import React, { useState } from 'react';
import '@/App.css';
import Sidebar from './components/Sidebar';
import Overview from './components/Overview';
import Electricity from './components/Electricity';
import Water from './components/Water';
import Transport from './components/Transport';

function App() {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview />;
      case 'electricity':
        return <Electricity />;
      case 'water':
        return <Water />;
      case 'transport':
        return <Transport />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden" data-testid="app-container">
      {/* Background texture */}
      <div 
        className="fixed inset-0 w-full h-full opacity-20 mix-blend-overlay pointer-events-none z-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1649300610544-9a9a1c315d0e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHxhYnN0cmFjdCUyMGRhcmslMjBncmVlbiUyMHRvcG9ncmFwaGljJTIwbWFwfGVufDB8fHx8MTc2OTU4MjAzMnww&ixlib=rb-4.1.0&q=85)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />

      {/* Radial gradient glow */}
      <div 
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(0, 255, 157, 0.08) 0%, transparent 70%)'
        }}
      />

      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="md:pl-64 min-h-screen relative z-10 pb-20 md:pb-0">
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-white uppercase tracking-wider mb-2">
              {activeTab === 'overview' && '🌍 Overview'}
              {activeTab === 'electricity' && '⚡ Electricity'}
              {activeTab === 'water' && '💧 Water'}
              {activeTab === 'transport' && '🚍 Transport'}
            </h1>
            <p className="text-muted-foreground">
              {activeTab === 'overview' && 'Real-time carbon footprint monitoring across all sectors'}
              {activeTab === 'electricity' && 'Track electricity consumption and carbon impact'}
              {activeTab === 'water' && 'Monitor water usage and pumping energy efficiency'}
              {activeTab === 'transport' && 'Analyze bus fleet emissions and efficiency'}
            </p>
          </div>

          {/* Content */}
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;
