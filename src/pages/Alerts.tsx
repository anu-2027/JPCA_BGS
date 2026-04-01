import { motion } from "framer-motion";
import { Bell, ShieldAlert } from "lucide-react";
import AlertCard from "@/components/AlertCard";
import { mockAlerts } from "@/lib/mockData";

const Alerts = () => {
  const unreadCount = mockAlerts.filter(a => !a.read).length;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Security Alerts</h1>
          <p className="text-sm text-muted-foreground">{unreadCount} unread alerts</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/10">
          <ShieldAlert className="h-5 w-5 text-destructive" />
        </div>
      </div>

      <div className="space-y-3">
        {mockAlerts.map((alert, i) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <AlertCard alert={alert} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Alerts;
