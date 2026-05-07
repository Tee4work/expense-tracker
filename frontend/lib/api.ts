const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) throw new Error(await res.text());
  if (res.status === 204) return undefined as T;
  return res.json();
}

export type TransactionType = "INCOME" | "EXPENSE";

export interface Category {
  id: number;
  name: string;
  type: TransactionType;
  parent_id: number | null;
  children: Category[];
}

export interface Transaction {
  id: number;
  amount: number;
  type: TransactionType;
  note: string | null;
  date: string;
  category_id: number;
  category: Omit<Category, "children">;
  created_at: string;
}

export interface TransactionCreate {
  amount: number;
  type: TransactionType;
  note?: string;
  date: string;
  category_id: number;
}

export interface SummaryReport {
  total_income: number;
  total_expense: number;
  balance: number;
}

export interface DailyReport {
  date: string;
  income: number;
  expense: number;
}

export interface CategoryReport {
  category_id: number;
  category_name: string;
  parent_name: string | null;
  total: number;
}

export const api = {
  categories: {
    list: (type?: TransactionType) =>
      request<Category[]>(`/api/categories/${type ? `?type=${type}` : ""}`),
  },
  transactions: {
    list: (month?: string) =>
      request<Transaction[]>(`/api/transactions/${month ? `?month=${month}` : ""}`),
    create: (data: TransactionCreate) =>
      request<Transaction>("/api/transactions/", { method: "POST", body: JSON.stringify(data) }),
    update: (id: number, data: Partial<TransactionCreate>) =>
      request<Transaction>(`/api/transactions/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    delete: (id: number) =>
      request<void>(`/api/transactions/${id}`, { method: "DELETE" }),
  },
  reports: {
    summary: (month?: string) =>
      request<SummaryReport>(`/api/reports/summary${month ? `?month=${month}` : ""}`),
    daily: (month?: string) =>
      request<DailyReport[]>(`/api/reports/daily${month ? `?month=${month}` : ""}`),
    byCategory: (month?: string) =>
      request<CategoryReport[]>(`/api/reports/by-category${month ? `?month=${month}` : ""}`),
  },
};
