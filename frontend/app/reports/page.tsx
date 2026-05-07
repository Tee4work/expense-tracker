"use client";

import { useCallback, useEffect, useState } from "react";
import { api, SummaryReport, DailyReport, CategoryReport } from "@/lib/api";
import { currentMonth } from "@/lib/utils";
import SummaryCards from "@/components/SummaryCards";
import { DailyBarChart, CategoryPieChart } from "@/components/ReportChart";

export default function ReportsPage() {
  const [month, setMonth] = useState(currentMonth());
  const [summary, setSummary] = useState<SummaryReport | null>(null);
  const [daily, setDaily] = useState<DailyReport[]>([]);
  const [byCategory, setByCategory] = useState<CategoryReport[]>([]);

  const load = useCallback(async () => {
    const [s, d, c] = await Promise.all([
      api.reports.summary(month),
      api.reports.daily(month),
      api.reports.byCategory(month),
    ]);
    setSummary(s);
    setDaily(d);
    setByCategory(c);
  }, [month]);

  useEffect(() => { load(); }, [load]);

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">Báo cáo</h1>
        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {summary && <SummaryCards summary={summary} />}

      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-base font-semibold text-gray-800 mb-4">Thu / Chi theo ngày</h2>
        {daily.length > 0 ? (
          <DailyBarChart data={daily} />
        ) : (
          <p className="text-center text-gray-400 text-sm py-8">Không có dữ liệu.</p>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-base font-semibold text-gray-800 mb-4">Chi tiêu theo danh mục</h2>
        {byCategory.length > 0 ? (
          <CategoryPieChart data={byCategory} />
        ) : (
          <p className="text-center text-gray-400 text-sm py-8">Không có dữ liệu.</p>
        )}
      </div>
    </>
  );
}
