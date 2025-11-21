# InformX - AI-Powered Fake News Detection

InformX is an advanced AI-powered platform for detecting fake news using state-of-the-art machine learning models.

## Features
✅ **Dual Model Architecture**: Baseline (Logistic Regression) and Transformer (BERT-based) models
✅ **User Authentication**: Secure JWT-based authentication system
✅ **Analysis History**: Track and manage your verification history
✅ **Export Reports**: Export analysis results to PDF or JSON
✅ **Modern UI**: Beautiful, responsive interface with dark mode support
✅ **Real-time Predictions**: Instant fake news detection with confidence scores

## Project Structure
- `src/data` - Data loading utilities
- `src/processing` - Text cleaning & feature extraction
- `src/models` - Model definitions (baseline + transformer wrapper)
- `src/training` - Training pipeline scripts
- `src/evaluation` - Evaluation metrics & reports
- `src/inference` - FastAPI backend server
- `src/database` - SQLAlchemy database models and connection
- `src/auth` - Authentication and security utilities
- `static/` - Frontend HTML, CSS, and JavaScript files
- `models/` - Trained model artifacts

## Quick Start

### Option 1: Using PowerShell Script (Easiest)
```powershell
.\run.ps1
```

### Option 2: Manual Setup

**1. Install Dependencies**
```powershell
pip install -r requirements.txt
```

**2. Set Up Environment Variables**
```powershell
Copy-Item .env.example .env
# Edit .env with your settings
```

**3. Run the Application**
```powershell
uvicorn src.inference.api:app --reload
```

The application will be available at `http://localhost:8000`

### Option 3: Using Docker
```powershell
docker-compose up --build
```

Visit `http://localhost:8000` after the container starts.

## Testing

Run the comprehensive test suite:
```powershell
# Make sure the server is running first
python test_api.py
```

This will test all API endpoints including:
- Health checks
- User authentication (register/login)
- Predictions (both models)
- History management
- Export functionality

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/users/me` - Get current user info

### Prediction
- `POST /api/predict` - Analyze article for fake news

### History
- `GET /api/history` - Get user's analysis history
- `DELETE /api/history/{id}` - Delete specific analysis

### Export
- `GET /api/export/json` - Export history as JSON
- `GET /api/export/pdf` - Export history as PDF

## Technology Stack
- **Backend**: FastAPI, Python 3.12+
- **Database**: SQLAlchemy with SQLite (PostgreSQL ready)
- **Authentication**: JWT with passlib & python-jose
- **ML Models**: scikit-learn, PyTorch, Transformers
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Deployment**: Docker, Docker Compose

## Project Files

- `run.ps1` - Quick start script for Windows
- `test_api.py` - Comprehensive API testing suite
- `Dockerfile` - Docker container configuration
- `docker-compose.yml` - Docker orchestration
- `DEPLOYMENT.md` - Detailed deployment guide
- `.env.example` - Environment variables template

## Deployment

For production deployment options (AWS, GCP, Azure, Heroku), see [DEPLOYMENT.md](DEPLOYMENT.md)

### Quick Docker Deployment

```powershell
# Build and run
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

## Development

### Train Models (Optional)

```powershell
python -m src.training.train --data data/dataset.csv --model baseline
```

### Run Tests

```powershell
python test_api.py
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

© 2025 InformX. All rights reserved.
