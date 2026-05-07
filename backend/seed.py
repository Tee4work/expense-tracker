from app.database import SessionLocal, engine, Base
from app.models import Category, TransactionType

Base.metadata.create_all(bind=engine)

INCOME_CATEGORIES = [
    "Tiền lương chính",
    "Lương parttime",
    "Đi vay / mượn",
    "Người thân cho",
    "Khác",
]

EXPENSE_CATEGORIES = {
    "Nhà ở": ["Tiền thuê nhà", "Điện / Nước", "Internet / TV", "Sửa chữa / nội thất"],
    "Ăn uống": ["Cơm nhà", "Ăn ngoài", "Cà phê / Trà sữa", "Đồ ăn vặt"],
    "Đi lại": ["Xăng xe", "Grab / Taxi", "Gửi xe", "Sửa xe"],
    "Mua sắm": ["Quần áo / Giày dép", "Đồ dùng cá nhân", "Điện tử / Công nghệ", "Đồ gia dụng"],
    "Giải trí": ["Phim / Concert", "Du lịch", "Game / App", "Sách / Báo"],
    "Giáo dục": ["Học phí", "Sách / Tài liệu", "Khóa học online", "Văn phòng phẩm"],
    "Đầu tư": ["Chứng khoán", "Quỹ / ETF", "Tiết kiệm", "Bất động sản"],
    "Gia đình": ["Biếu bố mẹ", "Đồ dùng gia đình", "Tiệc / Lễ", "Sinh hoạt phí"],
    "Sức khỏe": ["Khám bệnh", "Thuốc", "Gym / Thể thao", "Bảo hiểm"],
    "Con cái": ["Học phí con", "Đồ chơi", "Quần áo con", "Y tế con"],
    "Mối quan hệ": ["Quà tặng", "Đám tiệc", "Từ thiện", "Bạn bè"],
    "Trả nợ": ["Trả nợ ngân hàng", "Trả nợ người thân", "Trả nợ khác"],
    "Khác": [],
}


def seed():
    db = SessionLocal()
    if db.query(Category).count() > 0:
        print("Đã có dữ liệu, bỏ qua seed.")
        db.close()
        return

    for name in INCOME_CATEGORIES:
        db.add(Category(name=name, type=TransactionType.INCOME, parent_id=None))
    db.flush()

    for parent_name, children in EXPENSE_CATEGORIES.items():
        parent = Category(name=parent_name, type=TransactionType.EXPENSE, parent_id=None)
        db.add(parent)
        db.flush()
        for child_name in children:
            db.add(Category(name=child_name, type=TransactionType.EXPENSE, parent_id=parent.id))

    db.commit()
    db.close()
    print("Seed thành công.")


if __name__ == "__main__":
    seed()
