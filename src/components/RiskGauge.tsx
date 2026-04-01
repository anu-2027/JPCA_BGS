import { motion } from "framer-motion";

interface RiskGaugeProps {
  score: number;
  size?: number;
}

const RiskGauge = ({ score, size = 180 }: RiskGaugeProps) => {
  const getColor = () => {
    if (score <= 30) return "hsl(var(--success))";
    if (score <= 60) return "hsl(var(--warning))";
    return "hsl(var(--destructive))";
  };

  const getLabel = () => {
    if (score <= 30) return "LOW RISK";
    if (score <= 60) return "MEDIUM";
    return "HIGH RISK";
  };

  const circumference = 2 * Math.PI * 70;
  const dashOffset = circumference - (score / 100) * circumference * 0.75;

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width={size} height={size} viewBox="0 0 160 160">
        <circle
          cx="80" cy="80" r="70"
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="8"
          strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
          strokeLinecap="round"
          transform="rotate(135 80 80)"
        />
        <motion.circle
          cx="80" cy="80" r="70"
          fill="none"
          stroke={getColor()}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeLinecap="round"
          transform="rotate(135 80 80)"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ filter: `drop-shadow(0 0 6px ${getColor()})` }}
        />
        <text x="80" y="72" textAnchor="middle" className="fill-foreground font-display text-3xl font-bold">
          {score}
        </text>
        <text x="80" y="95" textAnchor="middle" className="fill-muted-foreground font-display text-xs tracking-widest">
          {getLabel()}
        </text>
      </svg>
    </div>
  );
};

export default RiskGauge;
