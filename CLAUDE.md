# CLAUDE.md — Thu Chi App

## Tổng quan

Monorepo gồm 2 service độc lập: FastAPI backend và Next.js frontend.

```
expense-tracker/
├── backend/    # FastAPI + SQLAlchemy + PostgreSQL (Neon)
└── frontend/   # Next.js 16 App Router + Tailwind
```

## Backend (`backend/`)

**Khởi động**: `uvicorn app.main:app --reload`
**API docs**: http://localhost:8000/docs

### Cấu trúc

| File | Vai trò |
|---|---|
| `app/main.py` | Entry point, CORS, router mount |
| `app/database.py` | SQLAlchemy engine + session + Base |
| `app/models.py` | ORM models: Category, Transaction |
| `app/schemas.py` | Pydantic schemas cho request/response |
| `app/routers/categories.py` | GET /api/categories (trả cây cha-con qua SQLAlchemy relationship) |
| `app/routers/transactions.py` | CRUD /api/transactions |
| `app/routers/reports.py` | GET /api/reports/summary|daily|by-category |
| `seed.py` | Seed danh mục mặc định vào DB |

### Conventions

- Dùng `get_db()` dependency injection cho mọi route cần DB
- `Category.parent_id = None` → danh mục lớn; có `parent_id` → danh mục con
- `TransactionType` là enum: `INCOME` hoặc `EXPENSE`
- Thêm router mới: tạo file trong `app/routers/`, import vào `main.py`
- Danh mục con được load tự động qua SQLAlchemy `children` relationship — **không dùng build_tree thủ công** (gây duplicate)

### Thêm danh mục mới

Sửa `seed.py` → thêm vào `INCOME_CATEGORIES` hoặc `EXPENSE_CATEGORIES` → xóa dữ liệu cũ rồi chạy lại `python seed.py`

Xóa dữ liệu cũ:
```bash
python -c "from app.database import SessionLocal; from app.models import Category, Transaction; db = SessionLocal(); db.query(Transaction).delete(); db.query(Category).delete(); db.commit(); db.close(); print('Done')"
```

## Frontend (`frontend/`)

**Khởi động**: `npm run dev`
**URL**: http://localhost:3000

### Cấu trúc

| File | Vai trò |
|---|---|
| `lib/api.ts` | Tất cả HTTP calls đến FastAPI, type definitions |
| `lib/utils.ts` | `formatVND`, `formatDate`, `currentMonth` |
| `components/TransactionForm.tsx` | Form nhập giao dịch: ngày → loại/danh mục → số tiền |
| `components/TransactionList.tsx` | Danh sách giao dịch + nút xóa |
| `components/SummaryCards.tsx` | 3 card: tổng thu / tổng chi / số dư |
| `components/ReportChart.tsx` | BarChart (theo ngày) + PieChart (theo danh mục) |
| `app/page.tsx` | Dashboard |
| `app/transactions/page.tsx` | Danh sách đầy đủ |
| `app/reports/page.tsx` | Báo cáo |

### Conventions

- Mọi data fetch qua `api.*` trong `lib/api.ts` — không dùng fetch trực tiếp trong component
- Pages dùng `"use client"` vì cần state/effects
- Thêm trang mới: tạo `app/<name>/page.tsx` + thêm link vào `app/layout.tsx`

### Env vars

| Var | Mô tả |
|---|---|
| `NEXT_PUBLIC_API_URL` | URL của FastAPI backend (mặc định: http://localhost:8000) |

## Deploy (Railway)

| Service | Project | URL |
|---|---|---|
| Backend | industrious-vibrancy | https://industrious-vibrancy-production.up.railway.app |
| Frontend | rare-passion | _(lấy từ Railway dashboard)_ |

- Database: Neon PostgreSQL (URL trong backend env var `DATABASE_URL`)
- Frontend env var `NEXT_PUBLIC_API_URL` trỏ đến backend URL
