"use client";

import { useCallback, useEffect, useState } from "react";
import { api, SummaryReport, Transaction } from "@/lib/api";
import { currentMonth } from "@/lib/utils";
import TransactionForm from "@/components/TransactionForm";
import TransactionList from "@/components/TransactionList";
import SummaryCards from "@/components/SummaryCards";
import Link from "next/link";

export default function Dashboard() {
  const month = currentMonth();
  const [summary, setSummary] = useState<SummaryReport | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const load = useCallback(async () => {
    const [s, t] = await Promise.all([
      api.reports.summary(month),
      api.transactions.list(month),
    ]);
    setSummary(s);
    setTransactions(t);
  }, [month]);

  useEffect(() => { load(); }, [load]);

  const handleDelete = async (id: number) => {
    await api.transactions.delete(id);
    load();
  };

  return (
    <>
      {summary && <SummaryCards summary={summary} />}

      <TransactionForm onSuccess={load} />

      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-gray-800">Giao dịch gần nhất</h2>
          <Link href="/transactions" className="text-xs text-blue-500 hover:underline">
            Xem tất cả →
          </Link>
        </div>
        <TransactionList transactions={transactions} onDelete={handleDelete} limit={10} />
      </div>
    </>
  );
}
