import { motion } from "framer-motion";
import { Wallet, TrendingUp, AlertTriangle, ShieldCheck, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from "recharts";
import RiskGauge from "@/components/RiskGauge";
import AlertCard from "@/components/AlertCard";
import TransactionRow from "@/components/TransactionRow";
import { mockUser, mockTransactions, mockAlerts, weeklyActivity, riskFactors } from "@/lib/mockData";

const statCards = [
  { label: "Balance", value: `₹${mockUser.balance.toLocaleString()}`, icon: Wallet, accent: "text-primary" },
  { label: "This Month", value: "₹32,450", icon: TrendingUp, accent: "text-success" },
  { label: "Flagged", value: "2", icon: AlertTriangle, accent: "text-destructive" },
  { label: "Trust Score", value: "82%", icon: ShieldCheck, accent: "text-primary" },
];

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

const Dashboard = () => {
  return (
    <motion.div variants={container} initial="hidden" animate="visible" className="space-y-6 pb-8">
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold">Welcome, {mockUser.name}</h1>
        <p className="text-sm text-muted-foreground">Account {mockUser.accountId} · {mockUser.location}</p>
      </motion.div>

      {/* Stat Cards */}
      <motion.div variants={item} className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {statCards.map(s => (
          <div key={s.label} className="glass-card rounded-xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">{s.label}</span>
              <s.icon className={`h-4 w-4 ${s.accent}`} />
            </div>
            <p className="mt-2 font-display text-xl font-bold">{s.value}</p>
          </div>
        ))}
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Risk Gauge + Factors */}
        <motion.div variants={item} className="glass-card rounded-xl p-6">
          <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Risk Assessment
          </h2>
          <RiskGauge score={mockUser.riskScore} />
          <div className="mt-4 space-y-2">
            {riskFactors.map(f => (
              <div key={f.label} className="flex items-center gap-2">
                <span className="w-28 text-xs text-muted-foreground truncate">{f.label}</span>
                <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${f.score}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className={`h-full rounded-full ${
                      f.score > 50 ? "bg-destructive" : f.score > 25 ? "bg-warning" : "bg-success"
                    }`}
                  />
                </div>
                <span className="w-8 text-right font-display text-xs">{f.score}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Weekly Activity */}
        <motion.div variants={item} className="glass-card rounded-xl p-6">
          <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Weekly Activity
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyActivity}>
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'hsl(215 16% 52%)' }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(222 40% 9%)',
                  border: '1px solid hsl(222 25% 18%)',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="transactions" radius={[4, 4, 0, 0]}>
                {weeklyActivity.map((entry, index) => (
                  <Cell key={index} fill={entry.risk > 40 ? 'hsl(0 72% 55%)' : 'hsl(168 80% 48%)'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Recent Alerts */}
        <motion.div variants={item} className="glass-card rounded-xl p-6">
          <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Recent Alerts
          </h2>
          <div className="space-y-3">
            {mockAlerts.slice(0, 3).map(alert => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Transactions */}
      <motion.div variants={item} className="glass-card rounded-xl p-6">
        <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Recent Transactions
        </h2>
        <div className="space-y-1">
          {mockTransactions.slice(0, 5).map(txn => (
            <TransactionRow key={txn.id} txn={txn} />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
