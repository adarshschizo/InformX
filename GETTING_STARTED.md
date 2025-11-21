# Getting Started with InformX

Welcome to InformX! This guide will help you get the application running in minutes.

## 📋 Prerequisites

- **Python 3.12+** ([Download](https://www.python.org/downloads/))
- **pip** (comes with Python)
- **Docker Desktop** (optional, for containerized deployment)

## 🚀 Quick Start (3 Methods)

### Method 1: PowerShell Script (Recommended for Windows)

The easiest way to get started:

```powershell
.\run.ps1
```

That's it! The script will:
- Check Python installation
- Install dependencies if needed
- Start the server
- Show you where to access the app

### Method 2: Manual Installation

If you prefer to set things up manually:

1. **Install dependencies:**
   ```powershell
   pip install -r requirements.txt
   ```

2. **Set up environment:**
   ```powershell
   Copy-Item .env.example .env
   ```
   
3. **Run the server:**
   ```powershell
   uvicorn src.inference.api:app --reload
   ```

4. **Open your browser:**
   - Application: http://localhost:8000
   - API Docs: http://localhost:8000/docs

### Method 3: Docker (Production-like Environment)

For a containerized setup:

```powershell
docker-compose up --build
```

Access at http://localhost:8000

## 🧪 Testing Your Installation

Once the server is running, test it:

```powershell
# In a new terminal window
python test_api.py
```

You should see all tests passing ✓

## 📱 Using the Application

### 1. Create an Account
- Click "Sign Up" on the homepage
- Enter your details
- You'll be automatically logged in

### 2. Analyze News
- Paste a news article title and text
- Select a model (Baseline or Transformer)
- Click "Analyze"
- View results with confidence score

### 3. View History
- Click "History" in the navigation
- See all your past analyses
- Filter by result or model
- Search through your history

### 4. Export Reports
- Go to History page
- Click "Export" button
- Choose JSON or PDF format
- Download your analysis report

## 🎯 First-Time Setup Checklist

- [ ] Python 3.12+ installed
- [ ] Dependencies installed (`pip install -r requirements.txt`)
- [ ] `.env` file created (copy from `.env.example`)
- [ ] Server running (`uvicorn` or `run.ps1`)
- [ ] Accessed http://localhost:8000
- [ ] Created an account
- [ ] Tested a prediction
- [ ] Ran test suite (`python test_api.py`)

## 🔧 Common Issues & Solutions

### Issue: "Python not found"
**Solution:** Install Python 3.12+ from [python.org](https://www.python.org/downloads/)

### Issue: "uvicorn not found"
**Solution:** Make sure dependencies are installed:
```powershell
pip install -r requirements.txt
```

### Issue: "Port 8000 already in use"
**Solution:** Kill the process using port 8000:
```powershell
# Find process
netstat -ano | findstr :8000

# Kill it (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Issue: "Module not found"
**Solution:** You're likely not in the project directory:
```powershell
cd C:\Users\rajad\OneDrive\Desktop\NEWSDECK
```

## 📚 Next Steps

Once you're up and running:

1. **Explore the API**
   - Visit http://localhost:8000/docs
   - Try out different endpoints
   - See request/response formats

2. **Train Custom Models** (Optional)
   - Add your dataset to `data/`
   - Run training: `python -m src.training.train --data data/dataset.csv`

3. **Customize Settings**
   - Edit `.env` for configuration
   - Change JWT expiration time
   - Update security settings

4. **Deploy to Production**
   - See `DEPLOYMENT.md` for options
   - AWS, GCP, Azure, Heroku guides included

## 🆘 Getting Help

- **Email:** support@informx.ai
- **Issues:** Check the GitHub repository
- **Documentation:** See `README.md` and `DEPLOYMENT.md`

## 🎉 You're All Set!

InformX is now running on your machine. Start detecting fake news!

**Pro Tip:** Keep the terminal window open while using the app. You'll see real-time logs of API requests and responses.

---

Happy detecting! 🔍✨
