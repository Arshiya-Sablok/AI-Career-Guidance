import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Compass, BarChart3, Map, Briefcase, ArrowRight, CheckCircle } from 'lucide-react';

export default function LandingPage() {
  return (
    <div style={{ backgroundColor: 'var(--bg-primary)', minHeight: '100vh' }}>
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section className="landing-hero" id="home">
          <div className="hero-content">
            <div className="hero-badge">
              <span style={{ color: 'var(--color-warning)' }}>✦</span> AI-Powered Career Guidance
            </div>

            <h1 className="hero-title">
              Build Your Career
              <span>With Confidence.</span>
            </h1>

            <p className="hero-desc">
              Discover the right skills, explore career opportunities, identify your skill gaps,
              and follow a personalized roadmap to become job-ready.
            </p>

            <div className="hero-ctas">
              <Link to="/signup" className="btn btn-primary" style={{ padding: '14px 28px', fontSize: '1rem' }}>
                Start Your Journey <ArrowRight size={18} />
              </Link>
              <a href="#features" className="btn btn-secondary" style={{ padding: '14px 24px', fontSize: '1rem' }}>
                Explore Features
              </a>
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-card-header">
              <span>Career Progress</span>
              <span className="status">● Active</span>
            </div>

            <h3>AI / ML Engineer</h3>

            <div className="progress-info">
              <span>Career Readiness</span>
              <strong>78%</strong>
            </div>

            <div className="progress-track">
              <div className="progress-bar-fill" style={{ width: '78%' }} />
            </div>

            <div className="hero-stats">
              <div>
                <strong>12</strong>
                <span>Skills</span>
              </div>
              <div>
                <strong>8</strong>
                <span>Projects</span>
              </div>
              <div>
                <strong>4</strong>
                <span>Courses</span>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="section-wrapper" id="features">
          <div className="section-heading">
            <span className="section-label">WHAT WE OFFER</span>
            <h2>Everything You Need To Become Job-Ready</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              One integrated platform to benchmark your skills, close knowledge gaps, and achieve your professional ambitions.
            </p>
          </div>

          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <Compass size={24} />
              </div>
              <h3>Career Guidance</h3>
              <p>Explore high-growth career opportunities directly aligned with your college engineering discipline and passions.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <BarChart3 size={24} />
              </div>
              <h3>Skill Gap Analysis</h3>
              <p>Pinpoint exactly where your syllabus ends and industry expectations begin with actionable technical benchmarking.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <Map size={24} />
              </div>
              <h3>Personalized Roadmap</h3>
              <p>Follow a structured, phased curriculum mapped to milestone checkpoints designed around your target career.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <Briefcase size={24} />
              </div>
              <h3>Job Opportunities</h3>
              <p>Discover internships, curated courses, and early career entry points matching your verified assessment scores.</p>
            </div>
          </div>
        </section>

        {/* ABOUT / JOURNEY SECTION */}
        <section className="section-wrapper" id="about" style={{ borderTop: '1px solid var(--border-light)' }}>
          <div className="section-heading">
            <span className="section-label">YOUR CAREER JOURNEY</span>
            <h2>From College Student To Job-Ready Professional</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Our 4-stage systematic career transformation methodology.
            </p>
          </div>

          <div className="journey-steps">
            <div className="journey-step">
              <span className="step-number">01</span>
              <h3>Assess</h3>
              <p>Take interactive Aptitude and Stream-specific Technical tests with instant evaluation.</p>
            </div>

            <div className="journey-step">
              <span className="step-number">02</span>
              <h3>Discover</h3>
              <p>Explore relevant career titles, industry salary benchmarks, and prerequisite competencies.</p>
            </div>

            <div className="journey-step">
              <span className="step-number">03</span>
              <h3>Improve</h3>
              <p>Close crucial gaps with curated courses, problem sets, and practical capstone projects.</p>
            </div>

            <div className="journey-step">
              <span className="step-number">04</span>
              <h3>Achieve</h3>
              <p>Generate industry-ready resumes and apply for high-value internships and placement roles.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 12 }}>
          <span className="brand-logo-icon">✦</span>
          <span style={{ fontSize: '1.4rem', fontWeight: 700, fontFamily: 'Playfair Display, Georgia, serif' }}>
            FuturePath
          </span>
        </div>
        <p style={{ color: '#d8c5b2', fontSize: '0.9rem' }}>
          Helping students transform their college education into successful, fulfilling careers.
        </p>
        <p className="copyright">
          © {new Date().getFullYear()} FuturePath. All rights reserved. Built with React & Redux Toolkit.
        </p>
      </footer>
    </div>
  );
}
