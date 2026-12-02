import { useState } from "react";
import { Calculator, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { calculateProfit } from "@/lib/profitCalculator";

export default function ProfitCalculator() {
  const [revenue, setRevenue] = useState("");
  const [expenses, setExpenses] = useState("");
  const [currency, setCurrency] = useState("ZAR");
  const result = calculateProfit(Number(revenue), Number(expenses));
  const fmt = (value: number) => `${currency} ${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <section aria-labelledby="profit-calculator-heading" className="border-y border-border/40 py-6 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h2 id="profit-calculator-heading" className="font-serif text-2xl flex items-center gap-2">
          <Calculator className="h-5 w-5 text-gold shrink-0" /> Profit calculator
        </h2>
        <Button type="button" variant="ghost" size="icon" aria-label="Reset profit calculator" title="Reset profit calculator" onClick={() => { setRevenue(""); setExpenses(""); }}>
          <RotateCcw />
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.6fr)]">
        <label className="min-w-0 space-y-2 text-sm">
          <span className="text-muted-foreground">Revenue</span>
          <input type="number" min="0" step="0.01" inputMode="decimal" placeholder="0.00" value={revenue} onChange={e => setRevenue(e.target.value)} className="input-luxury w-full min-w-0" />
        </label>
        <label className="min-w-0 space-y-2 text-sm">
          <span className="text-muted-foreground">Total expenses</span>
          <input type="number" min="0" step="0.01" inputMode="decimal" placeholder="0.00" value={expenses} onChange={e => setExpenses(e.target.value)} className="input-luxury w-full min-w-0" />
        </label>
        <label className="min-w-0 space-y-2 text-sm">
          <span className="text-muted-foreground">Currency</span>
          <select value={currency} onChange={e => setCurrency(e.target.value)} className="input-luxury w-full min-w-0">
            <option>ZAR</option><option>USD</option><option>EUR</option><option>GBP</option>
          </select>
        </label>
      </div>
      {result ? (
        <div aria-live="polite" className="grid gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">{result.profit < 0 ? "Net loss" : "Net profit"}</p>
            <p className={`font-serif text-2xl mt-1 break-words ${result.profit < 0 ? "text-destructive" : "text-gold"}`}>{fmt(result.profit)}</p>
          </div>
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">Profit margin</p>
            <p className="font-serif text-2xl mt-1">{result.margin === null ? "—" : `${result.margin.toFixed(2)}%`}</p>
          </div>
        </div>
      ) : <p role="alert" className="text-sm text-destructive">Enter valid amounts of zero or more.</p>}
    </section>
  );
}