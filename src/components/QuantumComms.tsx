import { useState } from "react";
import { Radio, Wifi, Lock, Signal } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const bandwidthData = Array.from({ length: 12 }, (_, i) => ({
  time: `T+${i * 2}h`,
  classical: Math.max(5, 100 - i * 7 + (Math.random() - 0.5) * 10),
  quantum: Math.max(60, 95 - i * 1.5 + (Math.random() - 0.5) * 5),
}));

const QuantumComms = () => {
  const [entangled, setEntangled] = useState(true);

  return (
    <section>
      <h2 className="text-xl font-display font-semibold mb-4 text-glow flex items-center gap-3">
        <Radio className="w-5 h-5 text-info" />
        Quantum Communication Array
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="glass rounded-lg p-4 border border-glow text-center">
          <div className="text-xs font-mono text-muted-foreground uppercase mb-1">Entanglement</div>
          <div className="text-2xl font-display font-bold text-success">ACTIVE</div>
          <div className="w-2 h-2 rounded-full bg-success mx-auto mt-2 animate-pulse-glow" />
        </div>
        <div className="glass rounded-lg p-4 border border-border text-center">
          <div className="text-xs font-mono text-muted-foreground uppercase mb-1 flex items-center justify-center gap-1"><Signal className="w-3 h-3" /> Signal</div>
          <div className="text-2xl font-display font-bold">98.2<span className="text-sm text-muted-foreground font-mono">%</span></div>
        </div>
        <div className="glass rounded-lg p-4 border border-border text-center">
          <div className="text-xs font-mono text-muted-foreground uppercase mb-1 flex items-center justify-center gap-1"><Lock className="w-3 h-3" /> Encryption</div>
          <div className="text-2xl font-display font-bold text-primary">QKD-256</div>
        </div>
        <div className="glass rounded-lg p-4 border border-border text-center">
          <div className="text-xs font-mono text-muted-foreground uppercase mb-1 flex items-center justify-center gap-1"><Wifi className="w-3 h-3" /> Latency</div>
          <div className="text-2xl font-display font-bold">0.001<span className="text-sm text-muted-foreground font-mono">ms</span></div>
        </div>
      </div>

      <div className="glass rounded-lg p-5 border border-border">
        <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">
          Bandwidth: Classical vs Quantum Channel
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={bandwidthData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(215, 20%, 18%)" />
            <XAxis dataKey="time" tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={{ stroke: "hsl(215, 20%, 18%)" }} />
            <YAxis tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={{ stroke: "hsl(215, 20%, 18%)" }} domain={[0, 110]} />
            <Tooltip contentStyle={{ background: "hsl(220, 20%, 10%)", border: "1px solid hsl(215, 20%, 18%)", borderRadius: 8 }} />
            <Area type="monotone" dataKey="classical" stroke="hsl(40, 90%, 55%)" fill="hsl(40, 90%, 55%)" fillOpacity={0.1} strokeWidth={2} name="Classical %" />
            <Area type="monotone" dataKey="quantum" stroke="hsl(185, 80%, 50%)" fill="hsl(185, 80%, 50%)" fillOpacity={0.15} strokeWidth={2} name="Quantum %" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default QuantumComms;
