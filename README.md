# Restaurant Location Prediction

This project contains a simple FastAPI backend and a static frontend to predict restaurant location success using a trained model.

Project structure:

- `backend/` - FastAPI app and backend requirements
- `frontend/` - Static HTML/CSS/JS UI
- `models/` - Put your trained `model.pkl` here
- `data/` - Raw datasets used for training
- `notebooks/` - Notebooks for EDA and experiments

Run backend locally:

```powershell
cd backend
pip install -r requirements.txt
uvicorn app:app --reload
```

Open `frontend/index.html` in a browser and use the form to send requests to `http://127.0.0.1:8000/predict`.

Note: Place a trained `model.pkl` in the `models/` directory for predictions to work.
