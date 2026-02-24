import { useMemo } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart } from "recharts";
import { Brain, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";

const generatePredictions = () => {
  const data = [];
  for (let i = 0; i <= 24; i += 2) {
    const noise = () => (Math.random() - 0.5) * 4;
    const thrustActual = 100 - i * 1.3 + noise();
    const thrustPredicted = 100 - i * 1.25;
    const fuelActual = 100 - i * 2.8 + noise();
    const fuelPredicted = 100 - i * 2.7;
    const failureProb = Math.min(30, 2 + i * 0.8 + Math.abs(noise()));
    data.push({
      time: `T+${i}h`,
      thrustActual: +thrustActual.toFixed(1),
      thrustPredicted: +thrustPredicted.toFixed(1),
      fuelActual: +fuelActual.toFixed(1),
      fuelPredicted: +fuelPredicted.toFixed(1),
      failureProb: +failureProb.toFixed(1),
    });
  }
  return data;
};

const insights = [
  { type: "success" as const, text: "Propulsion efficiency 12% above predicted baseline" },
  { type: "warning" as const, text: "Fuel consumption rate trending 3% higher than optimal" },
  { type: "success" as const, text: "Life-support CO₂ levels within safe margins through T+48h" },
  { type: "warning" as const, text: "RCC Shield thermal stress approaching simulation threshold" },
];

const PredictiveAnalytics = () => {
  const data = useMemo(() => generatePredictions(), []);

  return (
    <section>
      <h2 className="text-xl font-display font-semibold mb-4 text-glow flex items-center gap-3">
        <Brain className="w-5 h-5 text-accent" />
        AI Predictive Analytics
      </h2>

      {/* Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
        {insights.map((insight, i) => (
          <div key={i} className={`glass rounded-lg p-4 border flex items-start gap-3 ${
            insight.type === "success" ? "border-success/20" : "border-warning/20"
          }`}>
            {insight.type === "success"
              ? <CheckCircle className="w-4 h-4 text-success mt-0.5 shrink-0" />
              : <AlertTriangle className="w-4 h-4 text-warning mt-0.5 shrink-0" />
            }
            <span className="text-sm">{insight.text}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Thrust prediction */}
        <div className="glass rounded-lg p-5 border border-border">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
              Thrust Prediction vs Actual
            </h3>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(215, 20%, 18%)" />
              <XAxis dataKey="time" tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={{ stroke: "hsl(215, 20%, 18%)" }} />
              <YAxis tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={{ stroke: "hsl(215, 20%, 18%)" }} />
              <Tooltip contentStyle={{ background: "hsl(220, 20%, 10%)", border: "1px solid hsl(215, 20%, 18%)", borderRadius: 8 }} />
              <Legend wrapperStyle={{ fontSize: 11, fontFamily: "JetBrains Mono" }} />
              <Line type="monotone" dataKey="thrustActual" stroke="hsl(185, 80%, 50%)" strokeWidth={2} dot={{ r: 2 }} name="Actual %" />
              <Line type="monotone" dataKey="thrustPredicted" stroke="hsl(185, 80%, 50%)" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Predicted %" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Failure probability */}
        <div className="glass rounded-lg p-5 border border-border">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-warning" />
            <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
              Failure Probability Forecast
            </h3>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(215, 20%, 18%)" />
              <XAxis dataKey="time" tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={{ stroke: "hsl(215, 20%, 18%)" }} />
              <YAxis tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={{ stroke: "hsl(215, 20%, 18%)" }} domain={[0, 40]} />
              <Tooltip contentStyle={{ background: "hsl(220, 20%, 10%)", border: "1px solid hsl(215, 20%, 18%)", borderRadius: 8 }} />
              <Area type="monotone" dataKey="failureProb" stroke="hsl(0, 70%, 55%)" fill="hsl(0, 70%, 55%)" fillOpacity={0.15} strokeWidth={2} name="Failure %" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default PredictiveAnalytics;
