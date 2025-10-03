import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { login } from '../services/authService'; // 👈 Updated import

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password); // 👈 Async call to backend
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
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
        .links {
          text-align: center;
          margin-top: 1.5rem;
          color: #64748b;
        }
        .links a {
          color: #4f46e5;
          text-decoration: none;
          margin: 0 0.5rem;
        }
      `}</style>

      <div className="auth-container">
        <div className="auth-card">
          <h1 className="auth-title">Login to Your Account</h1>

          {error && <div className="error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <Input
              label="Email"
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
            <Input
              label="Password"
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
            <Button type="submit" variant="primary" style={{ width: '100%' }}>
              Login
            </Button>
          </form>

          <div className="links">
            <Link to="/signup">Create an account</Link> • 
            <Link to="/forgot-password">Forgot password?</Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}