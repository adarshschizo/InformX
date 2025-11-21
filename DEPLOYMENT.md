# InformX Deployment Guide

This guide covers different deployment options for InformX.

## Table of Contents
1. [Local Development](#local-development)
2. [Docker Deployment](#docker-deployment)
3. [Production Deployment](#production-deployment)
4. [Cloud Deployment](#cloud-deployment)

---

## Local Development

### Prerequisites
- Python 3.12 or higher
- pip package manager

### Steps

1. **Clone the repository**
   ```powershell
   git clone <repository-url>
   cd NEWSDECK
   ```

2. **Create virtual environment (recommended)**
   ```powershell
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   ```

3. **Install dependencies**
   ```powershell
   pip install -r requirements.txt
   ```

4. **Set up environment variables**
   ```powershell
   Copy-Item .env.example .env
   # Edit .env with your settings
   ```

5. **Run the application**
   ```powershell
   .\run.ps1
   ```
   Or manually:
   ```powershell
   uvicorn src.inference.api:app --reload
   ```

6. **Access the application**
   - Web Interface: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

---

## Docker Deployment

### Prerequisites
- Docker Desktop installed
- Docker Compose (included with Docker Desktop)

### Quick Start

1. **Build and run with Docker Compose**
   ```powershell
   docker-compose up --build
   ```

2. **Run in detached mode**
   ```powershell
   docker-compose up -d
   ```

3. **View logs**
   ```powershell
   docker-compose logs -f
   ```

4. **Stop the application**
   ```powershell
   docker-compose down
   ```

### Docker Commands

**Build image only:**
```powershell
docker build -t informx:latest .
```

**Run container:**
```powershell
docker run -p 8000:8000 -v ${PWD}/data:/app/data informx:latest
```

**Access container shell:**
```powershell
docker exec -it informx-app bash
```

---

## Production Deployment

### Preparation

1. **Update environment variables**
   - Generate a strong SECRET_KEY
   - Set DEBUG=False
   - Configure production database

2. **Set up HTTPS/SSL**
   - Use a reverse proxy (Nginx, Caddy)
   - Obtain SSL certificates (Let's Encrypt)

3. **Configure CORS**
   - Update allowed origins in the API

### Using Nginx as Reverse Proxy

**nginx.conf example:**
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Using Gunicorn (Production WSGI)

```powershell
pip install gunicorn
gunicorn -w 4 -k uvicorn.workers.UvicornWorker src.inference.api:app
```

---

## Cloud Deployment

### AWS EC2

1. Launch an EC2 instance (Ubuntu 22.04 recommended)
2. SSH into the instance
3. Install Docker:
   ```bash
   sudo apt update
   sudo apt install docker.io docker-compose -y
   sudo systemctl start docker
   sudo systemctl enable docker
   ```
4. Clone repository and run:
   ```bash
   git clone <repo-url>
   cd NEWSDECK
   sudo docker-compose up -d
   ```

### Google Cloud Platform (Cloud Run)

1. Install Google Cloud SDK
2. Build and push image:
   ```powershell
   gcloud builds submit --tag gcr.io/PROJECT_ID/informx
   ```
3. Deploy to Cloud Run:
   ```powershell
   gcloud run deploy informx --image gcr.io/PROJECT_ID/informx --platform managed
   ```

### Heroku

1. Install Heroku CLI
2. Create Procfile:
   ```
   web: uvicorn src.inference.api:app --host 0.0.0.0 --port $PORT
   ```
3. Deploy:
   ```powershell
   heroku create informx-app
   git push heroku main
   ```

### Azure Container Instances

```powershell
az container create \
  --resource-group myResourceGroup \
  --name informx \
  --image yourdockerhub/informx:latest \
  --ports 8000 \
  --dns-name-label informx-app
```

---

## Database Configuration

### PostgreSQL (Production)

1. Install PostgreSQL
2. Create database:
   ```sql
   CREATE DATABASE informx;
   CREATE USER informx_user WITH PASSWORD 'your_password';
   GRANT ALL PRIVILEGES ON DATABASE informx TO informx_user;
   ```
3. Update .env:
   ```
   DATABASE_URL=postgresql://informx_user:your_password@localhost/informx
   ```
4. Install driver:
   ```powershell
   pip install psycopg2-binary
   ```

---

## Monitoring & Maintenance

### Health Check
```powershell
curl http://localhost:8000/health
```

### View Logs
```powershell
# Docker
docker-compose logs -f

# Local
# Check console output
```

### Backup Database
```powershell
# SQLite
Copy-Item informx.db informx.db.backup

# PostgreSQL
pg_dump informx > backup.sql
```

---

## Security Checklist

- [ ] Strong SECRET_KEY in production
- [ ] HTTPS/SSL configured
- [ ] CORS properly configured
- [ ] Database credentials secured
- [ ] Regular backups scheduled
- [ ] Firewall configured
- [ ] Rate limiting enabled
- [ ] Security headers configured
- [ ] Dependencies updated regularly

---

## Troubleshooting

### Port Already in Use
```powershell
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

### Database Connection Issues
- Check DATABASE_URL in .env
- Verify database is running
- Check network connectivity

### Docker Issues
```powershell
# Rebuild without cache
docker-compose build --no-cache

# Remove all containers and volumes
docker-compose down -v
```

---

## Support

For issues and questions:
- Email: support@informx.ai
- GitHub Issues: <repository-url>/issues
