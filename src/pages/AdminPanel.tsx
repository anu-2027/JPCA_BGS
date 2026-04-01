import { motion } from "framer-motion";
import { Users, ShieldAlert, Activity, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, PieChart, Pie, Cell } from "recharts";
import { mockTransactions, mockAlerts } from "@/lib/mockData";

const userRiskData = [
  { name: 'Rajesh K.', risk: 18, transactions: 45 },
  { name: 'Meena S.', risk: 72, transactions: 12 },
  { name: 'Arun P.', risk: 5, transactions: 88 },
  { name: 'Lakshmi D.', risk: 45, transactions: 23 },
  { name: 'Suresh M.', risk: 90, transactions: 7 },
];

const fraudCategories = [
  { name: 'Location Anomaly', value: 35, color: 'hsl(0 72% 55%)' },
  { name: 'Time Anomaly', value: 25, color: 'hsl(38 92% 50%)' },
  { name: 'Amount Anomaly', value: 20, color: 'hsl(168 80% 48%)' },
  { name: 'Device Anomaly', value: 20, color: 'hsl(222 40% 40%)' },
];

const adminStats = [
  { label: 'Total Users', value: '1,247', icon: Users },
  { label: 'Active Alerts', value: String(mockAlerts.filter(a => !a.read).length), icon: ShieldAlert },
  { label: 'Flagged Txns', value: String(mockTransactions.filter(t => t.flagged).length), icon: Activity },
  { label: 'Avg Risk', value: '24%', icon: TrendingUp },
];

const AdminPanel = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-8">
      <div>
        <h1 className="text-2xl font-bold">Admin Fraud Dashboard</h1>
        <p className="text-sm text-muted-foreground">Monitor and manage security across the ecosystem</p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {adminStats.map(s => (
          <div key={s.label} className="glass-card rounded-xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">{s.label}</span>
              <s.icon className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-2 font-display text-xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* User Risk Scores */}
        <div className="glass-card rounded-xl p-6">
          <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            User Risk Scores
          </h2>
          <div className="space-y-3">
            {userRiskData.map(user => (
              <div key={user.name} className="flex items-center gap-3">
                <span className="w-24 text-sm truncate">{user.name}</span>
                <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${user.risk}%` }}
                    transition={{ duration: 1 }}
                    className={`h-full rounded-full ${
                      user.risk > 60 ? "bg-destructive" : user.risk > 30 ? "bg-warning" : "bg-success"
                    }`}
                  />
                </div>
                <span className={`w-10 text-right font-display text-xs font-bold ${
                  user.risk > 60 ? "text-destructive" : user.risk > 30 ? "text-warning" : "text-success"
                }`}>
                  {user.risk}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Fraud Categories */}
        <div className="glass-card rounded-xl p-6">
          <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Fraud Detection Categories
          </h2>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={180}>
              <PieChart>
                <Pie data={fraudCategories} innerRadius={45} outerRadius={70} dataKey="value" stroke="none">
                  {fraudCategories.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {fraudCategories.map(c => (
                <div key={c.name} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                  <span className="text-xs text-muted-foreground">{c.name}</span>
                  <span className="font-display text-xs font-bold">{c.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Flagged Transactions */}
      <div className="glass-card rounded-xl p-6">
        <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Flagged Transactions
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="pb-2 font-display text-xs uppercase tracking-wider text-muted-foreground">ID</th>
                <th className="pb-2 font-display text-xs uppercase tracking-wider text-muted-foreground">Description</th>
                <th className="pb-2 font-display text-xs uppercase tracking-wider text-muted-foreground">Amount</th>
                <th className="pb-2 font-display text-xs uppercase tracking-wider text-muted-foreground">Location</th>
                <th className="pb-2 font-display text-xs uppercase tracking-wider text-muted-foreground">Risk</th>
                <th className="pb-2 font-display text-xs uppercase tracking-wider text-muted-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {mockTransactions.filter(t => t.flagged).map(txn => (
                <tr key={txn.id} className="border-b border-border/50">
                  <td className="py-3 font-display text-xs">{txn.id}</td>
                  <td className="py-3">{txn.description}</td>
                  <td className="py-3 font-display font-semibold text-destructive">₹{txn.amount.toLocaleString()}</td>
                  <td className="py-3 text-muted-foreground">{txn.location}</td>
                  <td className="py-3">
                    <span className="rounded bg-destructive/20 px-2 py-0.5 font-display text-xs text-destructive">
                      {txn.riskLevel.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex gap-2">
                      <button className="rounded bg-destructive/10 px-2 py-1 text-xs text-destructive hover:bg-destructive/20">
                        Block
                      </button>
                      <button className="rounded bg-success/10 px-2 py-1 text-xs text-success hover:bg-success/20">
                        Approve
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminPanel;
