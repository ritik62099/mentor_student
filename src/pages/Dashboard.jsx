// src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { getDashboardData } from '../services/profileService'; // 👈 New import

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [careerPaths, setCareerPaths] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await getDashboardData();
        setUser(data.user);
        setCareerPaths(data.suggestions);
        setError(null);
      } catch (err) {
        setError('Failed to load dashboard. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Show loading state
  if (loading) {
    return (
      <MainLayout>
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <h2>Loading your career dashboard...</h2>
          <p style={{ color: '#64748b' }}>Analyzing your profile with AI 🤖</p>
        </div>
      </MainLayout>
    );
  }

  // Show error state
  if (error) {
    return (
      <MainLayout>
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <h2 style={{ color: '#ef4444' }}>Oops! {error}</h2>
          <Button onClick={() => window.location.reload()}>
            Retry
          </Button>
        </div>
      </MainLayout>
    );
  }

  // Fallback if no suggestions
  const topPath = careerPaths[0] || {
    id: 'explorer',
    title: 'Career Explorer',
    match: 60,
    description: 'Let’s discover your perfect path together!',
    skillsNeeded: ['Self Assessment', 'Guidance'],
    skillsHave: []
  };

  return (
    <MainLayout>
      <style>{`
        .dashboard-container {
          max-width: 1200px;
          margin: 2rem auto;
          padding: 0 1.5rem;
        }
        .welcome-banner {
          background: linear-gradient(135deg, #e0f2fe 0%, #dbeafe 100%);
          padding: 2rem;
          border-radius: 16px;
          margin-bottom: 2rem;
          text-align: center;
        }
        .welcome-banner h1 {
          font-size: 2rem;
          color: #1e3a8a;
          margin-bottom: 0.5rem;
        }
        .welcome-banner p {
          color: #334155;
          font-size: 1.125rem;
        }
        .section-title {
          font-size: 1.5rem;
          color: #1e293b;
          margin: 2rem 0 1.25rem;
        }
        .career-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }
        .career-card {
          position: relative;
          overflow: hidden;
        }
        .match-badge {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: #dcfce7;
          color: #166534;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-weight: 600;
          font-size: 0.875rem;
        }
        .card-title {
          font-size: 1.25rem;
          color: #1e293b;
          margin: 0.5rem 0;
        }
        .card-desc {
          color: #64748b;
          margin-bottom: 1rem;
          font-size: 0.95rem;
        }
        .skills-section {
          background: white;
          padding: 1.5rem;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          margin-bottom: 2rem;
        }
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          margin-top: 1rem;
        }
        .skill-category h4 {
          font-size: 1.125rem;
          color: #1e3a8a;
          margin-bottom: 0.75rem;
        }
        .skill-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .skill-item {
          padding: 0.25rem 0;
          color: #4b5563;
          display: flex;
          align-items: center;
        }
        .skill-item::before {
          content: "✓";
          color: #10b981;
          margin-right: 0.5rem;
          font-weight: bold;
        }
        .gap-item::before {
          content: "⚠️";
          color: #f59e0b;
        }
        .quick-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }
        @media (max-width: 768px) {
          .quick-actions {
            flex-direction: column;
          }
          .career-cards {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="dashboard-container">
        {/* Welcome Banner */}
        <div className="welcome-banner">
          <h1>👋 Welcome back, {user?.name || 'Student'}!</h1>
          <p>Your AI Career Mentor has analyzed your profile. Here’s your path forward.</p>
        </div>

        {/* Top Recommendation */}
        <h2 className="section-title">🎯 Top Recommendation</h2>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span className="match-badge">{topPath.match}% Match</span>
              <h3 className="card-title">{topPath.title}</h3>
              <p className="card-desc">{topPath.description}</p>
              <Link to={`/roadmap/${topPath.id}`}>
                <Button variant="primary">View Your Roadmap</Button>
              </Link>
            </div>
            <div style={{ fontSize: '4rem', opacity: 0.1, fontWeight: 'bold', color: '#4f46e5' }}>
              AI
            </div>
          </div>
        </Card>

        {/* All Career Paths */}
        {careerPaths.length > 1 && (
          <>
            <h2 className="section-title">🔍 Other Great Fits</h2>
            <div className="career-cards">
              {careerPaths.slice(1).map(path => (
                <Card key={path.id} className="career-card">
                  <span className="match-badge">{path.match}% Match</span>
                  <h3 className="card-title">{path.title}</h3>
                  <p className="card-desc">{path.description}</p>
                  <Link to={`/roadmap/${path.id}`}>
                    <Button variant="outline">View Roadmap</Button>
                  </Link>
                </Card>
              ))}
            </div>
          </>
        )}

        {/* Skill Gap Analysis */}
        <h2 className="section-title">📊 Your Skill Breakdown</h2>
        <div className="skills-section">
          <div className="skills-grid">
            <div className="skill-category">
              <h4>✅ Skills You Have</h4>
              <ul className="skill-list">
                {topPath.skillsHave.map((skill, i) => (
                  <li key={i} className="skill-item">{skill}</li>
                ))}
              </ul>
            </div>
            <div className="skill-category">
              <h4>⚠️ Skills to Learn</h4>
              <ul className="skill-list">
                {topPath.skillsNeeded.map((skill, i) => (
                  <li key={i} className="skill-item gap-item">{skill}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <h2 className="section-title">🚀 Quick Actions</h2>
        <div className="quick-actions">
          <Link to={`/roadmap/${topPath.id}`}>
            <Button variant="primary">Start Learning (30-Day Plan)</Button>
          </Link>
          <Link to="/resources">
            <Button variant="outline">Explore Free Resources</Button>
          </Link>
          <Link to="/profile">
            <Button variant="outline">Update Your Profile</Button>
          </Link>
        </div>
      </div>
    </MainLayout>
  );
}