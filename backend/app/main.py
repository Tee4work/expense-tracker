from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routers import categories, transactions, reports

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Thu Chi API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(categories.router)
app.include_router(transactions.router)
app.include_router(reports.router)


@app.get("/health")
def health():
    return {"status": "ok"}
