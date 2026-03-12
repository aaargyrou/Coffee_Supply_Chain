from fastapi import FastAPI
from api.routes import router

app = FastAPI(
    title="Coffee Supply Chain API",
    description="Backend API for coffee blockchain tracking",
    version="1.0"
)

app.include_router(router)

@app.get("/")
def root():
    return {"message": "Coffee Supply Chain API running"}