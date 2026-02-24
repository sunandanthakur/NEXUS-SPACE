import { Rocket, Shield, Wind, Droplets, Gauge, Zap, Atom, FlaskConical, Sun, Flame, Sprout, HeartPulse } from "lucide-react";

export interface PropulsionSystem {
  id: string;
  name: string;
  type: string;
  thrust: number;
  efficiency: number;
  fuelType: string;
  status: "active" | "testing" | "theoretical";
  icon: typeof Rocket;
  description?: string;
}

export interface Material {
  id: string;
  name: string;
  category: string;
  weight: number;
  heatResistance: number;
  radiationShield: number;
  durability: number;
  cost: number;
  selfHealing?: boolean;
  printable?: boolean;
}

export interface LifeSupportMetric {
  id: string;
  name: string;
  value: number;
  max: number;
  unit: string;
  status: "optimal" | "warning" | "critical";
  icon: typeof Wind;
}

export const propulsionSystems: PropulsionSystem[] = [
  { id: "ion", name: "Ion Thruster", type: "Electric", thrust: 0.5, efficiency: 90, fuelType: "Xenon", status: "active", icon: Zap, description: "High-efficiency electric propulsion for deep space" },
  { id: "nuclear", name: "Nuclear Thermal", type: "Nuclear", thrust: 75, efficiency: 85, fuelType: "Hydrogen", status: "testing", icon: Atom, description: "Fission-heated propellant for high thrust" },
  { id: "chemical", name: "Bipropellant", type: "Chemical", thrust: 100, efficiency: 45, fuelType: "LOX/LH2", status: "active", icon: Rocket, description: "Traditional liquid rocket propulsion" },
  { id: "plasma", name: "VASIMR Plasma", type: "Plasma", thrust: 6, efficiency: 95, fuelType: "Argon", status: "testing", icon: FlaskConical, description: "Variable specific impulse magnetoplasma" },
  { id: "solar-sail", name: "Solar Sail", type: "Photonic", thrust: 0.001, efficiency: 99, fuelType: "None", status: "testing", icon: Sun, description: "Solar radiation pressure for fuel-free propulsion" },
  { id: "fusion", name: "Fusion Drive", type: "Fusion", thrust: 200, efficiency: 92, fuelType: "D-He3", status: "theoretical", icon: Flame, description: "Deuterium-Helium3 fusion for rapid transit" },
];

export const materials: Material[] = [
  { id: "ti-al", name: "Ti-6Al-4V Alloy", category: "Lightweight Alloy", weight: 4.43, heatResistance: 85, radiationShield: 40, durability: 90, cost: 75, selfHealing: false, printable: true },
  { id: "cf-comp", name: "Carbon Fiber Composite", category: "Composite", weight: 1.6, heatResistance: 70, radiationShield: 25, durability: 85, cost: 60, selfHealing: false, printable: false },
  { id: "rcc", name: "RCC Shield", category: "Radiation Composite", weight: 3.2, heatResistance: 95, radiationShield: 92, durability: 75, cost: 90, selfHealing: false, printable: false },
  { id: "aerogel", name: "Silica Aerogel", category: "Thermal Insulation", weight: 0.2, heatResistance: 98, radiationShield: 15, durability: 40, cost: 85, selfHealing: false, printable: false },
  { id: "inconel", name: "Inconel 718", category: "Superalloy", weight: 8.19, heatResistance: 96, radiationShield: 55, durability: 95, cost: 80, selfHealing: false, printable: true },
  { id: "self-heal", name: "NanoHeal Composite", category: "Self-Healing", weight: 2.8, heatResistance: 78, radiationShield: 45, durability: 98, cost: 95, selfHealing: true, printable: false },
  { id: "printed-lattice", name: "3D Lattice Alloy", category: "3D Printed", weight: 1.1, heatResistance: 72, radiationShield: 30, durability: 80, cost: 40, selfHealing: false, printable: true },
  { id: "ablative-cool", name: "Ablative-Cool TPS", category: "Thermal Protection", weight: 5.5, heatResistance: 99, radiationShield: 60, durability: 65, cost: 92, selfHealing: false, printable: false },
];

export const lifeSupportMetrics: LifeSupportMetric[] = [
  { id: "o2", name: "O₂ Generation", value: 94, max: 100, unit: "%", status: "optimal", icon: Wind },
  { id: "co2", name: "CO₂ Scrubbing", value: 87, max: 100, unit: "%", status: "optimal", icon: Shield },
  { id: "water", name: "Water Recycling", value: 72, max: 100, unit: "%", status: "warning", icon: Droplets },
  { id: "pressure", name: "Cabin Pressure", value: 101.3, max: 120, unit: "kPa", status: "optimal", icon: Gauge },
  { id: "hydroponics", name: "Hydroponics Yield", value: 68, max: 100, unit: "%", status: "warning", icon: Sprout },
  { id: "biometrics", name: "Crew Health Index", value: 91, max: 100, unit: "%", status: "optimal", icon: HeartPulse },
];

export const performanceTimeline = [
  { time: "T+0h", thrust: 100, fuel: 100, efficiency: 45, temp: 22 },
  { time: "T+2h", thrust: 95, fuel: 88, efficiency: 52, temp: 24 },
  { time: "T+4h", thrust: 88, fuel: 76, efficiency: 61, temp: 23 },
  { time: "T+6h", thrust: 82, fuel: 65, efficiency: 70, temp: 25 },
  { time: "T+8h", thrust: 78, fuel: 55, efficiency: 78, temp: 22 },
  { time: "T+10h", thrust: 72, fuel: 44, efficiency: 85, temp: 21 },
  { time: "T+12h", thrust: 68, fuel: 35, efficiency: 90, temp: 23 },
];

export const materialComparison = [
  { property: "Weight", "Ti-6Al-4V": 44, "Carbon Fiber": 16, "RCC Shield": 32, "Aerogel": 2, "Inconel": 82, "NanoHeal": 28, "3D Lattice": 11, "Ablative TPS": 55 },
  { property: "Heat Resist", "Ti-6Al-4V": 85, "Carbon Fiber": 70, "RCC Shield": 95, "Aerogel": 98, "Inconel": 96, "NanoHeal": 78, "3D Lattice": 72, "Ablative TPS": 99 },
  { property: "Rad Shield", "Ti-6Al-4V": 40, "Carbon Fiber": 25, "RCC Shield": 92, "Aerogel": 15, "Inconel": 55, "NanoHeal": 45, "3D Lattice": 30, "Ablative TPS": 60 },
  { property: "Durability", "Ti-6Al-4V": 90, "Carbon Fiber": 85, "RCC Shield": 75, "Aerogel": 40, "Inconel": 95, "NanoHeal": 98, "3D Lattice": 80, "Ablative TPS": 65 },
  { property: "Cost Eff.", "Ti-6Al-4V": 25, "Carbon Fiber": 40, "RCC Shield": 10, "Aerogel": 15, "Inconel": 20, "NanoHeal": 5, "3D Lattice": 60, "Ablative TPS": 8 },
];

export interface SpacecraftModule {
  id: string;
  name: string;
  category: "propulsion" | "habitat" | "science" | "comms" | "isru" | "power";
  mass: number;
  power: number;
  description: string;
}

export const spacecraftModules: SpacecraftModule[] = [
  { id: "hab-core", name: "Habitat Core", category: "habitat", mass: 15000, power: -2.5, description: "Primary crew living quarters with radiation shielding" },
  { id: "ion-array", name: "Ion Array", category: "propulsion", mass: 3200, power: -8.0, description: "Clustered ion thrusters for primary propulsion" },
  { id: "solar-array", name: "Solar Array", category: "power", mass: 1800, power: 25.0, description: "Deployable photovoltaic panels, 25 kW output" },
  { id: "fusion-reactor", name: "Fusion Reactor", category: "power", mass: 8500, power: 100.0, description: "Compact D-He3 fusion power source" },
  { id: "science-lab", name: "Science Lab", category: "science", mass: 6000, power: -4.0, description: "Multi-purpose research and analysis module" },
  { id: "quantum-relay", name: "Quantum Relay", category: "comms", mass: 800, power: -1.5, description: "Entanglement-based instantaneous data transfer" },
  { id: "isru-unit", name: "ISRU Extractor", category: "isru", mass: 4500, power: -6.0, description: "In-situ resource extraction and processing" },
  { id: "biolab", name: "Bioregenerative Bay", category: "habitat", mass: 5000, power: -3.0, description: "Hydroponics, air recycling, and food production" },
  { id: "thermal-shield", name: "Thermal Shield", category: "habitat", mass: 2200, power: -0.5, description: "Active cooling + ablative re-entry protection" },
  { id: "nav-ai", name: "AI Nav Core", category: "comms", mass: 400, power: -2.0, description: "Autonomous navigation with real-time path optimization" },
];

export const navigationWaypoints = [
  { id: "earth", name: "Earth", x: 10, y: 50, type: "origin" },
  { id: "moon", name: "Moon", x: 20, y: 35, type: "waypoint" },
  { id: "mars", name: "Mars", x: 55, y: 60, type: "destination" },
  { id: "jupiter", name: "Jupiter", x: 80, y: 30, type: "waypoint" },
  { id: "asteroid", name: "Asteroid Belt", x: 42, y: 20, type: "hazard" },
];
