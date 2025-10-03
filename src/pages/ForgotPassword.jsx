// src/pages/ForgotPassword.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
// ✅ सही इम्पोर्ट
import { forgotPassword } from '../services/authService';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      // ✅ सीधे forgotPassword फंक्शन कॉल करें
      await forgotPassword(email);
      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Request failed');
    }
  };

  return (
    <MainLayout>
      <style>{`
        .auth-container {
          max-width: 450px;
          margin: 3rem auto;
          padding: 0 1.5rem;
        }
        .auth-card {
          background: white;
          padding: 2.5rem;
          border-radius: 16px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }
        .auth-title {
          text-align: center;
          font-size: 1.875rem;
          color: #1e3a8a;
          margin-bottom: 1.5rem;
        }
        .error {
          color: #ef4444;
          background: #fee;
          padding: 0.75rem;
          border-radius: 8px;
          margin-bottom: 1.5rem;
        }
        .success {
          color: #16a34a;
          background: #ecfdf5;
          padding: 0.75rem;
          border-radius: 8px;
          margin-bottom: 1.5rem;
        }
        .links {
          text-align: center;
          margin-top: 1.5rem;
          color: #64748b;
        }
        .links a {
          color: #4f46e5;
          text-decoration: none;
        }
      `}</style>

      <div className="auth-container">
        <div className="auth-card">
          <h1 className="auth-title">Forgot Password?</h1>

          {error && <div className="error">{error}</div>}
          {success && (
            <div className="success">
              If your email is registered, you'll receive a password reset link shortly.
            </div>
          )}

          {!success && (
            <form onSubmit={handleSubmit}>
              <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '1.5rem' }}>
                Enter your email and we'll send you a reset link.
              </p>
              <Input
                label="Email"
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
              <Button type="submit" variant="primary" style={{ width: '100%' }}>
                Send Reset Link
              </Button>
            </form>
          )}

          <div className="links">
            <Link to="/login">← Back to Login</Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}