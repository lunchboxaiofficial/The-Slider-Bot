# The Slider Bot - Autonomous Serving Robot

## 🤖 About
Advanced autonomous serving robot with gyroscopic platform stabilization and automatic sliding delivery mechanism. Designed to outperform current industry standards like BellaBot through superior stability, reliability, and precision.

## ✨ Key Features

### 1. Gyroscopic Platform Stabilization
- Active internal gyroscope system maintains perfectly level serving platform
- Eliminates spillage from soup bowls and beverages
- Prevents plates from sliding during emergency stops or rapid turns

### 2. Automatic Sliding Delivery Mechanism
- Motorized tray extends and retracts plates autonomously
- Zero-touch delivery system - no human interaction required
- Automated plate retrieval with gentle clamping system

### 3. Advanced Navigation
- Dynamic obstacle detection and avoidance
- Real-time path rerouting with 90° detour capability
- Intelligent task queue prioritization (Delivery → Clearing → Unloading)

### 4. Full Autonomy
- Continuous, staff-independent operation
- Manages multiple simultaneous requests
- Only requires human interaction for loading/unloading at kitchen dock

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Start the development server
npm start

# Or open directly in browser
npm run dev
```

The simulation will open at `http://localhost:8080`

## 📋 Project Structure
```
SERVING ROBOT/
├── src/
│   ├── robot/           # Robot core components
│   ├── navigation/      # Pathfinding and obstacle avoidance
│   ├── task/            # Task queue management
│   └── environment/     # Restaurant layout and objects
├── index.html           # Main HTML file
├── styles.css           # Styling
└── package.json         # Project configuration
```

## 🎯 Roadmap
- [x] Project setup and GitHub repository
- [ ] Basic 3D simulation environment
- [ ] Robot movement and navigation
- [ ] Gyroscopic stabilization system
- [ ] Sliding delivery mechanism
- [ ] Obstacle detection and avoidance
- [ ] Task queue management
- [ ] Full restaurant workflow simulation
- [ ] Demo video and documentation

## 🛠️ Technology Stack
- **3D Graphics**: Three.js
- **Physics**: Cannon.js (planned)
- **Pathfinding**: A* algorithm
- **Language**: JavaScript (ES6+)

## 📄 License
MIT License

## 👤 Author
Omar - Created for f.inc accelerator program

## 🔗 Links
- GitHub Repository: [The-Slider-Bot](https://github.com/lunchboxaiofficial/The-Slider-Bot)
