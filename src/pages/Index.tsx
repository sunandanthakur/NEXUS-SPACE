import { Rocket, Satellite } from "lucide-react";
import heroImage from "@/assets/hero-space.png";
import PropulsionPanel from "@/components/PropulsionPanel";
import MaterialsPanel from "@/components/MaterialsPanel";
import LifeSupportPanel from "@/components/LifeSupportPanel";
import PerformanceChart from "@/components/PerformanceChart";
import PredictiveAnalytics from "@/components/PredictiveAnalytics";
import ModularSpacecraft from "@/components/ModularSpacecraft";
import AINavigation from "@/components/AINavigation";
import QuantumComms from "@/components/QuantumComms";
import ISRUPanel from "@/components/ISRUPanel";

const Index = () => {
  return (
    <div className="min-h-screen bg-background grid-pattern">
      {/* Header */}
      <header className="border-b border-border glass sticky top-0 z-50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center glow-primary">
              <Rocket className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-base font-display font-bold tracking-wider">NEXUS SPACE</h1>
              <p className="text-[10px] font-mono text-muted-foreground tracking-widest uppercase">Advanced Travel Systems</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
            <Satellite className="w-4 h-4 text-primary animate-pulse-glow" />
            <span>SYSTEMS ONLINE</span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-64 overflow-hidden">
        <img src={heroImage} alt="Deep space vista" className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 to-background" />
        <div className="relative container h-full flex flex-col justify-end pb-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-glow mb-2">
            Mission Control Dashboard
          </h2>
          <p className="text-muted-foreground max-w-xl">
            Next-generation mission control integrating advanced propulsion, smart materials, bioregenerative life support, AI navigation, quantum communications, and in-situ resource utilization.
          </p>
        </div>
      </section>

      {/* Dashboard */}
      <main className="container py-8 space-y-12">
        <PropulsionPanel />
        <PerformanceChart />
        <MaterialsPanel />
        <ModularSpacecraft />
        <LifeSupportPanel />
        <AINavigation />
        <QuantumComms />
        <ISRUPanel />
        <PredictiveAnalytics />
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6">
        <div className="container text-center text-xs font-mono text-muted-foreground">
          NEXUS SPACE SYSTEMS · MISSION CONTROL v3.0.0 · QUANTUM RELAY ACTIVE
        </div>
      </footer>
    </div>
  );
};

export default Index;
