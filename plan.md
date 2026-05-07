# Plan: Thu Chi Web App

## Context

Người dùng hiện đang dùng Google Form để ghi nhận thu/chi (chọn ngày → chọn THU/CHI → nhập chi tiết). Mục tiêu là thay thế bằng web app riêng có giao diện đơn giản, nhanh gọn, kèm báo cáo và lưu dữ liệu lâu dài.

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + Tailwind CSS + shadcn/ui
- **Backend**: FastAPI (Python) + SQLAlchemy + Alembic
- **Database**: PostgreSQL (Railway managed)
- **Deploy**: Railway (2 services từ 1 monorepo)

## Cấu trúc monorepo

```
expense-tracker/
├── frontend/                     # Next.js
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx              # Dashboard
│   │   ├── transactions/page.tsx
│   │   └── reports/page.tsx
│   ├── components/
│   │   ├── TransactionForm.tsx
│   │   ├── TransactionList.tsx
│   │   └── ReportChart.tsx
│   ├── lib/api.ts                # fetch wrapper gọi FastAPI
│   └── package.json
├── backend/                      # FastAPI
│   ├── app/
│   │   ├── main.py
│   │   ├── models.py             # SQLAlchemy models
│   │   ├── schemas.py            # Pydantic schemas
│   │   ├── database.py           # DB session
│   │   └── routers/
│   │       ├── transactions.py
│   │       ├── categories.py
│   │       └── reports.py
│   ├── alembic/                  # migrations
│   ├── seed.py                   # seed danh mục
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

## Danh mục THU

- Tiền lương chính
- Lương parttime
- Đi vay / mượn
- Người thân cho
- Khác (thu)

## Danh mục CHI (có danh mục con)

| Danh mục lớn | Danh mục con |
|---|---|
| Nhà ở | Tiền thuê nhà, Điện/Nước, Internet/TV, Sửa chữa/nội thất |
| Ăn uống | Cơm nhà, Ăn ngoài, Cà phê/Trà sữa, Đồ ăn vặt |
| Đi lại | Xăng xe, Grab/Taxi, Gửi xe, Sửa xe |
| Mua sắm | Quần áo/Giày dép, Đồ dùng cá nhân, Điện tử/Công nghệ, Đồ gia dụng |
| Giải trí | Phim/Concert, Du lịch, Game/App, Sách/Báo |
| Giáo dục | Học phí, Sách/Tài liệu, Khóa học online, Văn phòng phẩm |
| Đầu tư | Chứng khoán, Quỹ/ETF, Tiết kiệm, Bất động sản |
| Gia đình | Biếu bố mẹ, Đồ dùng gia đình, Tiệc/Lễ, Sinh hoạt phí |
| Sức khỏe | Khám bệnh, Thuốc, Gym/Thể thao, Bảo hiểm |
| Con cái | Học phí con, Đồ chơi, Quần áo con, Y tế con |
| Mối quan hệ | Quà tặng, Đám tiệc, Từ thiện, Bạn bè |
| Trả nợ | Trả nợ ngân hàng, Trả nợ người thân, Trả nợ khác |
| Khác (chi) | — |

## API Routes (FastAPI)

| Method | Path | Mô tả |
|---|---|---|
| GET | /api/categories | Lấy danh mục (có cây cha-con) |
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

- Service 1: `backend/` → Python, start `uvicorn app.main:app`
- Service 2: `frontend/` → Node.js, start `next start`
- PostgreSQL: Railway managed, inject `DATABASE_URL` vào backend
- Frontend dùng env var `NEXT_PUBLIC_API_URL` trỏ đến backend URL

## Verification

- [ ] `cd backend && uvicorn app.main:app --reload` chạy OK
- [ ] `cd frontend && npm run dev` → http://localhost:3000
- [ ] Thêm giao dịch → hiện trong danh sách
- [ ] Danh mục con load đúng theo loại CHI
- [ ] Báo cáo hiển thị đúng số liệu
- [ ] Deploy Railway: cả 2 URL public truy cập được
