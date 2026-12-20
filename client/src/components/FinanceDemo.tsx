import { useState } from "react";
import { ArrowUpRight, BarChart3, ChevronRight, CircleDollarSign, CreditCard, Landmark, Plus, Receipt, TrendingUp, Wallet, type LucideIcon } from "lucide-react";

type View = "overview" | "transactions" | "accounts";

const transactions = [
  ["Rent", "Housing · 06 Dec", "− $1,240.00", "expense"],
  ["Salary", "Income · 01 Dec", "+ $3,420.00", "income"],
  ["Groceries", "Food · 30 Nov", "− $86.42", "expense"],
  ["Train pass", "Transport · 28 Nov", "− $72.00", "expense"],
] as const;

export default function FinanceDemo() {
  const [view, setView] = useState<View>("overview");
  const [period, setPeriod] = useState("This month");

  return (
    <div className="finance-demo" aria-label="Interactive Valu Finance preview">
      <div className="finance-demo-chrome"><span /><span /><span /><em>Quick look · sample data</em></div>
      <div className="finance-demo-shell">
        <div className="finance-demo-topbar"><div><span className="finance-demo-kicker">Demo group</span><strong>Household</strong></div><span className="finance-demo-orb"><CircleDollarSign size={17} /></span></div>
        <div className="finance-demo-tabs" role="tablist" aria-label="Finance demo views">
          <button className={view === "overview" ? "is-active" : ""} onClick={() => setView("overview")}><BarChart3 size={14} /> Overview</button>
          <button className={view === "transactions" ? "is-active" : ""} onClick={() => setView("transactions")}><Receipt size={14} /> Activity</button>
          <button className={view === "accounts" ? "is-active" : ""} onClick={() => setView("accounts")}><Wallet size={14} /> Accounts</button>
        </div>
        {view === "overview" && <Overview period={period} setPeriod={setPeriod} onActivity={() => setView("transactions")} />}
        {view === "transactions" && <Transactions />}
        {view === "accounts" && <Accounts />}
      </div>
    </div>
  );
}

function Overview({ period, setPeriod, onActivity }: { period: string; setPeriod: (period: string) => void; onActivity: () => void }) {
  return <div className="finance-demo-view finance-overview">
    <div className="finance-balance-card"><div><span className="finance-overline">Available balance</span><strong>$8,246.18</strong><small><TrendingUp size={13} /> + 4.8% since last month</small></div><span className="finance-balance-mark"><Wallet size={18} /></span></div>
    <div className="finance-demo-card finance-chart-card"><div className="finance-card-heading"><span><strong>Balance history</strong><small>Track the shape, not just today</small></span><select value={period} onChange={(event) => setPeriod(event.target.value)} aria-label="Balance period"><option>This month</option><option>6 months</option><option>12 months</option></select></div><div className="finance-chart"><div className="finance-chart-grid"><i /><i /><i /></div><svg viewBox="0 0 420 120" preserveAspectRatio="none" aria-label="Balance history chart"><defs><linearGradient id="financeArea" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#729c9c" stopOpacity=".28" /><stop offset="1" stopColor="#729c9c" stopOpacity="0" /></linearGradient></defs><path d="M0 96 C40 88 45 74 78 81 S116 58 145 68 S181 43 214 55 S255 35 286 45 S324 31 350 38 S390 18 420 26 V120 H0 Z" fill="url(#financeArea)" /><path d="M0 96 C40 88 45 74 78 81 S116 58 145 68 S181 43 214 55 S255 35 286 45 S324 31 350 38 S390 18 420 26" fill="none" stroke="#5a8484" strokeWidth="3" vectorEffect="non-scaling-stroke" /></svg></div><div className="finance-chart-labels"><span>1 Dec</span><span>15 Dec</span><span>31 Dec</span></div></div>
    <div className="finance-stat-grid"><div><strong>$2,180</strong><span>Spent this month</span></div><div><strong>$3,420</strong><span>Income this month</span></div><div><strong>12</strong><span>Transactions</span></div></div>
    <button className="finance-demo-link" onClick={onActivity}>See recent activity <ChevronRight size={14} /></button>
  </div>;
}

function Transactions() {
  return <div className="finance-demo-view finance-transactions"><div className="finance-list-heading"><span><strong>Recent activity</strong><small>December 2026</small></span><button aria-label="Add transaction"><Plus size={16} /></button></div><div className="finance-transaction-list">{transactions.map(([name, meta, value, kind]) => <div className="finance-transaction" key={name}><span className={`finance-transaction-icon ${kind}`}><Receipt size={14} /></span><span><strong>{name}</strong><small>{meta}</small></span><b className={kind}>{value}</b></div>)}</div><div className="finance-add-row"><span><Plus size={14} /> Add a transaction</span><small>Expense or income</small></div></div>;
}

function Accounts() {
  const accountData: [string, string, string, LucideIcon][] = [["Everyday account", "Current account", "$5,842.20", Wallet], ["Savings", "Savings account", "$2,403.98", Landmark], ["Credit card", "Liability", "− $312.40", CreditCard]];
  return <div className="finance-demo-view finance-accounts"><div className="finance-list-heading"><span><strong>Accounts</strong><small>Where your money lives</small></span><button aria-label="Add account"><Plus size={16} /></button></div>{accountData.map(([name, meta, value, Icon]) => <div className="finance-account" key={name}><span className="finance-account-icon"><Icon size={15} /></span><span><strong>{name}</strong><small>{meta}</small></span><b>{value}</b></div>)}<div className="finance-account-note"><ArrowUpRight size={14} /> Accounts stay in your group spreadsheet.</div></div>;
}
