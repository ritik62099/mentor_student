// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Button from '../components/ui/Button';

export default function Home() {
  return (
    <MainLayout>
      <style>{`
        .hero {
          padding: 4rem 1.5rem;
          text-align: center;
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
          margin-bottom: 3rem;
        }
        .hero h1 {
          font-size: 2.5rem;
          font-weight: 800;
          color: #1e3a8a;
          margin-bottom: 1rem;
          line-height: 1.2;
        }
        .hero p {
          font-size: 1.25rem;
          color: #334155;
          max-width: 700px;
          margin: 0 auto 2.5rem;
          line-height: 1.6;
        }
        .features {
          padding: 0 1.5rem 3rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }
        .feature-card {
          background: white;
          padding: 1.5rem;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          text-align: center;
          transition: transform 0.3s ease;
        }
        .feature-card:hover {
          transform: translateY(-8px);
        }
        .feature-icon {
          width: 60px;
          height: 60px;
          background: #dbeafe;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.25rem;
          color: #2563eb;
          font-size: 1.5rem;
          font-weight: bold;
        }
        .feature-card h3 {
          font-size: 1.25rem;
          color: #1e293b;
          margin-bottom: 0.75rem;
        }
        .feature-card p {
          font-size: 1rem;
          color: #64748b;
          line-height: 1.6;
        }
        .cta-section {
          text-align: center;
          padding: 2rem 1.5rem;
          background: #f8fafc;
          margin: 2rem 0;
          border-radius: 16px;
        }
        .cta-section h2 {
          font-size: 1.875rem;
          color: #0f172a;
          margin-bottom: 1.5rem;
        }
        .btn-get-started {
          padding: 0.75rem 2rem;
          font-size: 1.125rem;
        }
        @media (max-width: 640px) {
          .hero h1 {
            font-size: 2rem;
          }
          .hero p {
            font-size: 1.1rem;
          }
        }
      `}</style>

      {/* Hero Section */}
      <section className="hero">
        <h1>Confused About Your Career?</h1>
        <p>
          Let AI analyze your skills, interests, and projects — and give you a clear, free roadmap to your dream career or higher studies.
        </p>
        <Link to="/onboarding">
          <Button variant="primary">Get Started — It's Free!</Button>
        </Link>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2 style={{ textAlign: 'center', fontSize: '2rem', color: '#1e293b', marginBottom: '2rem' }}>
          How It Works
        </h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">1</div>
            <h3>Tell Us About Yourself</h3>
            <p>Share your skills, interests, education, and projects in a simple form.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">2</div>
            <h3>AI Analyzes Your Profile</h3>
            <p>Our smart engine matches you with the best career paths and courses.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">3</div>
            <h3>Follow Your Personal Roadmap</h3>
            <p>Get a step-by-step plan with free resources to reach your goal.</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta-section">
        <h2>Ready to Find Your Path?</h2>
        <Link to="/onboarding">
          <Button variant="primary" className="btn-get-started">
            Start Your Journey Now
          </Button>
        </Link>
        <p style={{ marginTop: '1rem', color: '#64748b', fontSize: '0.95rem' }}>
          No signup required • 100% free • Built for Indian students
        </p>
      </section>
    </MainLayout>
  );
}