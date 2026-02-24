import { useState } from "react";
import { propulsionSystems } from "@/data/spaceData";
import MetricCard from "./MetricCard";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Slider } from "@/components/ui/slider";
import { Settings2 } from "lucide-react";

const barColors = ["hsl(185, 80%, 50%)", "hsl(260, 60%, 60%)", "hsl(150, 60%, 45%)", "hsl(40, 90%, 55%)", "hsl(200, 80%, 55%)", "hsl(0, 70%, 55%)"];

const PropulsionPanel = () => {
  const [selectedId, setSelectedId] = useState<string>("ion");
  const [thrustMultiplier, setThrustMultiplier] = useState(100);
  const [fuelMix, setFuelMix] = useState(50);

  const selected = propulsionSystems.find(s => s.id === selectedId)!;
  const simThrust = +(selected.thrust * (thrustMultiplier / 100)).toFixed(2);
  const simEfficiency = Math.min(99, +(selected.efficiency * (1 - (thrustMultiplier - 100) * 0.002) * (1 + (fuelMix - 50) * 0.001)).toFixed(1));
  const simFuelBurn = +((thrustMultiplier / 100) * (1 + (100 - fuelMix) * 0.005) * 12.4).toFixed(1);
  const deltaV = +(simThrust * simEfficiency * 0.12).toFixed(1);

  const chartData = propulsionSystems.map(p => ({
    name: p.name.split(" ")[0],
    thrust: p.id === selectedId ? simThrust : p.thrust,
    efficiency: p.id === selectedId ? simEfficiency : p.efficiency,
  }));

  return (
    <section>
      <h2 className="text-xl font-display font-semibold mb-4 text-glow">
        Propulsion Systems
      </h2>

      {/* Selectable cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {propulsionSystems.map((sys) => (
          <div
            key={sys.id}
            onClick={() => setSelectedId(sys.id)}
            className={`cursor-pointer transition-all duration-200 rounded-lg ${selectedId === sys.id ? "ring-2 ring-primary/60 scale-[1.02]" : "opacity-70 hover:opacity-100"}`}
          >
            <MetricCard
              title={sys.name}
              value={sys.id === selectedId ? simEfficiency : sys.efficiency}
              unit="% eff"
              icon={sys.icon}
              status={sys.status}
              subtitle={`${sys.fuelType} · ${sys.id === selectedId ? simThrust : sys.thrust} kN`}
            />
          </div>
        ))}
      </div>

      {/* Configurator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="glass rounded-lg p-5 border border-border lg:col-span-1">
          <div className="flex items-center gap-2 mb-5">
            <Settings2 className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
              Configure: {selected.name}
            </h3>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-xs font-mono mb-2">
                <span className="text-muted-foreground">Thrust Level</span>
                <span className="text-primary">{thrustMultiplier}%</span>
              </div>
              <Slider
                value={[thrustMultiplier]}
                onValueChange={([v]) => setThrustMultiplier(v)}
                min={20}
                max={150}
                step={5}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono mb-2">
                <span className="text-muted-foreground">Fuel Optimization</span>
                <span className="text-primary">{fuelMix}%</span>
              </div>
              <Slider
                value={[fuelMix]}
                onValueChange={([v]) => setFuelMix(v)}
                min={0}
                max={100}
                step={5}
                className="w-full"
              />
            </div>

            <div className="border-t border-border pt-4 space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-muted-foreground">Sim. Thrust</span>
                <span className="text-foreground font-bold">{simThrust} kN</span>
              </div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-muted-foreground">Sim. Efficiency</span>
                <span className="text-foreground font-bold">{simEfficiency}%</span>
              </div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-muted-foreground">Fuel Burn Rate</span>
                <span className="text-foreground font-bold">{simFuelBurn} kg/h</span>
              </div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-muted-foreground">Est. ΔV</span>
                <span className="text-primary font-bold">{deltaV} km/s</span>
              </div>
            </div>
          </div>
        </div>

        <div className="glass rounded-lg p-5 border border-border lg:col-span-2">
          <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">
            Thrust vs Efficiency Comparison
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData} barGap={8}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(215, 20%, 18%)" />
              <XAxis dataKey="name" tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 12, fontFamily: "JetBrains Mono" }} axisLine={{ stroke: "hsl(215, 20%, 18%)" }} />
              <YAxis tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 12, fontFamily: "JetBrains Mono" }} axisLine={{ stroke: "hsl(215, 20%, 18%)" }} />
              <Tooltip contentStyle={{ background: "hsl(220, 20%, 10%)", border: "1px solid hsl(215, 20%, 18%)", borderRadius: 8, fontFamily: "Exo 2" }} labelStyle={{ color: "hsl(200, 20%, 90%)" }} />
              <Bar dataKey="efficiency" name="Efficiency %" radius={[4, 4, 0, 0]}>
                {chartData.map((_, i) => <Cell key={i} fill={barColors[i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default PropulsionPanel;
