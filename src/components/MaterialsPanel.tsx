import { useState } from "react";
import { materials, materialComparison } from "@/data/spaceData";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { Slider } from "@/components/ui/slider";
import { Thermometer, RadioTower, Activity } from "lucide-react";

const colors = ["hsl(185, 80%, 50%)", "hsl(260, 60%, 60%)", "hsl(150, 60%, 45%)", "hsl(40, 90%, 55%)", "hsl(0, 70%, 55%)"];

const MaterialsPanel = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>(["ti-al", "rcc", "inconel"]);
  const [simTemp, setSimTemp] = useState(500);
  const [simRadiation, setSimRadiation] = useState(50);
  const [simStress, setSimStress] = useState(60);

  const toggle = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter(x => x !== id) : prev) : [...prev, id]
    );
  };

  const getSimScore = (mat: typeof materials[0], prop: string) => {
    const tempFactor = simTemp / 1000;
    const radFactor = simRadiation / 100;
    const stressFactor = simStress / 100;
    switch (prop) {
      case "Heat Resist": return Math.max(5, mat.heatResistance * (1 - tempFactor * 0.3));
      case "Rad Shield": return Math.max(5, mat.radiationShield * (1 - radFactor * 0.2));
      case "Durability": return Math.max(5, mat.durability * (1 - stressFactor * 0.25));
      case "Weight": return (mat.weight / 8.19) * 100;
      case "Cost Eff.": return 100 - mat.cost;
      default: return 50;
    }
  };

  const radarData = materialComparison.map(row => {
    const entry: Record<string, string | number> = { property: row.property };
    materials.filter(m => selectedIds.includes(m.id)).forEach(mat => {
      entry[mat.name] = +getSimScore(mat, row.property).toFixed(0);
    });
    return entry;
  });

  const selectedMats = materials.filter(m => selectedIds.includes(m.id));

  return (
    <section>
      <h2 className="text-xl font-display font-semibold mb-4 text-glow">
        Advanced Materials Simulation
      </h2>

      {/* Selectable material cards */}
      <div className="space-y-3 mb-6">
        {materials.map((mat, i) => {
          const isSelected = selectedIds.includes(mat.id);
          const heatSim = getSimScore(mat, "Heat Resist").toFixed(0);
          const radSim = getSimScore(mat, "Rad Shield").toFixed(0);
          const durSim = getSimScore(mat, "Durability").toFixed(0);
          return (
            <div
              key={mat.id}
              onClick={() => toggle(mat.id)}
              className={`glass rounded-lg p-4 border cursor-pointer transition-all duration-200 flex items-center justify-between ${
                isSelected ? "border-primary/40 ring-1 ring-primary/20" : "border-border opacity-60 hover:opacity-90"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: colors[i] }} />
                <div>
                  <h4 className="font-semibold text-sm">{mat.name}</h4>
                  <span className="text-xs text-muted-foreground font-mono">{mat.category}</span>
                </div>
              </div>
              <div className="flex gap-4 text-xs font-mono">
                <div className="text-center">
                  <div className="text-foreground font-bold">{heatSim}%</div>
                  <div className="text-muted-foreground">Heat</div>
                </div>
                <div className="text-center">
                  <div className="text-foreground font-bold">{radSim}%</div>
                  <div className="text-muted-foreground">Rad</div>
                </div>
                <div className="text-center">
                  <div className="text-foreground font-bold">{durSim}%</div>
                  <div className="text-muted-foreground">Dur</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Simulation controls */}
        <div className="glass rounded-lg p-5 border border-border">
          <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-5">
            Space Condition Simulator
          </h3>
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between text-xs font-mono mb-2">
                <span className="text-muted-foreground flex items-center gap-1"><Thermometer className="w-3 h-3" /> Temperature</span>
                <span className="text-primary">{simTemp}°C</span>
              </div>
              <Slider value={[simTemp]} onValueChange={([v]) => setSimTemp(v)} min={-200} max={2000} step={50} />
            </div>
            <div>
              <div className="flex items-center justify-between text-xs font-mono mb-2">
                <span className="text-muted-foreground flex items-center gap-1"><RadioTower className="w-3 h-3" /> Radiation</span>
                <span className="text-primary">{simRadiation} mSv/h</span>
              </div>
              <Slider value={[simRadiation]} onValueChange={([v]) => setSimRadiation(v)} min={0} max={100} step={5} />
            </div>
            <div>
              <div className="flex items-center justify-between text-xs font-mono mb-2">
                <span className="text-muted-foreground flex items-center gap-1"><Activity className="w-3 h-3" /> Mechanical Stress</span>
                <span className="text-primary">{simStress}%</span>
              </div>
              <Slider value={[simStress]} onValueChange={([v]) => setSimStress(v)} min={0} max={100} step={5} />
            </div>
          </div>
        </div>

        {/* Radar chart */}
        <div className="glass rounded-lg p-5 border border-border lg:col-span-2">
          <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">
            Simulated Performance Radar
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="hsl(215, 20%, 18%)" />
              <PolarAngleAxis dataKey="property" tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 11, fontFamily: "JetBrains Mono" }} />
              <Tooltip contentStyle={{ background: "hsl(220, 20%, 10%)", border: "1px solid hsl(215, 20%, 18%)", borderRadius: 8 }} />
              {selectedMats.map((mat, i) => {
                const ci = materials.findIndex(m => m.id === mat.id);
                return (
                  <Radar key={mat.id} name={mat.name} dataKey={mat.name} stroke={colors[ci]} fill={colors[ci]} fillOpacity={0.15} />
                );
              })}
              <Legend wrapperStyle={{ fontSize: 11, fontFamily: "JetBrains Mono" }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default MaterialsPanel;
