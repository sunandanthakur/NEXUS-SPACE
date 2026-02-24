import { useState } from "react";
import { Pickaxe, Droplets, Wind as WindIcon, Fuel } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

const resources = [
  { name: "Water Ice", yield: 65, color: "hsl(200, 80%, 55%)" },
  { name: "Regolith Metals", yield: 40, color: "hsl(40, 90%, 55%)" },
  { name: "Oxygen (from rock)", yield: 78, color: "hsl(150, 60%, 45%)" },
  { name: "Hydrogen Fuel", yield: 30, color: "hsl(260, 60%, 60%)" },
];

const ISRUPanel = () => {
  const [extractionPower, setExtractionPower] = useState(60);
  const [siteRichness, setSiteRichness] = useState(70);

  const efficiency = Math.min(98, Math.round(extractionPower * 0.5 + siteRichness * 0.4));
  const dailyOutput = +(extractionPower * siteRichness * 0.0015).toFixed(1);

  const pieData = resources.map(r => ({
    name: r.name,
    value: Math.round(r.yield * (siteRichness / 100) * (extractionPower / 100)),
  }));

  return (
    <section>
      <h2 className="text-xl font-display font-semibold mb-4 text-glow flex items-center gap-3">
        <Pickaxe className="w-5 h-5 text-warning" />
        In-Situ Resource Utilization (ISRU)
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Controls */}
        <div className="glass rounded-lg p-5 border border-border">
          <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-5">Extraction Config</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-xs font-mono mb-2">
                <span className="text-muted-foreground">Extraction Power</span>
                <span className="text-primary">{extractionPower}%</span>
              </div>
              <Slider value={[extractionPower]} onValueChange={([v]) => setExtractionPower(v)} min={10} max={100} step={5} />
            </div>
            <div>
              <div className="flex justify-between text-xs font-mono mb-2">
                <span className="text-muted-foreground">Site Richness</span>
                <span className="text-primary">{siteRichness}%</span>
              </div>
              <Slider value={[siteRichness]} onValueChange={([v]) => setSiteRichness(v)} min={10} max={100} step={5} />
            </div>
            <div className="border-t border-border pt-4 space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-muted-foreground">Overall Efficiency</span>
                <span className="text-foreground font-bold">{efficiency}%</span>
              </div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-muted-foreground">Daily Output</span>
                <span className="text-primary font-bold">{dailyOutput} kg</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pie chart */}
        <div className="glass rounded-lg p-5 border border-border">
          <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">Resource Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                {pieData.map((_, i) => <Cell key={i} fill={resources[i].color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "hsl(220, 20%, 10%)", border: "1px solid hsl(215, 20%, 18%)", borderRadius: 8, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11, fontFamily: "JetBrains Mono" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Resource cards */}
        <div className="space-y-3">
          {resources.map((r, i) => {
            const simYield = Math.round(r.yield * (siteRichness / 100) * (extractionPower / 100));
            return (
              <div key={i} className="glass rounded-lg p-4 border border-border">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: r.color }} />
                    <span className="text-sm font-semibold">{r.name}</span>
                  </div>
                  <span className="text-sm font-display font-bold">{simYield}%</span>
                </div>
                <div className="relative h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${simYield}%`, backgroundColor: r.color }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ISRUPanel;
