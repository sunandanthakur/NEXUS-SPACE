import { useState } from "react";
import { lifeSupportMetrics } from "@/data/spaceData";
import { Slider } from "@/components/ui/slider";
import { Leaf, Users, Clock } from "lucide-react";

const statusColor = {
  optimal: "bg-success",
  warning: "bg-warning",
  critical: "bg-destructive",
};

const getStatus = (pct: number): "optimal" | "warning" | "critical" => {
  if (pct >= 80) return "optimal";
  if (pct >= 50) return "warning";
  return "critical";
};

const LifeSupportPanel = () => {
  const [crewSize, setCrewSize] = useState(6);
  const [missionDays, setMissionDays] = useState(180);
  const [foodProduction, setFoodProduction] = useState(40);

  const crewFactor = crewSize / 6;

  const adjustedMetrics = lifeSupportMetrics.map(m => {
    let adjustedValue = m.value;
    if (m.id === "o2") adjustedValue = Math.max(10, m.value - (crewFactor - 1) * 15);
    if (m.id === "co2") adjustedValue = Math.max(10, m.value - (crewFactor - 1) * 20);
    if (m.id === "water") adjustedValue = Math.max(10, m.value - (crewFactor - 1) * 18);
    const pct = (adjustedValue / m.max) * 100;
    return { ...m, value: +adjustedValue.toFixed(1), status: getStatus(pct) };
  });

  const foodSelfSufficiency = Math.min(100, foodProduction * (1 - (crewSize - 4) * 0.05));
  const totalWaterPerDay = +(crewSize * 2.5).toFixed(1);
  const o2PerDay = +(crewSize * 0.84).toFixed(2);
  const missionViability = Math.min(100, Math.round(
    (adjustedMetrics.reduce((a, m) => a + (m.value / m.max) * 100, 0) / adjustedMetrics.length + foodSelfSufficiency) / 2
  ));
  const viabilityStatus = getStatus(missionViability);

  return (
    <section>
      <h2 className="text-xl font-display font-semibold mb-4 text-glow">
        Life Support Configurator
      </h2>

      {/* Mission parameters */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
        <div className="glass rounded-lg p-5 border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-xs font-mono uppercase text-muted-foreground">Crew Size</span>
          </div>
          <div className="text-3xl font-display font-bold mb-3">{crewSize}</div>
          <Slider value={[crewSize]} onValueChange={([v]) => setCrewSize(v)} min={2} max={12} step={1} />
        </div>

        <div className="glass rounded-lg p-5 border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-primary" />
            <span className="text-xs font-mono uppercase text-muted-foreground">Mission Duration</span>
          </div>
          <div className="text-3xl font-display font-bold mb-3">{missionDays}<span className="text-sm text-muted-foreground ml-1 font-mono">days</span></div>
          <Slider value={[missionDays]} onValueChange={([v]) => setMissionDays(v)} min={30} max={900} step={30} />
        </div>

        <div className="glass rounded-lg p-5 border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Leaf className="w-4 h-4 text-success" />
            <span className="text-xs font-mono uppercase text-muted-foreground">Food Production</span>
          </div>
          <div className="text-3xl font-display font-bold mb-3">{foodProduction}<span className="text-sm text-muted-foreground ml-1 font-mono">%</span></div>
          <Slider value={[foodProduction]} onValueChange={([v]) => setFoodProduction(v)} min={0} max={100} step={5} />
        </div>

        <div className={`glass rounded-lg p-5 border ${viabilityStatus === "optimal" ? "border-glow" : viabilityStatus === "warning" ? "border-warning/30" : "border-destructive/30"}`}>
          <span className="text-xs font-mono uppercase text-muted-foreground">Mission Viability</span>
          <div className="flex items-center gap-2 mt-2">
            <div className={`w-2 h-2 rounded-full animate-pulse-glow ${statusColor[viabilityStatus]}`} />
            <span className="text-3xl font-display font-bold">{missionViability}%</span>
          </div>
          <div className="mt-3 space-y-1 text-xs font-mono text-muted-foreground">
            <div>O₂ need: {o2PerDay} kg/day</div>
            <div>H₂O need: {totalWaterPerDay} L/day</div>
            <div>Food self-suff: {foodSelfSufficiency.toFixed(0)}%</div>
          </div>
        </div>
      </div>

      {/* System metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {adjustedMetrics.map((metric) => {
          const Icon = metric.icon;
          const pct = (metric.value / metric.max) * 100;
          return (
            <div key={metric.id} className="glass rounded-lg p-5 border border-border">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">{metric.name}</h4>
                    <span className="text-xs text-muted-foreground font-mono uppercase">{metric.status}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-display font-bold">{metric.value}</span>
                  <span className="text-xs text-muted-foreground ml-1 font-mono">{metric.unit}</span>
                </div>
              </div>
              <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${statusColor[metric.status]}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default LifeSupportPanel;
