import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  status?: "optimal" | "warning" | "critical" | "active" | "testing" | "theoretical";
  subtitle?: string;
  className?: string;
}

const statusStyles = {
  optimal: "border-glow text-success",
  active: "border-glow",
  warning: "border-warning/30 shadow-[0_0_15px_hsl(40_90%_55%/0.1)]",
  critical: "border-destructive/30 shadow-[0_0_15px_hsl(0_70%_55%/0.1)]",
  testing: "border-accent/30 shadow-[0_0_15px_hsl(260_60%_60%/0.1)]",
  theoretical: "border-muted-foreground/20",
};

const dotStyles = {
  optimal: "bg-success",
  active: "bg-primary",
  warning: "bg-warning",
  critical: "bg-destructive",
  testing: "bg-accent",
  theoretical: "bg-muted-foreground",
};

const MetricCard = ({ title, value, unit, icon: Icon, status = "optimal", subtitle, className }: MetricCardProps) => {
  return (
    <div className={cn(
      "glass rounded-lg p-5 border transition-all duration-300 hover:scale-[1.02]",
      statusStyles[status],
      className
    )}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={cn("w-2 h-2 rounded-full animate-pulse-glow", dotStyles[status])} />
          <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{title}</span>
        </div>
        <Icon className="w-4 h-4 text-primary opacity-60" />
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-display font-bold text-foreground">{value}</span>
        {unit && <span className="text-sm text-muted-foreground font-mono">{unit}</span>}
      </div>
      {subtitle && <p className="text-xs text-muted-foreground mt-2">{subtitle}</p>}
    </div>
  );
};

export default MetricCard;
