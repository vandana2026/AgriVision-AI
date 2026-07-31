# 🌱 AI Smart Agriculture System
# Backend API Documentation

Version: 1.0.0

Base URL

http://127.0.0.1:8000

Swagger

http://127.0.0.1:8000/docs

ReDoc

http://127.0.0.1:8000/redoc

---

# Authentication

## Register

POST /api/v1/auth/register

Body

{
    "name": "Sury",
    "email": "sury@gmail.com",
    "password": "Password@123",
    "phone": "9876543210"
}

Response

{
    "success": true,
    "message": "User registered successfully"
}

---

## Login

POST /api/v1/auth/login

Body

{
    "email":"sury@gmail.com",
    "password":"Password@123"
}

Response

{
    "access_token":"JWT_TOKEN",
    "refresh_token":"JWT_REFRESH",
    "token_type":"bearer"
}

---

## Refresh Token

POST /api/v1/auth/refresh

---

## Logout

POST /api/v1/auth/logout

---

# Dashboard

## Dashboard Summary

GET /api/v1/dashboard

Authorization

Bearer Token

Response

{
    "total_predictions":45,
    "fruit_predictions":12,
    "weed_predictions":8,
    "disease_predictions":10,
    "crop_predictions":15
}

---

# Disease Detection

POST /api/v1/disease/predict

Form Data

image

Response

{
    "prediction":"Apple Scab",
    "confidence":0.98,
    "recommendation":"Apply Fungicide"
}

---

GET /api/v1/disease/history

---

GET /api/v1/disease/{id}

---

DELETE /api/v1/disease/{id}

---

# Weed Detection

POST /api/v1/weed/predict

Form Data

image

Response

{
    "prediction":"Grass Weed",
    "confidence":0.97
}

---

GET /api/v1/weed/history

---

GET /api/v1/weed/{id}

---

DELETE /api/v1/weed/{id}

---

# Fruit Disease Detection

POST /api/v1/fruit/predict

Form Data

image

Response

{
    "fruit":"Apple",
    "disease":"Black Rot",
    "confidence":0.96
}

---

GET /api/v1/fruit/history

---

GET /api/v1/fruit/{id}

---

DELETE /api/v1/fruit/{id}

---

# Vegetable Disease Detection

POST /api/v1/vegetable/predict

Form Data

image

Response

{
    "vegetable":"Tomato",
    "disease":"Early Blight",
    "confidence":0.99
}

---

GET /api/v1/vegetable/history

---

GET /api/v1/vegetable/{id}

---

DELETE /api/v1/vegetable/{id}

---

# Crop Recommendation

POST /api/v1/crop/recommend

Body

{
    "nitrogen":90,
    "phosphorus":42,
    "potassium":43,
    "temperature":28,
    "humidity":82,
    "ph":6.5,
    "rainfall":220
}

Response

{
    "recommended_crop":"Rice"
}

---

GET /api/v1/crop/history

---

# Fertilizer Recommendation

POST /api/v1/fertilizer/recommend

Body

{
    "nitrogen":80,
    "phosphorus":35,
    "potassium":45,
    "crop":"Rice"
}

Response

{
    "fertilizer":"Urea"
}

---

# Irrigation Recommendation

POST /api/v1/irrigation/recommend

Body

{
    "temperature":35,
    "humidity":70,
    "soil_moisture":45
}

Response

{
    "irrigation":"Required",
    "water_amount":"15 Litres"
}

---

# Weather

GET /api/v1/weather/current?city=Delhi

---

GET /api/v1/weather/forecast?city=Delhi

---

# Market Prices

GET /api/v1/market/prices

---

GET /api/v1/market/prices/{crop}

---

# Reports

GET /api/v1/report

Returns all reports

---

POST /api/v1/report/pdf

Generate PDF Report

---

POST /api/v1/report/csv

Generate CSV Report

---

# History

GET /api/v1/history

Returns all predictions

---

GET /api/v1/history/{id}

---

DELETE /api/v1/history/{id}

---

# Notifications

GET /api/v1/notification

---

POST /api/v1/notification/send

Body

{
    "title":"Weather Alert",
    "message":"Heavy rainfall expected."
}

---

PUT /api/v1/notification/{id}

---

DELETE /api/v1/notification/{id}

---

# User

GET /api/v1/user/profile

---

PUT /api/v1/user/profile

---

PUT /api/v1/user/password

---

DELETE /api/v1/user

---

# Admin

GET /api/v1/admin/dashboard

---

GET /api/v1/admin/users

---

GET /api/v1/admin/predictions

---

DELETE /api/v1/admin/user/{id}

---

DELETE /api/v1/admin/prediction/{id}

---

# Health Check

GET /

Response

{
    "success":true,
    "message":"AI Smart Agriculture Backend is Running"
}

---

GET /health

Response

{
    "success":true,
    "status":"Healthy"
}

---

# HTTP Status Codes

200 OK

201 Created

400 Bad Request

401 Unauthorized

403 Forbidden

404 Not Found

409 Conflict

422 Validation Error

500 Internal Server Error

---

# Authentication Header

Authorization

Bearer YOUR_ACCESS_TOKEN

---

# Supported Image Formats

jpg

jpeg

png

webp

---

# Maximum Upload Size

10 MB

---

# API Version

v1.0.0
