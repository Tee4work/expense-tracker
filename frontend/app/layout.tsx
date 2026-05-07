import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thu Chi",
  description: "Quản lý thu chi cá nhân",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="min-h-screen">
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="text-lg font-bold text-blue-600">💳 Thu Chi</Link>
            <nav className="flex gap-4 text-sm">
              <Link href="/" className="text-gray-600 hover:text-blue-500 transition-colors">Dashboard</Link>
              <Link href="/transactions" className="text-gray-600 hover:text-blue-500 transition-colors">Giao dịch</Link>
              <Link href="/reports" className="text-gray-600 hover:text-blue-500 transition-colors">Báo cáo</Link>
            </nav>
          </div>
        </header>
        <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
          {children}
        </main>
      </body>
    </html>
  );
}
