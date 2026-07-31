<img width="1024" height="1536" alt="image" src="https://github.com/user-attachments/assets/688c14ad-0f44-45b0-bcd9-c7164c858f6c" />
# 🌾 AgriVision AI

> AI-Powered Smart Agriculture Platform built with FastAPI, TensorFlow, MySQL and Computer Vision.

## Overview
AgriVision AI is an end-to-end smart agriculture platform that integrates multiple AI models into a single production-ready application. It enables users to detect vegetables, identify fruit and plant diseases, detect weeds, manage prediction history, generate reports, and access analytics through a secure REST API.

## Key Features
- JWT Authentication & Authorization
- User Profile Management
- Vegetable Detection
- Fruit Disease Detection
- Plant Disease Detection
- Weed Detection
- AI Prediction History
- Analytics Dashboard
- PDF Report Generation
- Swagger API Docs
- Secure REST APIs
- Modular Backend
- Image Upload & Processing
- Logging & Exception Handling

## Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla)

### Backend
- Python 3.12+
- FastAPI
- Uvicorn
- Pydantic
- SQLAlchemy
- Alembic
- REST APIs

### Database
- MySQL
- SQLAlchemy ORM

### AI & ML
- TensorFlow
- Keras
- OpenCV
- NumPy
- Pandas
- Scikit-learn
- CNN Models

### Security
- JWT
- Python-JOSE
- Passlib
- Bcrypt
- dotenv

### Reports & Tools
- ReportLab
- Git
- GitHub
- Postman
- VS Code

## Architecture

```mermaid
flowchart LR
User-->Frontend
Frontend-->FastAPI
FastAPI-->Auth
FastAPI-->Prediction
Prediction-->TensorFlow
Prediction-->OpenCV
FastAPI-->MySQL
FastAPI-->Reports
```

## AI Pipeline

```mermaid
flowchart LR
Upload-->Preprocess-->Model-->Prediction-->Database-->History-->Analytics
```

## Folder Structure

```text
AgriVision-AI/
├── frontend/
│   ├── html
│   ├── css
│   └── js
├── backend/
│   ├── api
│   ├── core
│   ├── database
│   ├── models
│   ├── schemas
│   ├── services
│   ├── ai_models
│   ├── uploads
│   ├── reports
│   └── main.py
├── requirements.txt
├── .env
└── README.md
```

## Installation

```bash
git clone <repo-url>
cd AgriVision-AI
python -m venv .venv
# Windows
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn backend.main:app --reload
```

Swagger: http://127.0.0.1:8000/docs

## API Endpoints

Authentication:
- POST /register
- POST /login

Prediction:
- POST /vegetable/predict
- POST /fruit/predict
- POST /disease/predict
- POST /weed/predict

Users:
- GET /profile
- PUT /profile

History:
- GET /history
- DELETE /history/{id}

Reports:
- GET /report/pdf

Analytics:
- GET /analytics

## Security
- Password hashing
- JWT authentication
- Input validation
- Environment variables
- Exception handling

## Future Roadmap
- Weather Integration
- IoT Sensors
- Satellite Imagery
- Mobile App
- Voice Assistant
- Multilingual Support

## Screenshots
Add dashboard, login, prediction, analytics and report screenshots here.

## Performance
- FastAPI async APIs
- Modular architecture
- Scalable design
- AI inference pipeline

## Contributing
Fork → Create Branch → Commit → Push → Pull Request

## License
MIT License

## Author
**Sury Pratap Singh**

Backend Developer | AI & Machine Learning | Computer Vision | FastAPI | Python | SQL | Deep Learning

If you like this project, please ⭐ the repository.
