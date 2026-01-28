import React from 'react';
import { Home, Zap, Droplet, Bus } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: Home },
    { id: 'electricity', label: 'Electricity', icon: Zap },
    { id: 'water', label: 'Water', icon: Droplet },
    { id: 'transport', label: 'Transport', icon: Bus },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside 
        className="fixed left-0 top-0 h-full w-64 bg-black/40 backdrop-blur-xl border-r border-white/10 z-50 hidden md:flex flex-col"
        data-testid="desktop-sidebar"
      >
        <div className="p-6 border-b border-white/10">
          <h1 className="text-2xl font-heading font-bold text-primary tracking-wider" data-testid="app-logo">
            C.O.R.E
          </h1>
          <p className="text-xs text-muted-foreground mt-1">Carbon Optimization & Resource Engine</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2" data-testid="desktop-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                data-testid={`nav-${item.id}`}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  activeTab === item.id
                    ? 'bg-primary/10 text-primary border border-primary/30 shadow-[0_0_15px_rgba(0,255,157,0.15)]'
                    : 'text-muted-foreground hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
            <p className="text-xs text-muted-foreground">Climate Action Dashboard</p>
            <p className="text-sm font-medium text-primary mt-1">Hackathon 2025</p>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav 
        className="fixed bottom-0 left-0 w-full h-16 bg-black/80 backdrop-blur-xl border-t border-white/10 z-50 flex md:hidden justify-around items-center"
        data-testid="mobile-nav"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              data-testid={`mobile-nav-${item.id}`}
              className={`flex flex-col items-center gap-1 px-4 py-2 transition-colors ${
                activeTab === item.id ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              <Icon size={20} />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};

export default Sidebar;
