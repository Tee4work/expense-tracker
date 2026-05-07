import { SummaryReport } from "@/lib/api";
import { formatVND } from "@/lib/utils";

interface Props {
  summary: SummaryReport;
}

export default function SummaryCards({ summary }: Props) {
  return (
    <div className="grid grid-cols-3 gap-3">
      <div className="bg-green-50 rounded-xl p-4">
        <p className="text-xs text-green-600 font-medium">Tổng thu</p>
        <p className="text-lg font-bold text-green-700 mt-1 truncate">
          {formatVND(summary.total_income)}
        </p>
      </div>
      <div className="bg-red-50 rounded-xl p-4">
        <p className="text-xs text-red-500 font-medium">Tổng chi</p>
        <p className="text-lg font-bold text-red-600 mt-1 truncate">
          {formatVND(summary.total_expense)}
        </p>
      </div>
      <div className={`rounded-xl p-4 ${summary.balance >= 0 ? "bg-blue-50" : "bg-orange-50"}`}>
        <p className={`text-xs font-medium ${summary.balance >= 0 ? "text-blue-600" : "text-orange-500"}`}>
          Số dư
        </p>
        <p className={`text-lg font-bold mt-1 truncate ${summary.balance >= 0 ? "text-blue-700" : "text-orange-600"}`}>
          {formatVND(summary.balance)}
        </p>
      </div>
    </div>
  );
}
