"use client";

import { useCallback, useEffect, useState } from "react";
import { api, Transaction } from "@/lib/api";
import { currentMonth } from "@/lib/utils";
import TransactionList from "@/components/TransactionList";

export default function TransactionsPage() {
  const [month, setMonth] = useState(currentMonth());
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const load = useCallback(async () => {
    const data = await api.transactions.list(month);
    setTransactions(data);
  }, [month]);

  useEffect(() => { load(); }, [load]);

  const handleDelete = async (id: number) => {
    await api.transactions.delete(id);
    load();
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">Giao dịch</h1>
        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <TransactionList transactions={transactions} onDelete={handleDelete} />
      </div>
    </>
  );
}
