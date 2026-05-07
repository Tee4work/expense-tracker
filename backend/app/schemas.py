from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List
from .models import TransactionType


class CategoryBase(BaseModel):
    id: int
    name: str
    type: TransactionType
    parent_id: Optional[int] = None

    class Config:
        from_attributes = True


class CategoryTree(CategoryBase):
    children: List["CategoryTree"] = []


class TransactionCreate(BaseModel):
    amount: float
    type: TransactionType
    note: Optional[str] = None
    date: datetime
    category_id: int


class TransactionUpdate(BaseModel):
    amount: Optional[float] = None
    note: Optional[str] = None
    date: Optional[datetime] = None
    category_id: Optional[int] = None


class TransactionOut(BaseModel):
    id: int
    amount: float
    type: TransactionType
    note: Optional[str]
    date: datetime
    category_id: int
    category: CategoryBase
    created_at: datetime

    class Config:
        from_attributes = True


class SummaryReport(BaseModel):
    total_income: float
    total_expense: float
    balance: float


class DailyReport(BaseModel):
    date: str
    income: float
    expense: float


class CategoryReport(BaseModel):
    category_id: int
    category_name: str
    parent_name: Optional[str]
    total: float
