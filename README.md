# 🌍 C.O.R.E - Carbon Optimization and Resource Engine

**Climate Action Dashboard** built for Hackathon 2025

A real-time carbon footprint monitoring dashboard that visualizes and optimizes energy consumption across Electricity, Water, and Transport sectors.

![Dashboard Screenshot](https://img.shields.io/badge/Status-Live-brightgreen)
![React](https://img.shields.io/badge/React-19.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 🎯 Overview

C.O.R.E is a comprehensive climate action dashboard designed to help organizations monitor, analyze, and reduce their carbon footprint. The dashboard provides real-time insights into resource consumption and offers intelligent automation suggestions to minimize environmental impact.

## ✨ Key Features

### 🌐 Overview Dashboard
- **Total Carbon Footprint** - Real-time monitoring with big, bold metrics
- **CO₂ Breakdown** - Visual pie chart showing emissions by sector
- **Daily Comparison** - Track improvement vs previous days
- **CO₂ Avoided** - See the impact of automation measures

### ⚡ Electricity Monitoring
- **Live kWh tracking** - Real-time electricity consumption
- **Usage charts** - Hourly consumption patterns with line graphs
- **CO₂ impact calculation** - Direct carbon emissions from electricity
- **Predictive windows** - AI-suggested low-usage time periods
- **Smart automation** - Toggle automated load shifting and HVAC optimization

### 💧 Water Management
- **Daily consumption tracking** - Monitor water usage in liters
- **Pumping energy analysis** - Calculate energy used for water distribution
- **CO₂ footprint** - Carbon emissions from water pumping
- **Weekly trends** - Bar charts showing consumption patterns
- **Automation suggestions** - Optimize water pressure and supply schedules

### 🚍 Transport Analytics
- **Fleet overview** - Monitor 7 buses in real-time
- **Emission tracking** - CO₂ per bus and per route
- **Efficiency analysis** - Identify high and low-performing vehicles
- **Route optimization** - Data-driven insights for route planning
- **Insights dashboard** - Actionable recommendations for fleet improvement

## 🎨 Design Features

- **Eco-Command Theme** - Cyberpunk-inspired dark mode with neon green accents
- **Glassmorphism UI** - Modern, depth-rich card designs
- **Responsive Layout** - Optimized for desktop and mobile
- **Interactive Charts** - Recharts-powered data visualizations
- **Micro-animations** - Smooth transitions and hover effects

## 🚀 Tech Stack

- **Frontend**: React 19.0.0
- **UI Framework**: Tailwind CSS + Shadcn/UI components
- **Charts**: Recharts
- **Icons**: Lucide React
- **Typography**: Barlow Condensed + Manrope (Google Fonts)
- **State Management**: React Hooks

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/Kandagatlaanoop/C.O.R.E.git
cd C.O.R.E

# Install dependencies
cd frontend
yarn install

# Start the development server
yarn start
```

The app will open at `http://localhost:3000`

## 🎮 Usage

1. **Navigate Sections** - Use the sidebar to switch between Overview, Electricity, Water, and Transport
2. **View Real-time Data** - Monitor carbon footprint across all sectors
3. **Enable Automation** - Toggle smart suggestions to reduce CO₂ emissions
4. **Analyze Insights** - Review charts and recommendations for optimization

## 📊 Data Model

Currently using **mock data** for demonstration purposes:

- **Electricity**: Hourly kWh consumption with 0.5 kg CO₂/kWh emission factor
- **Water**: Daily liters with 0.0025 kg CO₂/liter for pumping
- **Transport**: 7-bus fleet with distance, fuel consumption, and emissions tracking

## 🔮 Future Enhancements

- [ ] Real sensor integration (IoT devices)
- [ ] Machine learning predictions for usage patterns
- [ ] Multi-location support
- [ ] Historical data analysis and trends
- [ ] Export reports (PDF/CSV)
- [ ] Alert system for high emissions
- [ ] Electric vehicle integration
- [ ] Renewable energy tracking

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Team

Built with 💚 for Climate Action at Hackathon 2025

## 🙏 Acknowledgments

- Design inspiration from modern dashboard patterns
- Icons by Lucide
- Charts powered by Recharts
- UI components from Shadcn/UI

---

**Made with Emergent** 🌱 | **Join the Climate Action Movement** 🌍
