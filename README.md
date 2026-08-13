# International Hackathon - AI-Driven Crop Disease Prediction and Management System

## Overview

**Project Name:** AI-Driven Crop Disease Prediction and Management System  
**Track:** Agriculture, FoodTech & Rural Development  
**Submitted for:** International Hackathon 2024  
**Focus:** Agricultural Technology & Innovation  
**Category:** AI/ML for Sustainable Agriculture

---

## Problem Statement

Crop diseases can devastate yields, causing significant financial losses to farmers. Detecting these diseases early and intervening in time is essential for effective disease management. Current practices rely heavily on manual inspection, which is time-consuming, inefficient, and can miss early-stage diseases.

### Objective

To develop an **AI-driven system** that uses crop images and environmental data to predict potential disease outbreaks and provide actionable insights. This system will help farmers identify and treat diseases early, improving yield and reducing losses.

---

## Solution Description

The project focuses on building a **mobile and web-based application** that uses machine learning algorithms to identify crop diseases and offer treatment recommendations based on real-time data.

### Key Features:
- **AI Image Analysis:** Uses computer vision models to analyze crop images uploaded by farmers and detect signs of diseases.
- **Disease Detection Models:** Pre-trained deep learning models for crop disease classification and prediction.
- **Fertilizer Recommendation Engine:** Provides personalized fertilizer recommendations based on soil data.
- **Real-Time Alerts:** Sends notifications to farmers about potential disease outbreaks in their fields.
- **Actionable Insights:** Provides detailed treatment plans and preventive measures tailored to specific crop diseases.
- **Community Support:** Connect with other farmers and agronomists for shared knowledge and recommendations.
- **User-Friendly Interface:** Web application designed for ease of use by farmers with varying tech skills.

### Technologies Used:
- **Frontend:** Next.js, React, JavaScript
- **Backend:** Flask, Python
- **Machine Learning:** PyTorch for disease detection model training and deployment
- **Database:** SQLAlchemy ORM with SQLite/PostgreSQL support
- **Containerization:** Docker & Docker Compose
- **API:** RESTful API architecture with CORS support

---

## Expected Outcome

- **Increased Crop Yield:** By detecting diseases early, farmers can take preventive measures and increase productivity.
- **Cost Reduction:** Early detection and timely intervention reduce the cost of disease treatment.
- **Scalability:** The system is scalable for use across different regions and crops, making it widely applicable.

---

## Installation

### Prerequisites:
- **Python 3.x** installed
- **Node.js** and **npm** installed
- **Docker** and **Docker Compose** (optional, for containerized deployment)

### Project Structure:
```
SIH2024/
├── Backend/              # Flask API server
│   ├── app.py
│   ├── run.py
│   ├── requirements.txt
│   ├── app/
│   │   ├── __init__.py
│   │   ├── config.py
│   │   ├── controllers.py
│   │   ├── models.py
│   │   ├── routes.py
│   │   └── utils.py
│   ├── utils/            # ML utilities
│   │   ├── disease.py
│   │   ├── fertilizer.py
│   │   └── model.py
│   ├── models/           # Pre-trained models
│   │   └── plant_disease_model.pth
│   └── Data/
│       └── fertilizer.csv
├── frontend/             # Next.js web application
│   ├── package.json
│   ├── next.config.mjs
│   ├── jsconfig.json
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.js
│   │   │   ├── page.js
│   │   │   ├── alerts/
│   │   │   ├── analyze/
│   │   │   ├── community/
│   │   │   ├── education/
│   │   │   └── pharmacists/
│   │   ├── components/
│   │   └── styles/
│   └── public/
├── docker-compose.yml
├── Dockerfile
└── README.md
```

### Steps:

#### Option 1: Local Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd SIH2024
   ```

2. **Setup Backend:**
   ```bash
   cd Backend
   python -m venv myenv
   source myenv/bin/activate   # For Windows: myenv\Scripts\activate
   pip install -r requirements.txt
   ```

3. **Setup Frontend:**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Run the Backend:**
   ```bash
   cd ../Backend
   python run.py
   ```
   The API will be available at `http://localhost:5000`

5. **Run the Frontend (in a new terminal):**
   ```bash
   cd frontend
   npm run dev
   ```
   The web application will be available at `http://localhost:3000`

#### Option 2: Docker Deployment

1. **Build and run with Docker Compose:**
   ```bash
   docker-compose up --build
   ```

2. **Access the application:**
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:5000`

---

## Usage

### Features Overview:

1. **Disease Analysis (`/analyze`)** - Upload crop images to get AI-powered disease detection and treatment recommendations.

2. **Alerts (`/alerts`)** - Receive and manage real-time notifications about potential disease outbreaks.

3. **Education (`/education`)** - Access educational resources and best practices for crop management.

4. **Community (`/community`)** - Connect with other farmers and agricultural experts for knowledge sharing.

5. **Pharmacists (`/pharmacists`)** - Find recommended fertilizers and agricultural products.

### How to Use:

1. Navigate to the web application at `http://localhost:3000`
2. Upload crop images or select from existing samples
3. Receive AI-powered predictions and recommendations
4. View alerts and educational content
5. Engage with the community for additional insights

### API Endpoints:

**Disease Prediction:**
- `POST /api/disease/predict` - Submit crop image for disease detection

**Fertilizer Recommendations:**
- `GET /api/fertilizer/recommend` - Get fertilizer recommendations
- `POST /api/fertilizer/search` - Search fertilizers

**Additional endpoints available in the Flask API documentation**

---

## Project Structure & Components

### Backend Structure
- **app/**: Core Flask application code with routes, models, and controllers
- **utils/**: Machine learning utilities for disease detection and fertilizer recommendations
- **models/**: Pre-trained PyTorch models for crop disease classification
- **Data/**: Fertilizer database and training datasets

### Frontend Structure
- **app/**: Next.js pages and routing (analyze, alerts, community, education, pharmacists)
- **components/**: Reusable React components (Navbar, Footer, etc.)
- **styles/**: CSS modules for page styling
- **public/**: Static assets and images

---

## Contributing

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/your-feature-name`).
3. Make your changes and ensure code quality.
4. Commit your changes (`git commit -m "Add your feature description"`).
5. Push to the branch (`git push origin feature/your-feature-name`).
6. Open a pull request for review.

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Contact

For further information or queries, please reach out to the development team.

**Project Repository:** [GitHub Repository URL]  
**Issue Tracker:** Please use the GitHub Issues section for bug reports and feature requests.
