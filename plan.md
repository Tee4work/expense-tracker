# Plan: Thu Chi Web App

## Context

Người dùng hiện đang dùng Google Form để ghi nhận thu/chi (chọn ngày → chọn THU/CHI → nhập chi tiết). Mục tiêu là thay thế bằng web app riêng có giao diện đơn giản, nhanh gọn, kèm báo cáo và lưu dữ liệu lâu dài.

## Tech Stack

- **Frontend**: Next.js 16 (App Router) + Tailwind CSS
- **Backend**: FastAPI (Python) + SQLAlchemy
- **Database**: PostgreSQL (Neon managed)
- **Deploy**: Railway (2 services từ 1 monorepo)

## Cấu trúc monorepo

```
expense-tracker/
├── frontend/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx              # Dashboard
│   │   ├── transactions/page.tsx
│   │   └── reports/page.tsx
│   ├── components/
│   │   ├── TransactionForm.tsx
│   │   ├── TransactionList.tsx
│   │   ├── SummaryCards.tsx
│   │   └── ReportChart.tsx
│   ├── lib/api.ts
│   └── package.json
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── database.py
│   │   └── routers/
│   │       ├── transactions.py
│   │       ├── categories.py
│   │       └── reports.py
│   ├── seed.py
│   └── requirements.txt
├── README.md
├── CLAUDE.md
└── plan.md
```

## Database Models

```python
Category(id, name, type, parent_id)   # parent_id=None → danh mục lớn
Transaction(id, amount, type, note, date, category_id, created_at)
```

## API Routes (FastAPI)

| Method | Path | Mô tả |
|---|---|---|
| GET | /api/categories | Lấy danh mục (cây cha-con qua SQLAlchemy relationship) |
| GET | /api/transactions | List, filter ?month=YYYY-MM |
| POST | /api/transactions | Tạo mới |
| PUT | /api/transactions/{id} | Sửa |
| DELETE | /api/transactions/{id} | Xóa |
| GET | /api/reports/summary | Tổng thu/chi/số dư theo tháng |
| GET | /api/reports/daily | Thu/chi theo ngày trong tháng |
| GET | /api/reports/by-category | Breakdown theo danh mục |

## UX Flow nhập giao dịch

1. Chọn ngày (mặc định hôm nay)
2. Chọn loại: THU / CHI
3. Chọn danh mục lớn → danh mục con (nếu là CHI)
4. Nhập số tiền + ghi chú → Submit

## Deploy Railway

- Backend: `industrious-vibrancy` → https://industrious-vibrancy-production.up.railway.app
- Frontend: `rare-passion` → URL lấy từ Railway dashboard
- Database: Neon PostgreSQL, inject `DATABASE_URL` vào backend
- Frontend dùng env var `NEXT_PUBLIC_API_URL` trỏ đến backend URL

## Checklist

- [x] Backend FastAPI chạy local OK
- [x] Frontend Next.js chạy local OK
- [x] Kết nối Neon PostgreSQL
- [x] Seed danh mục thành công (65 categories)
- [x] Thêm giao dịch → hiện trong danh sách
- [x] Danh mục con load đúng theo loại CHI (fix bug duplicate do build_tree thủ công)
- [x] Báo cáo hiển thị đúng số liệu
- [x] Push code lên GitHub: https://github.com/Tee4work/expense-tracker
- [x] Deploy backend lên Railway
- [x] Deploy frontend lên Railway
- [x] URL public truy cập được từ bất kỳ đâu
