<img width="1024" height="1536" alt="agri" src="https://github.com/user-attachments/assets/a3ff82f5-0489-4cbc-988a-35974eb28f23" />






# 🌱 AgriVision AI
### AI-Powered Smart Agriculture & Plant Disease Detection

AgriVision AI is an AI-powered agriculture platform designed to support smarter farming through computer vision, plant disease detection, and intelligent crop monitoring. The project aims to make agricultural information more accessible by combining artificial intelligence with a user-friendly web interface.

## 📌 Overview

Agriculture plays a vital role in food security and economic development. However, identifying plant diseases and monitoring crop health can be challenging when farmers lack access to timely information.

AgriVision AI explores how artificial intelligence and computer vision can help analyze plant images, identify potential diseases, and support data-driven agricultural decisions.

## ✨ Key Features

- 🌿 **Plant Disease Detection:** Analyze plant images to identify potential diseases using supported AI models.
- 🍎 **Fruit and Vegetable Analysis:** Support image-based analysis for supported fruits and vegetables.
- 🌾 **Weed Detection:** Explore computer vision techniques for identifying weeds in agricultural images.
- 📊 **History and Analytics:** Organize previous analyses and display relevant results where implemented.
- 🔐 **User Authentication:** Provide secure access through authentication mechanisms.
- 🖥️ **Web Interface:** Access supported features through a browser-based interface.
- 📈 **Data-Driven Insights:** Present analysis results to help users better understand crop health.

*Feature availability depends on the models and modules implemented in the current version.*

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Python | Backend development and AI integration |
| FastAPI | Backend API development |
| TensorFlow | Machine learning and deep learning |
| MySQL | Relational database management |
| HTML5 | Web page structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Frontend interactions |
| JWT | Token-based authentication, where configured |
| Git & GitHub | Version control and project hosting |

## 🏗️ Project Architecture

The application is organized into frontend and backend components.

```text
AgriVision-AI/
│
├── Agrivision frontend/
│   ├── HTML pages
│   ├── CSS stylesheets
│   └── JavaScript files
│
├── backend/
│   ├── app.py
│   ├── database.py
│   ├── requirements.txt
│   └── Other backend modules
│
├── .gitignore
└── README.md
```

*The directory structure above is based on the current project layout. Update it if the structure changes.*

## ⚙️ Getting Started

### Prerequisites

Install the following tools before running the project:

- Python 3.12
- Git
- MySQL, if required by the configured application
- A modern web browser

### 1. Clone the Repository

```bash
git clone https://github.com/vandana2026/AgriVision-AI.git
```

### 2. Open the Project Directory

```bash
cd AgriVision-AI
```

### 3. Create a Virtual Environment

```bash
python -m venv .venv
```

Activate it on Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

### 4. Install Dependencies

```powershell
pip install -r backend\requirements.txt
```

### 5. Configure Environment Variables

If the project requires environment variables, create a `.env` file using the provided `.env.example` as a reference.

Configure the required database credentials, authentication settings, and other application-specific values.

**Security:** Never commit API keys, passwords, database credentials, or secret tokens to GitHub.

### 6. Run the Application

Check the actual FastAPI application entry point before starting the server.

If `backend/app.py` defines the FastAPI instance as `app`, try:

```powershell
uvicorn backend.app:app --reload
```

Open the local API documentation at:

```text
http://127.0.0.1:8000/docs
```

If startup fails, verify the application's imports, environment variables, database configuration, and installed dependencies.

### 7. Launch the Frontend

Open the frontend's main HTML page in a browser, or follow the project's configured frontend development instructions if it requires a local web server.

## 🔬 How It Works

The intended workflow consists of the following stages:

1. **Image Input:** The user provides an image for analysis.
2. **Request Processing:** The backend receives and validates the request.
3. **AI Inference:** The configured model analyzes the image.
4. **Result Generation:** The application prepares the model's prediction.
5. **Result Presentation:** The frontend displays the returned result.
6. **Data Storage:** Where configured, analysis records are saved for later reference.

The actual workflow depends on the implemented API endpoints and model integration.

## 🎯 Project Objectives

- Explore practical applications of AI in agriculture.
- Apply computer vision to agricultural image analysis.
- Build an API-driven application using FastAPI.
- Integrate a relational database where required.
- Develop a usable interface for accessing agricultural AI features.
- Improve understanding of full-stack AI application development.

## 🔮 Future Enhancements

Potential improvements include:

- Real-time crop health monitoring.
- Expanded plant disease datasets.
- Model evaluation using precision, recall, and F1-score.
- Multilingual support for farmers.
- Weather-based agricultural insights.
- Mobile-friendly user experience.
- Cloud deployment and performance monitoring.
- Recommendations linked to verified agricultural resources.

These are planned enhancements, not claims about existing functionality.

## 👩‍💻 Project Information

**Repository:** [AgriVision AI](https://github.com/vandana2026/AgriVision-AI)

**Developer:** Vandana Prajapati

**Area of Interest:** Artificial Intelligence, Machine Learning, Computer Vision, and Smart Agriculture

**Project Type:** AI-Based Web Application

## 📄 License and Attribution

Review the original project's license and attribution requirements before redistributing or modifying its code.

If this project builds upon an existing repository, acknowledge the original contributors and document your own modifications clearly.

## ⚠️ Disclaimer

AI predictions may be incorrect and should not be treated as a definitive agricultural diagnosis. Users should consult qualified agricultural experts before making important crop-treatment decisions.
