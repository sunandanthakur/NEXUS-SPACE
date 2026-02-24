import { useState, useMemo } from "react";
import { spacecraftModules, SpacecraftModule } from "@/data/spaceData";
import { Box, Plus, X, Zap, Weight } from "lucide-react";

const categoryColors: Record<string, string> = {
  propulsion: "border-primary/40 bg-primary/5",
  habitat: "border-success/40 bg-success/5",
  science: "border-accent/40 bg-accent/5",
  comms: "border-info/40 bg-info/5",
  isru: "border-warning/40 bg-warning/5",
  power: "border-primary/40 bg-primary/5",
};

const categoryLabels: Record<string, string> = {
  propulsion: "PROPULSION",
  habitat: "HABITAT",
  science: "SCIENCE",
  comms: "COMMS & NAV",
  isru: "ISRU",
  power: "POWER",
};

const ModularSpacecraft = () => {
  const [equipped, setEquipped] = useState<string[]>(["hab-core", "ion-array", "solar-array"]);

  const toggle = (id: string) => {
    setEquipped(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const equippedModules = spacecraftModules.filter(m => equipped.includes(m.id));
  const totalMass = equippedModules.reduce((a, m) => a + m.mass, 0);
  const totalPower = equippedModules.reduce((a, m) => a + m.power, 0);
  const powerStatus = totalPower >= 0 ? "optimal" : totalPower >= -5 ? "warning" : "critical";

  const categories = useMemo(() => {
    const cats = new Map<string, SpacecraftModule[]>();
    spacecraftModules.forEach(m => {
      if (!cats.has(m.category)) cats.set(m.category, []);
      cats.get(m.category)!.push(m);
    });
    return cats;
  }, []);

  return (
    <section>
      <h2 className="text-xl font-display font-semibold mb-4 text-glow flex items-center gap-3">
        <Box className="w-5 h-5 text-primary" />
        Modular Spacecraft Designer
      </h2>

      {/* Stats bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="glass rounded-lg p-4 border border-border text-center">
          <div className="text-xs font-mono text-muted-foreground uppercase mb-1">Modules</div>
          <div className="text-2xl font-display font-bold">{equipped.length}</div>
        </div>
        <div className="glass rounded-lg p-4 border border-border text-center">
          <div className="text-xs font-mono text-muted-foreground uppercase mb-1 flex items-center justify-center gap-1"><Weight className="w-3 h-3" /> Total Mass</div>
          <div className="text-2xl font-display font-bold">{(totalMass / 1000).toFixed(1)}<span className="text-sm text-muted-foreground ml-1 font-mono">t</span></div>
        </div>
        <div className={`glass rounded-lg p-4 border text-center ${powerStatus === "optimal" ? "border-glow" : powerStatus === "warning" ? "border-warning/30" : "border-destructive/30"}`}>
          <div className="text-xs font-mono text-muted-foreground uppercase mb-1 flex items-center justify-center gap-1"><Zap className="w-3 h-3" /> Net Power</div>
          <div className={`text-2xl font-display font-bold ${totalPower >= 0 ? "text-success" : "text-destructive"}`}>{totalPower > 0 ? "+" : ""}{totalPower.toFixed(1)}<span className="text-sm text-muted-foreground ml-1 font-mono">kW</span></div>
        </div>
        <div className="glass rounded-lg p-4 border border-border text-center">
          <div className="text-xs font-mono text-muted-foreground uppercase mb-1">TWR Est.</div>
          <div className="text-2xl font-display font-bold">{totalMass > 0 ? (equipped.includes("fusion-reactor") ? (200000 / totalMass * 9.81).toFixed(2) : equipped.includes("ion-array") ? (500 / totalMass * 9.81 * 1000).toFixed(3) : "0.000") : "N/A"}</div>
        </div>
      </div>

      {/* Module grid */}
      <div className="space-y-4">
        {Array.from(categories.entries()).map(([cat, modules]) => (
          <div key={cat}>
            <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">{categoryLabels[cat]}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {modules.map(mod => {
                const isEquipped = equipped.includes(mod.id);
                return (
                  <div
                    key={mod.id}
                    onClick={() => toggle(mod.id)}
                    className={`glass rounded-lg p-4 border cursor-pointer transition-all duration-200 ${
                      isEquipped ? `${categoryColors[cat]} ring-1 ring-primary/20` : "border-border opacity-50 hover:opacity-80"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-sm">{mod.name}</h4>
                      {isEquipped
                        ? <X className="w-4 h-4 text-muted-foreground" />
                        : <Plus className="w-4 h-4 text-muted-foreground" />
                      }
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{mod.description}</p>
                    <div className="flex gap-3 text-xs font-mono">
                      <span>{(mod.mass / 1000).toFixed(1)}t</span>
                      <span className={mod.power >= 0 ? "text-success" : "text-warning"}>{mod.power > 0 ? "+" : ""}{mod.power}kW</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ModularSpacecraft;
