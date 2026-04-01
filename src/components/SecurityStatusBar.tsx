import { Shield, Wifi, Lock, Eye } from "lucide-react";
import { motion } from "framer-motion";

const indicators = [
  { icon: Shield, label: "Firewall", status: "active" },
  { icon: Lock, label: "Encryption", status: "active" },
  { icon: Wifi, label: "Network", status: "secure" },
  { icon: Eye, label: "Monitoring", status: "active" },
];

const SecurityStatusBar = () => {
  return (
    <div className="flex items-center gap-4 rounded-lg bg-secondary/50 px-4 py-2">
      {indicators.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="flex items-center gap-1.5"
        >
          <div className="relative">
            <item.icon className="h-4 w-4 text-primary" />
            <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-success animate-pulse-glow" />
          </div>
          <span className="hidden text-xs text-muted-foreground sm:inline">{item.label}</span>
        </motion.div>
      ))}
      <span className="ml-auto font-display text-xs text-primary">SECURE</span>
    </div>
  );
};

export default SecurityStatusBar;
