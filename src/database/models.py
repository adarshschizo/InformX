"""SQLAlchemy models for database tables."""
from sqlalchemy import Column, Integer, String, Float, DateTime, Text, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from .connection import Base


class User(Base):
    """User model for authentication and profile."""
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    name = Column(String(255), nullable=False)
    bio = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationship to analyses
    analyses = relationship("Analysis", back_populates="user", cascade="all, delete-orphan")
    
    def to_dict(self):
        """Convert user to dictionary (excluding password)."""
        return {
            "id": self.id,
            "email": self.email,
            "name": self.name,
            "bio": self.bio,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }


class Analysis(Base):
    """Analysis model for storing fake news detection results."""
    __tablename__ = "analyses"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)  # Nullable for anonymous users
    title = Column(String(500), nullable=False)
    text = Column(Text, nullable=False)
    result = Column(String(50), nullable=False)  # 'real' or 'fake'
    confidence = Column(Float, nullable=False)
    model = Column(String(50), nullable=False)  # 'baseline' or 'transformer'
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
    
    # Relationship to user
    user = relationship("User", back_populates="analyses")
    
    def to_dict(self):
        """Convert analysis to dictionary."""
        return {
            "id": self.id,
            "user_id": self.user_id,
            "title": self.title,
            "text": self.text,
            "result": self.result,
            "confidence": self.confidence,
            "model": self.model,
            "timestamp": self.timestamp.isoformat() if self.timestamp else None
        }
