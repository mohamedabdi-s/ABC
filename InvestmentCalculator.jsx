import React, { useState } from "react";
import {
  DollarSign,
  TrendingUp,
  Calendar,
  Percent,
  Flag,
  BarChart3,
  Table as TableIcon,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import { ModeSelector } from "@/components/InvestmentCalculator/ModeSelector";
import { TabNavigation } from "@/components/InvestmentCalculator/TabNavigation";
import { AccumulationMode } from "@/components/InvestmentCalculator/AccumulationMode/AccumulationMode";
import { WithdrawalMode } from "@/components/InvestmentCalculator/WithdrawalMode/WithdrawalMode";
import { useAccumulationState } from "@/hooks/useAccumulationState";
import { useWithdrawalState } from "@/hooks/useWithdrawalState";

/* ------------------------------------------------------------------ */
/* MOCK DATA – replace with real hook output later */
/* ------------------------------------------------------------------ */
const yearlyData = Array.from({ length: 30 }, (_, i) => {
  const year = i + 1;
  const starting = i === 0 ? 10000 : 10000 + i * 4500;
  const growth = Math.round(starting * 0.06);
  const withdrawals = year > 20 ? 4000 : 0;
  const ending = starting + growth - withdrawals + 5000;

  return {
    year,
    starting,
    growth,
    withdrawals,
    ending,
    deposits: 5000,
  };
});

const finalBreakdown = [
  { name: "Deposits", value: 150000 },
  { name: "Withdrawals", value: 40000 },
  { name: "Investment Growth", value: 95000 },
];

const COLORS = ["#4f46e5", "#ef4444", "#22c55e"];

/* ------------------------------------------------------------------ */
/* GRAPH VIEW */
/* ------------------------------------------------------------------ */
function GraphView({ yearlyData, finalBreakdown }) {
  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Yearly Breakdown</h2>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={yearlyData}>
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="deposits" stackId="a" fill={COLORS[0]} />
              <Bar dataKey="withdrawals" stackId="a" fill={COLORS[1]} />
              <Bar dataKey="growth" stackId="a" fill={COLORS[2]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Final Balance Composition</h2>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={finalBreakdown} dataKey="value" outerRadius={110} label>
                {finalBreakdown.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* TABLE VIEW */
/* ------------------------------------------------------------------ */
function TableView({ yearlyData }) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Year-by-Year Details</h2>

      <table className="w-full text-sm">
        <thead className="sticky top-0 bg-gray-100 border-b">
          <tr className="text-left text-gray-600">
            <th className="p-3">Year</th>
            <th className="p-3">Starting</th>
            <th className="p-3">Growth</th>
            <th className="p-3">Withdrawals</th>
            <th className="p-3">Ending</th>
          </tr>
        </thead>
        <tbody>
          {yearlyData.map((y) => (
            <tr
              key={y.year}
              className="border-b hover:bg-gray-50 cursor-pointer"
            >
              <td className="p-3 font-medium">Year {y.year}</td>
              <td className="p-3">${y.starting.toLocaleString()}</td>
              <td className="p-3 text-green-600">
                +${y.growth.toLocaleString()}
              </td>
              <td className="p-3 text-red-600">
                -${y.withdrawals.toLocaleString()}
              </td>
              <td className="p-3 font-semibold">
                ${y.ending.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* MAIN CALCULATOR */
/* ------------------------------------------------------------------ */
export default function InvestmentCalculator() {
  const [mode, setMode] = useState("accumulation");
  const [activeTab, setActiveTab] = useState("ending");
  const [view, setView] = useState<"graph" | "table">("graph");

  const accumulationState = useAccumulationState();
  const withdrawalState = useWithdrawalState();

  const tabs = [
    { id: "ending", label: "Ending Balance", icon: Flag },
    { id: "starting", label: "Starting Amount", icon: TrendingUp },
    { id: "contribution", label: "Additional Contribution", icon: DollarSign },
    { id: "return", label: "Return Rate", icon: Percent },
    { id: "years", label: "Investment Length", icon: Calendar },
  ];

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setActiveTab("ending");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-5xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        <ModeSelector mode={mode} onModeChange={handleModeChange} />

        <div className="p-6 space-y-6">
          {/* INPUTS */}
          {mode === "accumulation" && (
            <AccumulationMode
              activeTab={activeTab}
              accumulationState={accumulationState}
            />
          )}

          {mode === "withdrawal" && (
            <WithdrawalMode withdrawalState={withdrawalState} />
          )}

          {/* GRAPH / TABLE TOGGLE */}
          <div className="flex gap-2 pt-4 border-t">
            <button
              onClick={() => setView("graph")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold ${
                view === "graph"
                  ? "bg-gray-900 text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              <BarChart3 className="h-4 w-4" />
              Graph View
            </button>

            <button
              onClick={() => setView("table")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold ${
                view === "table"
                  ? "bg-gray-900 text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              <TableIcon className="h-4 w-4" />
              Table View
            </button>
          </div>

          {/* SCROLLABLE OUTPUT AREA */}
          <div className="max-h-[55vh] overflow-y-auto scroll-smooth pr-1">
            {view === "graph" ? (
              <GraphView
                yearlyData={yearlyData}
                finalBreakdown={finalBreakdown}
              />
            ) : (
              <TableView yearlyData={yearlyData} />
            )}
          </div>

          {/* BOTTOM TABS (FIXED) */}
          {mode === "accumulation" && (
            <TabNavigation
              tabs={tabs}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          )}
        </div>
      </div>
    </div>
  );
}
