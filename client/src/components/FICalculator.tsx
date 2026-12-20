/**
 * FICalculator — Financial Independence Simulator
 * Design: "Sphere & Structure" — dark surface section, mirrors the FI calculator CodePen
 * Logic: Compound interest formula with monthly contributions
 * Colors: Dark bg #211f1d, teal accent #8fb8b8 (dark mode teal), terracotta #d97a52
 */

import { useState, useEffect, useRef, useCallback } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

interface CalcState {
  savings: number;
  income: number;
  expenses: number;
  rate: number;
  years: number;
  withdrawal: number;
}

function formatCurrency(val: number): string {
  if (val >= 1_000_000) return `$${(val / 1_000_000).toFixed(2)}M`;
  if (val >= 1_000) return `$${(val / 1_000).toFixed(0)}k`;
  return `$${val.toFixed(0)}`;
}

function formatK(val: number): string {
  return `$${val}k`;
}

function computeChartData(state: CalcState) {
  const { savings, income, expenses, rate, years } = state;
  const savingsAmt = savings * 1000;
  const monthlyContrib = (income - expenses) * 1000;
  const monthlyRate = rate / 100 / 12;
  const data = [];

  for (let y = 0; y <= years; y++) {
    const months = y * 12;
    let fv: number;
    if (monthlyRate === 0) {
      fv = savingsAmt + monthlyContrib * months;
    } else {
      fv =
        savingsAmt * Math.pow(1 + monthlyRate, months) +
        monthlyContrib * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
    }
    data.push({ year: y, value: Math.max(0, Math.round(fv)) });
  }
  return data;
}

function computeFITarget(state: CalcState): number {
  const { expenses, withdrawal } = state;
  if (!withdrawal) return 0;
  return Math.round((expenses * 12) / (withdrawal / 100)) * 1000;
}

function computeFIIndex(state: CalcState): number {
  const data = computeChartData(state);
  const target = computeFITarget(state);
  if (!target) return 0;
  const finalValue = data[data.length - 1]?.value ?? 0;
  return Math.min(999, Math.round((finalValue / target) * 100 * 10) / 10);
}

// Custom tooltip for the chart
function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: "#2a2826",
          border: "1px solid #3d3a37",
          borderRadius: "10px",
          padding: "8px 14px",
          fontSize: "13px",
          color: "#e5e0db",
        }}
      >
        <div style={{ color: "rgba(229,224,219,0.6)", marginBottom: 2 }}>Year {label}</div>
        <div style={{ color: "#8fb8b8", fontWeight: 700, fontSize: "15px" }}>
          {formatCurrency(payload[0].value)}
        </div>
      </div>
    );
  }
  return null;
}

interface SliderRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  format?: (v: number) => string;
  onChange: (v: number) => void;
  dark?: boolean;
}

function SliderRow({ label, value, min, max, step, unit = "", format, onChange, dark }: SliderRowProps) {
  const displayVal = format ? format(value) : `${value}${unit}`;
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div style={{ marginBottom: "1.25rem" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "0.5rem",
        }}
      >
        <span
          style={{
            fontSize: "13px",
            color: dark ? "rgba(229,224,219,0.6)" : "rgba(79,79,79,0.65)",
            fontWeight: 600,
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontSize: "14px",
            fontWeight: 700,
            color: dark ? "#8fb8b8" : "#729c9c",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {displayVal}
        </span>
      </div>
      <div style={{ position: "relative" }}>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            width: `${pct}%`,
            height: "6px",
            background: dark ? "#8fb8b8" : "#729c9c",
            borderRadius: "3px",
            transform: "translateY(-50%)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />
        <input
          type="range"
          className="valu-range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{ position: "relative", zIndex: 2 }}
        />
      </div>
    </div>
  );
}

interface NumberInputCardProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  color: string;
  bgColor: string;
  description: string;
}

function NumberInputCard({ label, value, onChange, color, bgColor, description }: NumberInputCardProps) {
  const [editing, setEditing] = useState(false);
  const [inputVal, setInputVal] = useState(String(value));
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!editing) setInputVal(String(value));
  }, [value, editing]);

  return (
    <div
      style={{
        background: "#2a2826",
        border: `1px solid #3d3a37`,
        borderRadius: "14px",
        padding: "1rem",
        textAlign: "center",
        cursor: "pointer",
        transition: "border-color 0.2s",
        borderTop: `3px solid ${color}`,
      }}
      onClick={() => {
        setEditing(true);
        setTimeout(() => inputRef.current?.focus(), 50);
      }}
    >
      <div
        style={{
          fontSize: "13px",
          fontWeight: 700,
          color: "rgba(229,224,219,0.55)",
          letterSpacing: "0.02em",
          marginBottom: "0.5rem",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: "2px" }}>
        {editing ? (
          <input
            ref={inputRef}
            type="number"
            inputMode="decimal"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onBlur={() => {
              const parsed = parseFloat(inputVal);
              if (!isNaN(parsed) && parsed >= 0) onChange(parsed);
              setEditing(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") (e.target as HTMLInputElement).blur();
            }}
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              fontSize: "2rem",
              fontWeight: 900,
              color: color,
              width: "80px",
              textAlign: "center",
              fontFamily: "'Lato', sans-serif",
            }}
          />
        ) : (
          <span
            style={{
              fontSize: "2rem",
              fontWeight: 900,
              color: color,
              fontVariantNumeric: "tabular-nums",
              lineHeight: 1.1,
            }}
          >
            {value}
          </span>
        )}
        <span style={{ fontSize: "1.1rem", fontWeight: 700, color: "rgba(229,224,219,0.5)" }}>k</span>
      </div>
      <div
        style={{
          fontSize: "11px",
          color: "rgba(229,224,219,0.4)",
          marginTop: "0.35rem",
          lineHeight: 1.3,
        }}
      >
        {description}
      </div>
    </div>
  );
}

export default function FICalculator() {
  const [state, setState] = useState<CalcState>({
    savings: 25,
    income: 5,
    expenses: 3,
    rate: 7,
    years: 25,
    withdrawal: 4,
  });

  const chartData = computeChartData(state);
  const fiTarget = computeFITarget(state);
  const fiIndex = computeFIIndex(state);
  const finalValue = chartData[chartData.length - 1]?.value ?? 0;
  const monthlySavings = (state.income - state.expenses) * 1000;

  // Find the year when FI is reached
  const fiYear = chartData.findIndex((d) => d.value >= fiTarget);

  const update = (key: keyof CalcState) => (val: number) =>
    setState((prev) => ({ ...prev, [key]: val }));

  // FI index color
  const indexColor =
    fiIndex >= 100 ? "#8fb8b8" : fiIndex >= 50 ? "#c5a32d" : "#d97a52";

  return (
    <section className="section-dark" id="fi-calculator" style={{ padding: "5rem 0" }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div
            style={{
              display: "inline-block",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#8fb8b8",
              background: "rgba(143,184,184,0.12)",
              padding: "4px 14px",
              borderRadius: "50px",
              marginBottom: "1rem",
            }}
          >
            Financial Independence
          </div>
          <h2
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              fontWeight: 900,
              color: "#e5e0db",
              lineHeight: 1.15,
              margin: "0 0 1rem",
              letterSpacing: "0.005em",
            }}
          >
            Where are you on your path?
          </h2>
          <p
            style={{
              fontSize: "1.0625rem",
              color: "rgba(229,224,219,0.65)",
              maxWidth: "520px",
              margin: "0 auto",
              lineHeight: 1.6,
            }}
          >
            Visualize your journey to financial independence. Adjust your numbers
            and watch your future unfold.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "2rem",
            maxWidth: "900px",
            margin: "0 auto",
          }}
          className="fi-grid"
        >
          {/* Left: Inputs */}
          <div>
            {/* Income / Expenses cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: "0.75rem",
                marginBottom: "1.75rem",
              }}
            >
              <NumberInputCard
                label="Net Worth"
                value={state.savings}
                onChange={update("savings")}
                color="#8fb8b8"
                bgColor="rgba(143,184,184,0.12)"
                description="Current savings (k)"
              />
              <NumberInputCard
                label="Income"
                value={state.income}
                onChange={update("income")}
                color="#8fb8b8"
                bgColor="rgba(143,184,184,0.12)"
                description="Monthly avg (k)"
              />
              <NumberInputCard
                label="Expenses"
                value={state.expenses}
                onChange={update("expenses")}
                color="#d97a52"
                bgColor="rgba(217,122,82,0.1)"
                description="Monthly avg (k)"
              />
            </div>

            {/* Sliders */}
            <div
              style={{
                background: "#2a2826",
                border: "1px solid #3d3a37",
                borderRadius: "14px",
                padding: "1.25rem 1.5rem",
              }}
            >
              <SliderRow
                label="Annual return on investment"
                value={state.rate}
                min={0}
                max={20}
                step={0.5}
                unit="%"
                onChange={update("rate")}
                dark
              />
              <SliderRow
                label="Withdrawal rate (4% rule)"
                value={state.withdrawal}
                min={1}
                max={10}
                step={0.5}
                unit="%"
                onChange={update("withdrawal")}
                dark
              />
              <SliderRow
                label="Time horizon"
                value={state.years}
                min={5}
                max={40}
                step={1}
                unit=" years"
                onChange={update("years")}
                dark
              />
            </div>
          </div>

          {/* Right: Results + Chart */}
          <div>
            {/* FI Index */}
            <div
              style={{
                background: "#2a2826",
                border: "1px solid #3d3a37",
                borderRadius: "14px",
                padding: "1.25rem 1.5rem",
                marginBottom: "1rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "1rem",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "rgba(229,224,219,0.5)",
                      marginBottom: "4px",
                    }}
                  >
                    FI Index
                  </div>
                  <div
                    style={{
                      fontSize: "3rem",
                      fontWeight: 900,
                      color: indexColor,
                      lineHeight: 1,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {fiIndex}
                    <span style={{ fontSize: "1.5rem", fontWeight: 700 }}>%</span>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "rgba(229,224,219,0.5)",
                      marginBottom: "4px",
                    }}
                  >
                    Target Net Worth
                  </div>
                  <div
                    style={{
                      fontSize: "1.5rem",
                      fontWeight: 900,
                      color: "#e5e0db",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {formatCurrency(fiTarget)}
                  </div>
                  {fiYear > 0 && fiYear <= state.years && (
                    <div style={{ fontSize: "12px", color: "#8fb8b8", marginTop: "2px" }}>
                      Reached in year {fiYear}
                    </div>
                  )}
                </div>
              </div>

              {/* FI Progress bar */}
              <div
                style={{
                  background: "#3d3a37",
                  borderRadius: "6px",
                  height: "8px",
                  overflow: "hidden",
                  marginBottom: "0.5rem",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${Math.min(100, fiIndex)}%`,
                    background: `linear-gradient(90deg, #8fb8b8, ${indexColor})`,
                    borderRadius: "6px",
                    transition: "width 0.6s ease",
                  }}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "11px",
                  color: "rgba(229,224,219,0.35)",
                }}
              >
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>

            {/* Chart */}
            <div
              style={{
                background: "#2a2826",
                border: "1px solid #3d3a37",
                borderRadius: "14px",
                padding: "1.25rem 1rem 0.75rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "0.75rem",
                  paddingLeft: "0.5rem",
                  paddingRight: "0.5rem",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "rgba(229,224,219,0.5)",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  Savings Growth
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#8fb8b8",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {formatCurrency(finalValue)} in {state.years}y
                </span>
              </div>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={chartData} margin={{ top: 4, right: 8, bottom: 0, left: 8 }}>
                  <defs>
                    <linearGradient id="savingsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8fb8b8" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#8fb8b8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.05)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="year"
                    tick={{ fill: "rgba(229,224,219,0.35)", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => (v % 5 === 0 ? `${v}y` : "")}
                  />
                  <YAxis
                    tick={{ fill: "rgba(229,224,219,0.35)", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => formatCurrency(v)}
                    width={60}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  {fiTarget > 0 && (
                    <ReferenceLine
                      y={fiTarget}
                      stroke="rgba(143,184,184,0.4)"
                      strokeDasharray="6 3"
                      label={{
                        value: "FI Target",
                        fill: "rgba(143,184,184,0.6)",
                        fontSize: 11,
                        position: "insideTopRight",
                      }}
                    />
                  )}
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#8fb8b8"
                    strokeWidth={2.5}
                    fill="url(#savingsGradient)"
                    dot={false}
                    activeDot={{ r: 5, fill: "#8fb8b8", stroke: "#2a2826", strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Monthly summary */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.75rem",
                marginTop: "1rem",
              }}
            >
              <div
                style={{
                  background: "#2a2826",
                  border: "1px solid #3d3a37",
                  borderRadius: "12px",
                  padding: "0.875rem 1rem",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "rgba(229,224,219,0.45)",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginBottom: "4px",
                  }}
                >
                  Monthly savings
                </div>
                <div
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 900,
                    color: monthlySavings >= 0 ? "#8fb8b8" : "#d97a52",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {monthlySavings >= 0 ? "+" : ""}
                  {formatCurrency(monthlySavings)}
                </div>
              </div>
              <div
                style={{
                  background: "#2a2826",
                  border: "1px solid #3d3a37",
                  borderRadius: "12px",
                  padding: "0.875rem 1rem",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "rgba(229,224,219,0.45)",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginBottom: "4px",
                  }}
                >
                  Passive income / mo
                </div>
                <div
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 900,
                    color: "#8fb8b8",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {formatCurrency((finalValue * (state.withdrawal / 100)) / 12)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <p style={{ color: "rgba(229,224,219,0.5)", fontSize: "0.875rem", marginBottom: "1.25rem" }}>
            Track your real numbers in Valu — your data stays in your Google Drive.
          </p>
          <a
            href="https://vivido-design.com/valu-pwa/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-valu-primary"
            style={{ background: "#8fb8b8", color: "#211f1d" }}
          >
            <span className="material-icons" style={{ fontSize: "18px" }}>play_arrow</span>
            Try Valu Free
          </a>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .fi-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
