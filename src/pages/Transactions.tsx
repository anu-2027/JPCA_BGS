import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter } from "lucide-react";
import TransactionRow from "@/components/TransactionRow";
import { mockTransactions } from "@/lib/mockData";

const Transactions = () => {
  const [filter, setFilter] = useState<'all' | 'flagged' | 'credit' | 'debit'>('all');
  const [search, setSearch] = useState("");

  const filtered = mockTransactions.filter(t => {
    if (filter === 'flagged' && !t.flagged) return false;
    if (filter === 'credit' && t.type !== 'credit') return false;
    if (filter === 'debit' && t.type !== 'debit') return false;
    if (search && !t.description.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const filters: { key: typeof filter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'flagged', label: '🚩 Flagged' },
    { key: 'credit', label: 'Credits' },
    { key: 'debit', label: 'Debits' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-8">
      <h1 className="text-2xl font-bold">Transaction History</h1>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full rounded-lg border border-border bg-secondary/50 py-2.5 pl-10 pr-4 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="flex gap-2">
          {filters.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-lg px-3 py-2 text-xs font-medium transition-all ${
                filter === f.key
                  ? "bg-primary text-primary-foreground glow-primary"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-xl p-4">
        <div className="space-y-1">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">No transactions found</p>
          ) : (
            filtered.map(txn => <TransactionRow key={txn.id} txn={txn} />)
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Transactions;
