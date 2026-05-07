"use client";

import { useEffect, useState } from "react";
import { api, Category, TransactionCreate, TransactionType } from "@/lib/api";

interface Props {
  onSuccess: () => void;
}

export default function TransactionForm({ onSuccess }: Props) {
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [type, setType] = useState<TransactionType>("EXPENSE");
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedParent, setSelectedParent] = useState<Category | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.categories.list(type).then(setCategories).catch(() => setError("Không thể tải danh mục"));
    setSelectedParent(null);
    setSelectedCategory(null);
  }, [type]);

  const isExpense = type === "EXPENSE";
  // Với THU: danh mục phẳng (không có con) → chọn trực tiếp
  // Với CHI: chọn danh mục lớn → chọn danh mục con
  const subcategories = selectedParent?.children ?? [];

  const handleSubmit = async () => {
    if (!selectedCategory) { setError("Vui lòng chọn danh mục"); return; }
    if (!amount || isNaN(parseFloat(amount))) { setError("Vui lòng nhập số tiền hợp lệ"); return; }
    setError("");
    setLoading(true);
    try {
      const data: TransactionCreate = {
        amount: parseFloat(amount),
        type,
        note: note.trim() || undefined,
        date: new Date(date).toISOString(),
        category_id: selectedCategory.id,
      };
      await api.transactions.create(data);
      setAmount("");
      setNote("");
      setSelectedParent(null);
      setSelectedCategory(null);
      onSuccess();
    } catch {
      setError("Lưu thất bại, thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-4">
      <h2 className="text-base font-semibold text-gray-800">Thêm giao dịch</h2>

      {/* Ngày */}
      <div>
        <label className="text-xs text-gray-500 mb-1 block">Ngày</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* THU / CHI */}
      <div className="flex gap-3">
        {(["INCOME", "EXPENSE"] as TransactionType[]).map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              type === t
                ? t === "INCOME"
                  ? "bg-green-500 text-white shadow-sm"
                  : "bg-red-500 text-white shadow-sm"
                : "bg-gray-100 text-gray-500 hover:bg-gray-200"
            }`}
          >
            {t === "INCOME" ? "💰 THU" : "💸 CHI"}
          </button>
        ))}
      </div>

      {/* Danh mục lớn */}
      {categories.length > 0 && (
        <div>
          <label className="text-xs text-gray-500 mb-2 block">
            {isExpense ? "Danh mục" : "Nguồn thu"}
          </label>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  setSelectedParent(c);
                  // Nếu không có danh mục con → chọn luôn
                  if (!isExpense || c.children.length === 0) {
                    setSelectedCategory(c);
                  } else {
                    setSelectedCategory(null);
                  }
                }}
                className={`px-3 py-1.5 rounded-full text-sm border transition-all ${
                  selectedParent?.id === c.id
                    ? "bg-blue-500 text-white border-blue-500"
                    : "bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-300"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Danh mục con (chỉ hiện khi CHI có subcategory) */}
      {isExpense && selectedParent && subcategories.length > 0 && (
        <div>
          <label className="text-xs text-gray-500 mb-2 block">Danh mục con</label>
          <div className="flex flex-wrap gap-2">
            {subcategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c)}
                className={`px-3 py-1.5 rounded-full text-sm border transition-all ${
                  selectedCategory?.id === c.id
                    ? "bg-blue-500 text-white border-blue-500"
                    : "bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-300"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Số tiền */}
      <div>
        <label className="text-xs text-gray-500 mb-1 block">Số tiền (VNĐ)</label>
        <input
          type="number"
          placeholder="0"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Ghi chú */}
      <div>
        <label className="text-xs text-gray-500 mb-1 block">Ghi chú (tuỳ chọn)</label>
        <input
          type="text"
          placeholder="Thêm ghi chú..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {error && <p className="text-xs text-red-500">{error}</p>}

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors"
      >
        {loading ? "Đang lưu..." : "Lưu giao dịch"}
      </button>
    </div>
  );
}
