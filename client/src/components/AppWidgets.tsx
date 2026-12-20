/**
 * AppWidgets — Hand-crafted app UI mockup components
 * Design: "Sphere & Structure" — mirrors real Valu PWA components
 * These widgets look like actual app screens to demonstrate the product
 */

import { useEffect, useRef, useState } from "react";

// ── Balance History Widget ──────────────────────────────────────────────────
export function BalanceWidget() {
  const [animating, setAnimating] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setAnimating(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const bars = [42, 55, 48, 62, 58, 71, 65, 78, 72, 85, 80, 91];
  const maxBar = Math.max(...bars);

  return (
    <div className="app-widget" style={{ width: "100%", maxWidth: "320px" }}>
      <div className="app-widget-topbar">
        <button style={{ color: "#729c9c", background: "none", border: "none", padding: 0, display: "flex", alignItems: "center" }}>
          <span className="material-icons" style={{ fontSize: "22px" }}>arrow_back</span>
        </button>
        <div className="app-widget-title">Balance</div>
        <div style={{ width: 22 }} />
      </div>
      <div className="app-widget-body">
        <div className="app-balance-card">
          <div className="app-balance-label">Net Worth</div>
          <div className="app-balance-amount">$24,850</div>
          <div className="app-balance-diff">↑ +$1,240 this month</div>
        </div>
        {/* Mini bar chart */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: "4px",
            height: "60px",
            padding: "0 4px",
            marginBottom: "12px",
          }}
        >
          {bars.map((h, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: animating ? `${(h / maxBar) * 100}%` : "4px",
                background: i === bars.length - 1 ? "#729c9c" : "rgba(114,156,156,0.25)",
                borderRadius: "3px 3px 0 0",
                transition: `height 0.6s ease ${i * 0.04}s`,
              }}
            />
          ))}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "11px",
            color: "rgba(79,79,79,0.45)",
            padding: "0 4px",
          }}
        >
          <span>Jan</span>
          <span>Jun</span>
          <span>Dec</span>
        </div>
      </div>
    </div>
  );
}

// ── Expenses Widget ──────────────────────────────────────────────────────────
export function ExpensesWidget() {
  const expenses = [
    { icon: "🛒", name: "Groceries", date: "Today", amount: -68.5, category: "Food" },
    { icon: "🏠", name: "Rent", date: "Mar 1", amount: -1200, category: "Housing" },
    { icon: "💡", name: "Electricity", date: "Feb 28", amount: -45.2, category: "Utilities" },
    { icon: "🎬", name: "Netflix", date: "Feb 27", amount: -15.99, category: "Entertainment" },
  ];

  return (
    <div className="app-widget" style={{ width: "100%", maxWidth: "320px" }}>
      <div className="app-widget-topbar">
        <button style={{ color: "#729c9c", background: "none", border: "none", padding: 0, display: "flex", alignItems: "center" }}>
          <span className="material-icons" style={{ fontSize: "22px" }}>arrow_back</span>
        </button>
        <div className="app-widget-title">Expenses</div>
        <button style={{ color: "#729c9c", background: "none", border: "none", padding: 0, display: "flex", alignItems: "center" }}>
          <span className="material-icons" style={{ fontSize: "22px" }}>add</span>
        </button>
      </div>
      <div className="app-widget-body" style={{ paddingTop: "8px" }}>
        <div
          style={{
            textAlign: "center",
            padding: "8px 0 12px",
            borderBottom: "1px solid #e8e5e1",
            marginBottom: "4px",
          }}
        >
          <div className="app-balance-label">This month</div>
          <div style={{ fontSize: "1.75rem", fontWeight: 900, color: "#ad4b20" }}>−$1,329.69</div>
        </div>
        {expenses.map((e, i) => (
          <div key={i} className="app-list-item">
            <div className="app-list-icon expense" style={{ fontSize: "18px" }}>{e.icon}</div>
            <div className="app-list-label">
              <div className="app-list-name">{e.name}</div>
              <div className="app-list-date">{e.date} · {e.category}</div>
            </div>
            <div className="app-list-amount expense">
              {e.amount.toLocaleString("en-US", { style: "currency", currency: "USD" })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Home Dashboard Widget ────────────────────────────────────────────────────
export function HomeWidget() {
  const [animating, setAnimating] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setAnimating(true), 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app-widget" style={{ width: "100%", maxWidth: "320px" }}>
      <div className="app-widget-topbar">
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <button style={{ color: "#4f4f4f", background: "none", border: "none", padding: 0, display: "flex", alignItems: "center" }}>
            <span className="material-icons" style={{ fontSize: "22px" }}>menu</span>
          </button>
        </div>
        <div className="app-widget-title">Home</div>
        {/* Orb */}
        <div style={{ position: "relative", width: 28, height: 28 }}>
          <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", background: "#729c9c", opacity: 0.45, top: "30%", left: "20%", mixBlendMode: "multiply" }} />
          <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", background: "#ad4b20", opacity: 0.25, top: "30%", right: "20%", mixBlendMode: "multiply" }} />
          <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", background: "#4f4f4f", opacity: 0.2, bottom: "10%", left: "50%", transform: "translateX(-50%)", mixBlendMode: "multiply" }} />
        </div>
      </div>
      <div className="app-widget-body" style={{ paddingTop: "8px" }}>
        {/* Summary cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "12px" }}>
          {[
            { label: "Income", amount: "+$5,200", color: "#729c9c", bg: "rgba(114,156,156,0.08)" },
            { label: "Expenses", amount: "−$3,180", color: "#ad4b20", bg: "rgba(173,75,32,0.07)" },
          ].map((card) => (
            <div
              key={card.label}
              style={{
                background: card.bg,
                borderRadius: "10px",
                padding: "10px 12px",
                border: `1px solid ${card.color}22`,
              }}
            >
              <div style={{ fontSize: "11px", fontWeight: 700, color: "rgba(79,79,79,0.55)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "4px" }}>
                {card.label}
              </div>
              <div style={{ fontSize: "1.0625rem", fontWeight: 900, color: card.color, fontVariantNumeric: "tabular-nums" }}>
                {card.amount}
              </div>
            </div>
          ))}
        </div>
        {/* Accounts list */}
        {[
          { name: "Checking", balance: 4250, icon: "account_balance" },
          { name: "Savings", balance: 18600, icon: "savings" },
          { name: "Investment", balance: 2000, icon: "trending_up" },
        ].map((acc, i) => (
          <div key={i} className="app-list-item">
            <div className="app-list-icon income">
              <span className="material-icons" style={{ fontSize: "16px" }}>{acc.icon}</span>
            </div>
            <div className="app-list-label">
              <div className="app-list-name">{acc.name}</div>
            </div>
            <div className="app-list-amount income">
              ${acc.balance.toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Groups Widget ────────────────────────────────────────────────────────────
export function GroupsWidget() {
  const groups = [
    { name: "Personal", accounts: 3, updated: "Today" },
    { name: "Family Budget", accounts: 5, updated: "Yesterday" },
    { name: "Side Project", accounts: 2, updated: "Mar 20" },
  ];

  return (
    <div className="app-widget" style={{ width: "100%", maxWidth: "320px" }}>
      <div className="app-widget-topbar">
        <div style={{ width: 22 }} />
        <div className="app-widget-title">Groups</div>
        <button style={{ color: "#729c9c", background: "none", border: "none", padding: 0, display: "flex", alignItems: "center" }}>
          <span className="material-icons" style={{ fontSize: "22px" }}>add</span>
        </button>
      </div>
      <div className="app-widget-body" style={{ paddingTop: "12px" }}>
        {groups.map((g, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "12px 14px",
              background: i === 0 ? "rgba(114,156,156,0.08)" : "#ffffff",
              borderRadius: "12px",
              marginBottom: "8px",
              border: i === 0 ? "1px solid rgba(114,156,156,0.2)" : "1px solid #e8e5e1",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "10px",
                background: i === 0 ? "rgba(114,156,156,0.15)" : "rgba(79,79,79,0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span className="material-icons" style={{ fontSize: "20px", color: i === 0 ? "#729c9c" : "rgba(79,79,79,0.5)" }}>
                folder
              </span>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: "14px", fontWeight: 700, color: "#4f4f4f", marginBottom: "2px" }}>
                {g.name}
              </div>
              <div style={{ fontSize: "12px", color: "rgba(79,79,79,0.5)" }}>
                {g.accounts} accounts · {g.updated}
              </div>
            </div>
            <span className="material-icons" style={{ fontSize: "18px", color: "rgba(79,79,79,0.3)" }}>
              chevron_right
            </span>
          </div>
        ))}
        <div
          style={{
            textAlign: "center",
            padding: "8px 0 4px",
            fontSize: "12px",
            color: "rgba(79,79,79,0.4)",
          }}
        >
          Each group is a Google Spreadsheet you own
        </div>
      </div>
    </div>
  );
}
