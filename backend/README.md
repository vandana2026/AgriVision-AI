# 🌱 AI Smart Agriculture System

A production-ready AI-powered Smart Agriculture Backend built using **FastAPI**, **SQLAlchemy**, **MySQL**, and multiple Machine Learning models.

---

# Features

- User Authentication (JWT)
- Disease Detection
- Weed Detection
- Vegetable Classification
- Fruit Disease Detection
- Crop Recommendation
- Fertilizer Recommendation
- Irrigation Recommendation
- Prediction History
- PDF Report Generation
- CSV Export
- Weather Integration
- Market Price Integration
- Notification System
- Admin Dashboard
- Logging
- Image Processing

---

# Tech Stack

Backend

- FastAPI
- SQLAlchemy
- Pydantic
- MySQL
- JWT Authentication
- Uvicorn

AI

- TensorFlow / Keras
- YOLOv8
- OpenCV
- Pillow
- NumPy
- Pandas
- Scikit-learn

Utilities

- ReportLab
- Python-dotenv
- Passlib
- python-jose

---

# Project Structure

```
backend/

│
├── disease/
├── weed/
├── vegetable/
├── fruit/
├── crop/
│
├── uploads/
├── reports/
├── logs/
│
├── auth.py
├── user.py
├── prediction.py
├── weather.py
├── market.py
├── report.py
│
├── config.py
├── database.py
├── security.py
├── validators.py
├── logging_config.py
├── api_router.py
├── main.py
│
└── requirements.txt
```

---

# Installation

Clone repository

```bash
git clone <repository-url>
```

Move to backend

```bash
cd backend
```

Create virtual environment

```bash
python -m venv .venv
```

Activate

Windows

```bash
.venv\Scripts\activate
```

Linux

```bash
source .venv/bin/activate
```

Install packages

```bash
pip install -r requirements.txt
```

---

# Configure Environment

Create

```
.env
```

Fill database credentials.

---

# Run Server

```bash
python -m uvicorn main:app --reload
```

Open

```
http://127.0.0.1:8000/docs
```

Swagger documentation

---

# AI Models

Disease

```
disease/model.keras
```

Weed

```
weed/model.pt
```

Vegetable

```
vegetable/model.keras
```

Fruit

```
fruit/model.keras
```

Crop Recommendation

```
crop/model.pkl
```

---

# API Modules

Authentication

```
/api/v1/auth
```

Disease

```
/api/v1/disease
```

Weed

```
/api/v1/weed
```

Vegetable

```
/api/v1/vegetable
```

Fruit

```
/api/v1/fruit
```

Crop

```
/api/v1/crop
```

Weather

```
/api/v1/weather
```

Market

```
/api/v1/market
```

History

```
/api/v1/history
```

Reports

```
/api/v1/report
```

Notifications

```
/api/v1/notification
```

Admin

```
/api/v1/admin
```

---

# Logs

Application logs

```
logs/application.log
```

---

# Reports

Generated reports

```
reports/
```

---

# Uploads

Uploaded images

```
uploads/
```

---

# Future Improvements

- Drone Image Analysis
- Satellite Monitoring
- IoT Sensor Integration
- Voice Assistant
- AI Chatbot
- Disease Severity Estimation
- Yield Prediction
- Smart Irrigation Scheduling

---

# Author

AI Smart Agriculture System

FastAPI + Machine Learning Backend

Version 1.0.0