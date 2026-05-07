"use client";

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
import { DailyReport, CategoryReport } from "@/lib/api";
import { formatVND } from "@/lib/utils";

const PIE_COLORS = [
  "#3b82f6","#f59e0b","#10b981","#ef4444","#8b5cf6",
  "#ec4899","#14b8a6","#f97316","#6366f1","#84cc16","#06b6d4","#e11d48",
];

interface DailyProps {
  data: DailyReport[];
}

export function DailyBarChart({ data }: DailyProps) {
  const formatted = data.map((d) => ({
    ...d,
    day: d.date.slice(8),
  }));

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={formatted} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <XAxis dataKey="day" tick={{ fontSize: 11 }} />
        <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
        <Tooltip formatter={(v: number) => formatVND(v)} />
        <Bar dataKey="income" name="Thu" fill="#22c55e" radius={[3, 3, 0, 0]} />
        <Bar dataKey="expense" name="Chi" fill="#ef4444" radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

interface CategoryProps {
  data: CategoryReport[];
}

export function CategoryPieChart({ data }: CategoryProps) {
  const grouped = data.reduce<Record<string, number>>((acc, r) => {
    const key = r.parent_name || r.category_name;
    acc[key] = (acc[key] || 0) + r.total;
    return acc;
  }, {});

  const pieData = Object.entries(grouped).map(([name, value]) => ({ name, value }));

  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={false}>
          {pieData.map((_, i) => (
            <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
          ))}
        </Pie>
        <Legend iconSize={10} wrapperStyle={{ fontSize: 12 }} />
        <Tooltip formatter={(v: number) => formatVND(v)} />
      </PieChart>
    </ResponsiveContainer>
  );
}
