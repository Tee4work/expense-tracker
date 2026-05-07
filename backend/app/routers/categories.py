from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models import Category, TransactionType
from ..schemas import CategoryTree

router = APIRouter(prefix="/api/categories", tags=["categories"])


def build_tree(categories: list[Category]) -> list[CategoryTree]:
    id_map = {c.id: CategoryTree.model_validate(c) for c in categories}
    roots = []
    for c in categories:
        node = id_map[c.id]
        if c.parent_id is None:
            roots.append(node)
        else:
            parent = id_map.get(c.parent_id)
            if parent:
                parent.children.append(node)
    return roots


@router.get("/", response_model=List[CategoryTree])
def get_categories(type: TransactionType | None = None, db: Session = Depends(get_db)):
    q = db.query(Category)
    if type:
        q = q.filter(Category.type == type)
    return build_tree(q.all())
