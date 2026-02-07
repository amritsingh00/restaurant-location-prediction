# Root app.py - imports FastAPI app from backend for production deployment
from backend.app import app

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
