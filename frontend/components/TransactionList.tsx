"use client";

import { Transaction } from "@/lib/api";
import { formatVND, formatDate } from "@/lib/utils";
import { Trash2 } from "lucide-react";

interface Props {
  transactions: Transaction[];
  onDelete: (id: number) => void;
  limit?: number;
}

export default function TransactionList({ transactions, onDelete, limit }: Props) {
  const items = limit ? transactions.slice(0, limit) : transactions;

  if (items.length === 0) {
    return <p className="text-center text-gray-400 py-8 text-sm">Chưa có giao dịch nào.</p>;
  }

  return (
    <ul className="divide-y divide-gray-100">
      {items.map((tx) => (
        <li key={tx.id} className="flex items-center justify-between py-3 gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-xl">{tx.type === "INCOME" ? "💰" : "💸"}</span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">
                {tx.category.name}
              </p>
              <p className="text-xs text-gray-400">
                {formatDate(tx.date)}{tx.note ? ` · ${tx.note}` : ""}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span
              className={`text-sm font-semibold ${
                tx.type === "INCOME" ? "text-green-500" : "text-red-500"
              }`}
            >
              {tx.type === "INCOME" ? "+" : "-"}{formatVND(tx.amount)}
            </span>
            <button
              onClick={() => onDelete(tx.id)}
              className="text-gray-300 hover:text-red-400 transition-colors"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
