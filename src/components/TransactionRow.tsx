import { ArrowDownLeft, ArrowUpRight, AlertTriangle, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Transaction } from "@/lib/mockData";

const TransactionRow = ({ txn }: { txn: Transaction }) => {
  return (
    <div className={cn(
      "flex items-center gap-4 rounded-lg px-4 py-3 transition-all hover:bg-secondary/40",
      txn.flagged && "border border-destructive/30 glow-danger bg-destructive/5"
    )}>
      <div className={cn(
        "flex h-10 w-10 items-center justify-center rounded-lg",
        txn.type === 'credit' ? "bg-success/10 text-success" : "bg-secondary text-muted-foreground"
      )}>
        {txn.type === 'credit' ? <ArrowDownLeft className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium truncate">{txn.description}</p>
          {txn.flagged && <AlertTriangle className="h-3.5 w-3.5 text-destructive flex-shrink-0" />}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <MapPin className="h-3 w-3 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">{txn.location}</span>
          <span className="text-xs text-muted-foreground">·</span>
          <span className="text-xs text-muted-foreground">
            {new Date(txn.timestamp).toLocaleString()}
          </span>
        </div>
      </div>

      <div className="text-right">
        <p className={cn(
          "font-display text-sm font-semibold",
          txn.type === 'credit' ? "text-success" : "text-foreground"
        )}>
          {txn.type === 'credit' ? '+' : '-'}₹{txn.amount.toLocaleString()}
        </p>
        <span className={cn(
          "font-display text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded",
          txn.riskLevel === 'high' ? "bg-destructive/20 text-destructive" :
          txn.riskLevel === 'medium' ? "bg-warning/10 text-warning" :
          "bg-muted text-muted-foreground"
        )}>
          {txn.riskLevel}
        </span>
      </div>
    </div>
  );
};

export default TransactionRow;
