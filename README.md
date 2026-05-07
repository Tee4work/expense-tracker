# Thu Chi — Quản lý thu chi cá nhân

Web app full-stack ghi nhận thu/chi hàng ngày với phân loại danh mục chi tiết và báo cáo theo tháng.

**Live URL**: https://expense-tracker-frontend.up.railway.app _(thay bằng URL Railway frontend của bạn)_

## Tech stack

| Layer | Công nghệ |
|---|---|
| Frontend | Next.js 16 (App Router) + Tailwind CSS |
| Backend | FastAPI (Python) |
| Database | PostgreSQL (Neon) |
| Deploy | Railway |

---

## Tính năng

- **Dashboard**: tổng thu/chi/số dư tháng hiện tại + form nhập nhanh + 10 giao dịch gần nhất
- **Giao dịch**: danh sách đầy đủ, lọc theo tháng, xóa giao dịch
- **Báo cáo**: biểu đồ thu/chi theo ngày + pie chart chi tiêu theo danh mục

---

## Cài đặt local

### Yêu cầu

- Python 3.11+
- Node.js 18+
- PostgreSQL (local hoặc Neon free tier)

### 1. Clone repo

```bash
git clone https://github.com/Tee4work/expense-tracker.git
cd expense-tracker
```

### 2. Backend

```bash
cd backend

# Tạo virtual environment
python -m venv venv
venv\Scripts\activate           # Windows
source venv/bin/activate        # Mac/Linux

# Cài packages
pip install -r requirements.txt

# Tạo file .env
cp .env.example .env
# Sửa DATABASE_URL trong .env

# Tạo bảng
python -c "from app.database import Base, engine; Base.metadata.create_all(bind=engine)"

# Seed danh mục
python seed.py

# Khởi động server
uvicorn app.main:app --reload
# API: http://localhost:8000
# Docs: http://localhost:8000/docs
```

### 3. Frontend

```bash
cd frontend

npm install

cp .env.local.example .env.local
# Mặc định trỏ đến http://localhost:8000

npm run dev
# App: http://localhost:3000
```

---

## Deploy lên Railway

### Backend

1. Railway → New Project → Deploy from GitHub → root directory: `backend`
2. Thêm env var: `DATABASE_URL` (Neon connection string)
3. Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Sau deploy, chạy seed qua Railway terminal: `python seed.py`

### Frontend

1. Railway → New Service → GitHub → root directory: `frontend`
2. Thêm env var: `NEXT_PUBLIC_API_URL` = URL public của backend
3. Start command tự nhận từ `Procfile`

---

## Danh mục THU

Tiền lương chính · Lương parttime · Đi vay/mượn · Người thân cho · Khác

## Danh mục CHI (có danh mục con)

Nhà ở · Ăn uống · Đi lại · Mua sắm · Giải trí · Giáo dục · Đầu tư · Gia đình · Sức khỏe · Con cái · Mối quan hệ · Trả nợ · Khác
