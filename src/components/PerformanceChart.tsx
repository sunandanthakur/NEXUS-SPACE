import { performanceTimeline } from "@/data/spaceData";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const PerformanceChart = () => {
  return (
    <section>
      <h2 className="text-xl font-display font-semibold mb-4 text-glow">
        Mission Performance Timeline
      </h2>
      <div className="glass rounded-lg p-5 border border-border">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={performanceTimeline}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(215, 20%, 18%)" />
            <XAxis dataKey="time" tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 12, fontFamily: "JetBrains Mono" }} axisLine={{ stroke: "hsl(215, 20%, 18%)" }} />
            <YAxis tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 12, fontFamily: "JetBrains Mono" }} axisLine={{ stroke: "hsl(215, 20%, 18%)" }} />
            <Tooltip contentStyle={{ background: "hsl(220, 20%, 10%)", border: "1px solid hsl(215, 20%, 18%)", borderRadius: 8, fontFamily: "Exo 2" }} />
            <Legend wrapperStyle={{ fontSize: 12, fontFamily: "JetBrains Mono" }} />
            <Line type="monotone" dataKey="thrust" stroke="hsl(185, 80%, 50%)" strokeWidth={2} dot={{ r: 3 }} name="Thrust %" />
            <Line type="monotone" dataKey="fuel" stroke="hsl(40, 90%, 55%)" strokeWidth={2} dot={{ r: 3 }} name="Fuel %" />
            <Line type="monotone" dataKey="efficiency" stroke="hsl(150, 60%, 45%)" strokeWidth={2} dot={{ r: 3 }} name="Efficiency %" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default PerformanceChart;
