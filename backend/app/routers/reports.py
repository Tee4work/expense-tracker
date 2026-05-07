from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Optional
from datetime import datetime
from ..database import get_db
from ..models import Transaction, Category, TransactionType
from ..schemas import SummaryReport, DailyReport, CategoryReport

router = APIRouter(prefix="/api/reports", tags=["reports"])


def month_range(month: Optional[str]):
    if not month:
        now = datetime.utcnow()
        year, mon = now.year, now.month
    else:
        year, mon = map(int, month.split("-"))
    start = datetime(year, mon, 1)
    end = datetime(year, mon + 1, 1) if mon < 12 else datetime(year + 1, 1, 1)
    return start, end


@router.get("/summary", response_model=SummaryReport)
def summary(month: Optional[str] = None, db: Session = Depends(get_db)):
    start, end = month_range(month)
    rows = (
        db.query(Transaction.type, func.sum(Transaction.amount))
        .filter(Transaction.date >= start, Transaction.date < end)
        .group_by(Transaction.type)
        .all()
    )
    income = next((r[1] for r in rows if r[0] == TransactionType.INCOME), 0.0)
    expense = next((r[1] for r in rows if r[0] == TransactionType.EXPENSE), 0.0)
    return SummaryReport(total_income=income, total_expense=expense, balance=income - expense)


@router.get("/daily", response_model=List[DailyReport])
def daily(month: Optional[str] = None, db: Session = Depends(get_db)):
    start, end = month_range(month)
    rows = (
        db.query(
            func.date(Transaction.date).label("day"),
            Transaction.type,
            func.sum(Transaction.amount),
        )
        .filter(Transaction.date >= start, Transaction.date < end)
        .group_by(func.date(Transaction.date), Transaction.type)
        .all()
    )
    daily_map: dict[str, dict] = {}
    for day, ttype, total in rows:
        key = str(day)
        if key not in daily_map:
            daily_map[key] = {"date": key, "income": 0.0, "expense": 0.0}
        if ttype == TransactionType.INCOME:
            daily_map[key]["income"] = float(total)
        else:
            daily_map[key]["expense"] = float(total)
    return sorted(daily_map.values(), key=lambda x: x["date"])


@router.get("/by-category", response_model=List[CategoryReport])
def by_category(month: Optional[str] = None, db: Session = Depends(get_db)):
    start, end = month_range(month)
    rows = (
        db.query(Category.id, Category.name, Category.parent_id, func.sum(Transaction.amount))
        .join(Transaction, Transaction.category_id == Category.id)
        .filter(Transaction.date >= start, Transaction.date < end, Transaction.type == TransactionType.EXPENSE)
        .group_by(Category.id, Category.name, Category.parent_id)
        .all()
    )
    parent_names = {c.id: c.name for c in db.query(Category).filter(Category.parent_id == None).all()}
    return [
        CategoryReport(
            category_id=r[0],
            category_name=r[1],
            parent_name=parent_names.get(r[2]) if r[2] else None,
            total=float(r[3]),
        )
        for r in rows
    ]
