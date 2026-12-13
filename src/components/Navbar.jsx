import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, LogIn } from 'lucide-react';
import { useSelector } from 'react-redux';

export default function Navbar() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <header className="landing-navbar">
      <Link to="/" className="brand-logo">
        <span className="brand-logo-icon">✦</span>
        FuturePath
      </Link>

      <nav className="nav-links">
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#about">About</a>
        {isAuthenticated && (
          <Link to="/dashboard" style={{ color: '#ede9fe', fontWeight: 600 }}>
            Dashboard
          </Link>
        )}
      </nav>

      <div className="nav-auth-actions">
        {isAuthenticated ? (
          <Link to="/dashboard" className="btn btn-primary">
            Go to Dashboard <ArrowRight size={16} />
          </Link>
        ) : (
          <>
            <Link to="/login" className="btn btn-secondary" style={{ color: '#6d28d9', borderColor: '#ddd6fe' }}>
              <LogIn size={15} /> Login
            </Link>
            <Link to="/signup" className="btn btn-primary">
              Get Started <ArrowRight size={15} />
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
