from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models import Category, TransactionType
from ..schemas import CategoryTree

router = APIRouter(prefix="/api/categories", tags=["categories"])


@router.get("/", response_model=List[CategoryTree])
def get_categories(type: TransactionType | None = None, db: Session = Depends(get_db)):
    q = db.query(Category).filter(Category.parent_id == None)
    if type:
        q = q.filter(Category.type == type)
    return q.all()
