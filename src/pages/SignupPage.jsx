import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { signup } from '../store/slices/authSlice';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function SignupPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    college: "Chitkara University",
    course: "AIML",
    degree: "B.Tech CSE AI & ML",
    year: "3",
    semester: "5",
    password: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCourseChange = (e) => {
    const val = e.target.value;
    const degreeMap = {
      CSE: "B.Tech Computer Science Engineering",
      AIML: "B.Tech CSE AI & ML",
      ECE: "B.Tech Electronics & Communication",
      EEE: "B.Tech Electrical & Electronics",
      MECHANICAL: "B.Tech Mechanical Engineering",
      CIVIL: "B.Tech Civil Engineering",
      IT: "B.Tech Information Technology",
      DS: "B.Tech AI & Data Science"
    };

    setFormData({
      ...formData,
      course: val,
      degree: degreeMap[val] || val
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const { name, email, phone, age, password, confirmPassword } = formData;

    if (!name.trim() || !email.trim() || !phone.trim() || !age || !password || !confirmPassword) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone.trim())) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    if (Number(age) < 16 || Number(age) > 60) {
      setError("Please enter a valid age.");
      return;
    }

    const passwordPattern = /^(?=.*[A-Z])(?=.*\d).{6,}$/;
    if (!passwordPattern.test(password)) {
      setError("Password must be at least 6 characters and contain at least 1 uppercase letter and 1 digit.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Dispatch Redux signup
    dispatch(signup(formData));
    setSuccess("Account successfully created! Redirecting to Dashboard...");

    setTimeout(() => {
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="auth-container">
      <div className="auth-card" style={{ maxWidth: 560 }}>
        <div className="auth-header">
          <Link to="/" className="brand-logo" style={{ justifyContent: 'center', marginBottom: 12 }}>
            <span className="brand-logo-icon">✦</span>
            <span style={{ color: 'var(--text-heading)' }}>FuturePath</span>
          </Link>
          <h2>Create Student Account</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            Set up your academic profile to generate personalized career insights.
          </p>
        </div>

        {error && (
          <div style={{
            background: 'var(--color-danger-bg)',
            color: 'var(--color-danger)',
            padding: '10px 14px',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.85rem',
            marginBottom: 16,
            fontWeight: 500
          }}>
            {error}
          </div>
        )}

        {success && (
          <div style={{
            background: 'var(--color-success-bg)',
            color: 'var(--color-success)',
            padding: '10px 14px',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.85rem',
            marginBottom: 16,
            fontWeight: 500
          }}>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                className="form-input"
                placeholder="e.g. Arshiya Sablok"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder="name@college.edu"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 14 }}>
            <div className="form-group">
              <label>Phone Number (10 digits) *</label>
              <input
                type="tel"
                name="phone"
                className="form-input"
                placeholder="9876543210"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Age *</label>
              <input
                type="number"
                name="age"
                className="form-input"
                placeholder="21"
                min="16"
                max="60"
                value={formData.age}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>College / University Name</label>
            <input
              type="text"
              name="college"
              className="form-input"
              placeholder="e.g. Chitkara University"
              value={formData.college}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 14 }}>
            <div className="form-group">
              <label>Degree / Stream *</label>
              <select
                name="course"
                className="form-input"
                value={formData.course}
                onChange={handleCourseChange}
                required
              >
                <option value="CSE">Computer Science (CSE)</option>
                <option value="AIML">AI & Machine Learning (AIML)</option>
                <option value="DS">Data Science (DS)</option>
                <option value="IT">Information Technology (IT)</option>
                <option value="ECE">Electronics & Communication (ECE)</option>
                <option value="EEE">Electrical & Electronics (EEE)</option>
                <option value="MECHANICAL">Mechanical Engineering</option>
                <option value="CIVIL">Civil Engineering</option>
              </select>
            </div>

            <div className="form-group">
              <label>Current Year *</label>
              <select
                name="year"
                className="form-input"
                value={formData.year}
                onChange={handleChange}
                required
              >
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div className="form-group">
              <label>Password *</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className="form-input"
                  placeholder="Min 6 chars, 1 uppercase, 1 num"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: 10,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)'
                  }}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label>Confirm Password *</label>
              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                className="form-input"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '12px', marginTop: 10 }}
          >
            Create My FuturePath Account <ArrowRight size={16} />
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--text-heading)', fontWeight: 700 }}>
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
