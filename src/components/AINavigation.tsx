import { useState } from "react";
import { navigationWaypoints } from "@/data/spaceData";
import { Compass, Target, AlertTriangle, CheckCircle, Navigation } from "lucide-react";
import { Slider } from "@/components/ui/slider";

const AINavigation = () => {
  const [speed, setSpeed] = useState(50);
  const [fuelBudget, setFuelBudget] = useState(80);

  const travelTime = Math.max(30, Math.round(365 * (100 / speed) * 0.7 * (100 / fuelBudget)));
  const fuelUsed = Math.min(100, Math.round(speed * 0.8 + (100 - fuelBudget) * 0.3));
  const safetyScore = Math.max(20, 100 - Math.round((speed - 30) * 0.5) - Math.round((100 - fuelBudget) * 0.2));
  const pathEfficiency = Math.min(99, Math.round(70 + fuelBudget * 0.2 - speed * 0.1));

  const getStatusColor = (v: number) => v >= 75 ? "text-success" : v >= 50 ? "text-warning" : "text-destructive";

  const corrections = [
    { time: "T+12h", action: "Gravity assist trajectory adjustment", status: "executed" },
    { time: "T+48h", action: "Micro-debris avoidance maneuver", status: "executed" },
    { time: "T+96h", action: "Solar wind compensation burn", status: "scheduled" },
    { time: "T+144h", action: "Orbital insertion pre-correction", status: "predicted" },
  ];

  return (
    <section>
      <h2 className="text-xl font-display font-semibold mb-4 text-glow flex items-center gap-3">
        <Navigation className="w-5 h-5 text-primary" />
        AI Autonomous Navigation
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Controls */}
        <div className="glass rounded-lg p-5 border border-border">
          <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-5">Mission Parameters</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-xs font-mono mb-2">
                <span className="text-muted-foreground">Cruise Speed</span>
                <span className="text-primary">{speed} km/s</span>
              </div>
              <Slider value={[speed]} onValueChange={([v]) => setSpeed(v)} min={10} max={100} step={5} />
            </div>
            <div>
              <div className="flex justify-between text-xs font-mono mb-2">
                <span className="text-muted-foreground">Fuel Budget</span>
                <span className="text-primary">{fuelBudget}%</span>
              </div>
              <Slider value={[fuelBudget]} onValueChange={([v]) => setFuelBudget(v)} min={30} max={100} step={5} />
            </div>
            <div className="border-t border-border pt-4 space-y-3">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-muted-foreground">Est. Travel Time</span>
                <span className="text-foreground font-bold">{travelTime} days</span>
              </div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-muted-foreground">Fuel Consumption</span>
                <span className={`font-bold ${getStatusColor(100 - fuelUsed)}`}>{fuelUsed}%</span>
              </div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-muted-foreground">Safety Score</span>
                <span className={`font-bold ${getStatusColor(safetyScore)}`}>{safetyScore}%</span>
              </div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-muted-foreground">Path Efficiency</span>
                <span className={`font-bold ${getStatusColor(pathEfficiency)}`}>{pathEfficiency}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Star map */}
        <div className="glass rounded-lg p-5 border border-border">
          <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">Navigation Map</h3>
          <div className="relative w-full h-64 bg-secondary/30 rounded-lg overflow-hidden">
            {/* Grid */}
            <div className="absolute inset-0 grid-pattern opacity-50" />
            {/* Path line */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
              <path
                d="M 10 50 Q 20 35 20 35 Q 30 25 42 20 Q 50 30 55 60 Q 65 45 80 30"
                fill="none"
                stroke="hsl(185, 80%, 50%)"
                strokeWidth="0.5"
                strokeDasharray="2 2"
                opacity="0.6"
              />
              <path
                d="M 10 50 C 25 42 45 55 55 60"
                fill="none"
                stroke="hsl(185, 80%, 50%)"
                strokeWidth="1"
                opacity="0.9"
              />
            </svg>
            {/* Waypoints */}
            {navigationWaypoints.map(wp => (
              <div
                key={wp.id}
                className="absolute flex flex-col items-center"
                style={{ left: `${wp.x}%`, top: `${wp.y}%`, transform: "translate(-50%, -50%)" }}
              >
                <div className={`w-3 h-3 rounded-full ${
                  wp.type === "origin" ? "bg-success" :
                  wp.type === "destination" ? "bg-primary animate-pulse-glow" :
                  wp.type === "hazard" ? "bg-destructive" : "bg-warning"
                }`} />
                <span className="text-[9px] font-mono text-muted-foreground mt-1 whitespace-nowrap">{wp.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Course corrections */}
        <div className="glass rounded-lg p-5 border border-border">
          <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">AI Course Corrections</h3>
          <div className="space-y-3">
            {corrections.map((c, i) => (
              <div key={i} className="flex items-start gap-3 text-xs">
                <div className="mt-0.5">
                  {c.status === "executed" ? <CheckCircle className="w-3.5 h-3.5 text-success" /> :
                   c.status === "scheduled" ? <Target className="w-3.5 h-3.5 text-warning" /> :
                   <Compass className="w-3.5 h-3.5 text-muted-foreground" />}
                </div>
                <div>
                  <span className="font-mono text-muted-foreground">{c.time}</span>
                  <p className="text-foreground mt-0.5">{c.action}</p>
                  <span className={`font-mono uppercase text-[10px] ${
                    c.status === "executed" ? "text-success" : c.status === "scheduled" ? "text-warning" : "text-muted-foreground"
                  }`}>{c.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AINavigation;
