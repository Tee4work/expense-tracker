# Thu Chi — Quản lý thu chi cá nhân

Web app full-stack ghi nhận thu/chi hàng ngày với phân loại danh mục chi tiết và báo cáo theo tháng.

## Tech stack

| Layer | Công nghệ |
|---|---|
| Frontend | Next.js 14 (App Router) + Tailwind CSS |
| Backend | FastAPI (Python) |
| Database | PostgreSQL |
| Deploy | Railway |

---

## Cài đặt local

### Yêu cầu

- Python 3.11+
- Node.js 18+
- PostgreSQL đang chạy local (hoặc dùng Docker)

### 1. Clone repo

```bash
git clone https://github.com/<your-username>/expense-tracker.git
cd expense-tracker
```

### 2. Backend

```bash
cd backend

# Tạo virtual environment
python -m venv venv
source venv/bin/activate        # Mac/Linux
venv\Scripts\activate           # Windows

# Cài packages
pip install -r requirements.txt

# Tạo file .env
cp .env.example .env
# Sửa DATABASE_URL trong .env cho đúng với PostgreSQL local

# Chạy migration (tạo bảng)
python -c "from app.database import Base, engine; Base.metadata.create_all(bind=engine)"

# Seed danh mục
python seed.py

# Khởi động server
uvicorn app.main:app --reload
# API chạy tại http://localhost:8000
# Docs tại http://localhost:8000/docs
```

### 3. Frontend

```bash
cd frontend

# Cài packages
npm install

# Tạo file .env.local
cp .env.local.example .env.local
# Mặc định trỏ đến http://localhost:8000

# Khởi động
npm run dev
# App chạy tại http://localhost:3000
```

---

## Deploy lên Railway

### 1. Tạo project trên Railway

1. Đăng nhập [railway.app](https://railway.app) bằng GitHub
2. New Project → Deploy from GitHub repo → chọn repo này

### 2. Thêm PostgreSQL

Trong Railway project: **New Service → Database → PostgreSQL**

### 3. Deploy Backend

- New Service → GitHub Repo → chọn repo, **Root Directory**: `backend`
- **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- **Environment Variables**: thêm `DATABASE_URL` (copy từ PostgreSQL service)
- Sau khi deploy, chạy seed: vào terminal của service → `python seed.py`

### 4. Deploy Frontend

- New Service → GitHub Repo → chọn repo, **Root Directory**: `frontend`
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`
- **Environment Variables**: `NEXT_PUBLIC_API_URL` = URL của backend service (lấy từ Railway)

---

## Tính năng

- **Dashboard**: tổng thu/chi/số dư tháng hiện tại + form nhập nhanh + 10 giao dịch gần nhất
- **Giao dịch**: danh sách đầy đủ, lọc theo tháng, xóa giao dịch
- **Báo cáo**: biểu đồ thu/chi theo ngày + pie chart chi tiêu theo danh mục

## Danh mục THU

Tiền lương chính · Lương parttime · Đi vay/mượn · Người thân cho · Khác

## Danh mục CHI (có danh mục con)

Nhà ở · Ăn uống · Đi lại · Mua sắm · Giải trí · Giáo dục · Đầu tư · Gia đình · Sức khỏe · Con cái · Mối quan hệ · Trả nợ · Khác
