import { AlertTriangle, ShieldAlert, LogIn, Activity, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Alert } from "@/lib/mockData";

const severityStyles = {
  critical: "border-destructive/50 glow-danger",
  high: "border-destructive/30",
  medium: "border-warning/30",
  low: "border-border",
};

const typeIcons = {
  fraud: ShieldAlert,
  login: LogIn,
  transaction: Activity,
  system: Info,
};

const AlertCard = ({ alert }: { alert: Alert }) => {
  const Icon = typeIcons[alert.type];

  return (
    <div className={cn(
      "glass-card rounded-lg p-4 transition-all hover:bg-secondary/60",
      severityStyles[alert.severity],
      !alert.read && "border-l-4"
    )}>
      <div className="flex items-start gap-3">
        <div className={cn(
          "mt-0.5 rounded-md p-2",
          alert.severity === 'critical' ? "bg-destructive/20 text-destructive" :
          alert.severity === 'high' ? "bg-destructive/10 text-destructive" :
          alert.severity === 'medium' ? "bg-warning/10 text-warning" :
          "bg-muted text-muted-foreground"
        )}>
          <Icon className="h-4 w-4" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm leading-relaxed">{alert.message}</p>
          <div className="mt-1 flex items-center gap-2">
            <span className={cn(
              "font-display text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded",
              alert.severity === 'critical' ? "bg-destructive/20 text-destructive" :
              alert.severity === 'high' ? "bg-destructive/10 text-destructive" :
              alert.severity === 'medium' ? "bg-warning/10 text-warning" :
              "bg-muted text-muted-foreground"
            )}>
              {alert.severity}
            </span>
            <span className="text-xs text-muted-foreground">
              {new Date(alert.timestamp).toLocaleString()}
            </span>
          </div>
        </div>
        {!alert.read && (
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse-glow flex-shrink-0 mt-2" />
        )}
      </div>
    </div>
  );
};

export default AlertCard;
