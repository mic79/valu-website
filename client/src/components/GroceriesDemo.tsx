import { useMemo, useState } from "react";
import {
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  History,
  Menu,
  MoreHorizontal,
  Plus,
  Search,
  ShoppingCart,
  Store,
  Utensils,
} from "lucide-react";
import ValuOrb from "@/components/ValuOrb";

type DemoView = "groceries" | "home" | "history" | "nutrition";
type StoreId = "Metro" | "Costco" | "Market";

type DemoItem = {
  id: number;
  title: string;
  quantity: string;
  price: number | null;
  store: StoreId;
  checked: boolean;
};

const initialItems: DemoItem[] = [
  { id: 1, title: "Milk", quantity: "2000 ml", price: 4.29, store: "Metro", checked: false },
  { id: 2, title: "Eggs", quantity: "12", price: 4.99, store: "Metro", checked: false },
  { id: 3, title: "Bread", quantity: "1", price: 3.49, store: "Metro", checked: false },
  { id: 4, title: "Chicken thighs", quantity: "800 g", price: 11.5, store: "Metro", checked: false },
  { id: 5, title: "Spinach", quantity: "300 g", price: null, store: "Metro", checked: false },
  { id: 6, title: "Olive oil", quantity: "1000 ml", price: 24.99, store: "Costco", checked: false },
  { id: 7, title: "Toilet paper", quantity: "30", price: null, store: "Costco", checked: false },
  { id: 8, title: "Tomatoes", quantity: "1000 g", price: null, store: "Market", checked: false },
  { id: 9, title: "Apples", quantity: "1500 g", price: 5.5, store: "Market", checked: false },
];

const money = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 2,
});

function formatMoney(value: number) {
  return money.format(value);
}

function DemoTabs({ view, onChange }: { view: DemoView; onChange: (view: DemoView) => void }) {
  const tabs: { id: DemoView; label: string; icon: typeof ShoppingCart }[] = [
    { id: "home", label: "Home", icon: Store },
    { id: "groceries", label: "Groceries", icon: ShoppingCart },
    { id: "history", label: "History", icon: History },
    { id: "nutrition", label: "Nutrition", icon: Utensils },
  ];

  return (
    <div className="demo-tabs" role="tablist" aria-label="Demo views">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          className={`demo-tab ${view === id ? "is-active" : ""}`}
          onClick={() => onChange(id)}
          role="tab"
          aria-selected={view === id}
        >
          <Icon size={14} strokeWidth={2.2} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}

function DemoHeader({ view }: { view: DemoView }) {
  const title = view === "home" ? "Home" : view === "groceries" ? "Groceries" : view === "history" ? "History" : "Nutrition";
  return (
    <div className="demo-topbar">
      <button type="button" className="demo-icon-button" aria-label="Open menu">
        <Menu size={18} />
      </button>
      <div className="demo-topbar-title">{title}</div>
      <ValuOrb size={26} />
    </div>
  );
}

function HomeView({ items, onOpenList }: { items: DemoItem[]; onOpenList: () => void }) {
  const remaining = items.filter((item) => !item.checked).length;
  return (
    <div className="demo-view demo-home-view">
      <button type="button" className="demo-list-glance" onClick={onOpenList}>
        <span className="demo-glance-icon"><ShoppingCart size={17} /></span>
        <span className="demo-glance-copy">
          <strong>{remaining} items to buy</strong>
          <small>Metro · Costco · Farmers' market</small>
        </span>
        <ChevronRight size={17} />
      </button>
      <div className="demo-spend-card">
        <div className="demo-card-heading">
          <div>
            <span className="demo-overline">This month</span>
            <strong>{formatMoney(268.42)}</strong>
          </div>
          <span className="demo-card-link">Spending <ChevronRight size={14} /></span>
        </div>
        <div className="demo-bars" aria-label="Monthly spending trend">
          {[36, 50, 42, 68, 54, 76, 64, 86, 72, 60, 82, 94].map((height, index) => (
            <span key={index} className={index === 11 ? "is-current" : ""} style={{ height: `${height}%` }} />
          ))}
        </div>
        <div className="demo-bars-labels"><span>Apr</span><span>Sep</span><span>Mar</span></div>
      </div>
      <div className="demo-stat-row">
        <div><strong>5</strong><span>Shopping days</span></div>
        <div><strong>24</strong><span>Items bought</span></div>
        <div><strong>$53</strong><span>Per day</span></div>
      </div>
    </div>
  );
}

function GroceriesView({ items, setItems }: { items: DemoItem[]; setItems: React.Dispatch<React.SetStateAction<DemoItem[]>> }) {
  const [store, setStore] = useState<StoreId>("Metro");
  const [newItem, setNewItem] = useState("");
  const visibleItems = items.filter((item) => item.store === store);
  const pending = visibleItems.filter((item) => !item.checked);
  const bought = visibleItems.filter((item) => item.checked);
  const total = pending.reduce((sum, item) => sum + (item.price || 0), 0);

  function toggleItem(id: number) {
    setItems((current) => current.map((item) => item.id === id ? { ...item, checked: !item.checked } : item));
  }

  function addItem() {
    const title = newItem.trim();
    if (!title) return;
    setItems((current) => [
      ...current,
      { id: Date.now(), title, quantity: "", price: null, store, checked: false },
    ]);
    setNewItem("");
  }

  return (
    <div className="demo-view demo-groceries-view">
      <div className="demo-store-tabs" role="tablist" aria-label="Stores">
        {(["Metro", "Costco", "Market"] as StoreId[]).map((name) => {
          const count = items.filter((item) => item.store === name && !item.checked).length;
          return (
            <button key={name} type="button" className={store === name ? "is-active" : ""} onClick={() => setStore(name)}>
              {name}<span>{count}</span>
            </button>
          );
        })}
        <button type="button" className="demo-store-add" aria-label="Add store"><Plus size={14} /></button>
      </div>
      <div className="demo-summary-row">
        <span><strong>{pending.length}</strong> {pending.length === 1 ? "item" : "items"} <i>·</i> <strong>{formatMoney(total)}</strong></span>
        <span className="demo-summary-actions"><MoreHorizontal size={17} /><CalendarDays size={16} /><Search size={16} /></span>
      </div>
      <div className="demo-items" aria-label={`${store} shopping list`}>
        {pending.map((item) => (
          <button type="button" className="demo-item" key={item.id} onClick={() => toggleItem(item.id)}>
            <span className="demo-check" aria-hidden="true" />
            <span className="demo-item-copy"><strong>{item.title}</strong><small>{item.quantity || "No quantity"}</small></span>
            {item.price ? <span className="demo-item-price">{formatMoney(item.price)}</span> : <span className="demo-item-price is-muted">—</span>}
          </button>
        ))}
        {bought.length > 0 && (
          <div className="demo-bought-group">
            <div className="demo-bought-heading"><Check size={14} /> Bought today <ChevronDown size={14} /></div>
            {bought.map((item) => (
              <button type="button" className="demo-item is-bought" key={item.id} onClick={() => toggleItem(item.id)} aria-pressed="true" aria-label={`${item.title} bought; click to move back to the list`}>
                <span className="demo-check is-checked" aria-hidden="true"><Check size={12} /></span>
                <span className="demo-item-copy"><strong>{item.title}</strong><small>{item.quantity || "No quantity"}</small></span>
                {item.price ? <span className="demo-item-price">{formatMoney(item.price)}</span> : null}
              </button>
            ))}
          </div>
        )}
      </div>
      <form className="demo-add-row" onSubmit={(event) => { event.preventDefault(); addItem(); }}>
        <input value={newItem} onChange={(event) => setNewItem(event.target.value)} placeholder={`Add to ${store}...`} aria-label={`Add item to ${store}`} />
        <button type="submit" aria-label="Add item"><Plus size={17} /></button>
      </form>
    </div>
  );
}

function HistoryView() {
  const products = [
    { name: "Milk", detail: "5× · Metro", value: "$21.45" },
    { name: "Eggs", detail: "4× · Metro, Costco", value: "$19.96" },
    { name: "Coffee beans", detail: "3× · Metro", value: "$49.50" },
    { name: "Chicken thighs", detail: "3× · Metro, Costco", value: "$32.80" },
  ];
  return (
    <div className="demo-view demo-history-view">
      <div className="demo-history-toolbar"><span>Last 12 months</span><Search size={16} /><MoreHorizontal size={17} /></div>
      <div className="demo-history-total"><span className="demo-overline">Total spent</span><strong>$1,846.32</strong></div>
      <div className="demo-history-list">
        {products.map((product) => <div className="demo-history-item" key={product.name}><span className="demo-history-dot" /><span><strong>{product.name}</strong><small>{product.detail}</small></span><b>{product.value}</b></div>)}
      </div>
      <p className="demo-footnote">Compare products by store, average price, and how often you buy them.</p>
    </div>
  );
}

function NutritionView() {
  return (
    <div className="demo-view demo-nutrition-view">
      <div className="demo-nutrition-hero"><span className="demo-overline">March · bought per day</span><strong>1,842 <small>kcal</small></strong><span>Based on 92% of purchases</span></div>
      <div className="demo-macro-bar"><span className="macro-protein" style={{ width: "28%" }} /><span className="macro-carbs" style={{ width: "44%" }} /><span className="macro-fat" style={{ width: "28%" }} /></div>
      <div className="demo-macro-legend"><span><i className="macro-protein" />Protein <b>28%</b></span><span><i className="macro-carbs" />Carbs <b>44%</b></span><span><i className="macro-fat" />Fat <b>28%</b></span></div>
      <div className="demo-nutrition-card"><div><strong>Most calories bought</strong><small>Chicken thighs · 18%</small></div><ChevronRight size={16} /></div>
      <p className="demo-footnote">Optional estimates of what you bought, not what you ate.</p>
    </div>
  );
}

export default function GroceriesDemo({ initialView = "groceries", compact = false }: { initialView?: DemoView; compact?: boolean }) {
  const [view, setView] = useState<DemoView>(initialView);
  const [items, setItems] = useState<DemoItem[]>(initialItems);
  const remaining = useMemo(() => items.filter((item) => !item.checked).length, [items]);

  return (
    <div className={`groceries-demo ${compact ? "is-compact" : ""}`}>
      <div className="demo-window-chrome"><span /><span /><span /><em>Valu Groceries · Demo</em></div>
      <div className="demo-shell">
        <DemoHeader view={view} />
        <div className="demo-group-row"><span>Demo</span><ChevronDown size={14} /><span className="demo-group-meta">{remaining} items to buy</span></div>
        <DemoTabs view={view} onChange={setView} />
        {view === "home" && <HomeView items={items} onOpenList={() => setView("groceries")} />}
        {view === "groceries" && <GroceriesView items={items} setItems={setItems} />}
        {view === "history" && <HistoryView />}
        {view === "nutrition" && <NutritionView />}
      </div>
    </div>
  );
}

export type { DemoView };
