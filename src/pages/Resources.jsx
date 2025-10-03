import { useState, useEffect } from 'react';
import MainLayout from '../components/layout/MainLayout';
import Card from '../components/ui/Card';

export default function Resources() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('All');
  const [selectedCareer, setSelectedCareer] = useState('All');
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch AI recommendations
  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/resources/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: searchTerm || 'free learning resources for Indian students',
          skill: selectedSkill === 'All' ? '' : selectedSkill,
          career: selectedCareer === 'All' ? '' : selectedCareer
        })
      });

      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setResources(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Fetch error:', err);
      setResources([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch on mount (default query)
  useEffect(() => {
    fetchRecommendations();
  }, []);

  // Fetch when filters or search change
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm.trim() || selectedSkill !== 'All' || selectedCareer !== 'All') {
        fetchRecommendations();
      }
    }, 400); // debounce

    return () => clearTimeout(timer);
  }, [searchTerm, selectedSkill, selectedCareer]);

  // Extract unique filters from AI results
  const allSkills = ['All', ...new Set(resources.flatMap(r => r.skills || []))];
  const allCareers = ['All', ...new Set(resources.flatMap(r => r.careers || []))];

  return (
    <MainLayout>
      <style>{`
        .resources-container {
          max-width: 1200px;
          margin: 2rem auto;
          padding: 0 1.5rem;
        }
        .page-header {
          text-align: center;
          margin-bottom: 2rem;
        }
        .page-header h1 {
          font-size: 2rem;
          color: #1e3a8a;
          margin-bottom: 0.5rem;
        }
        .filters {
          background: white;
          padding: 1.5rem;
          border-radius: 16px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          margin-bottom: 2rem;
        }
        .filter-row {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 1rem;
        }
        .filter-group {
          flex: 1;
          min-width: 200px;
        }
        .filter-label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: #1f2937;
        }
        .filter-input,
        .filter-select {
          width: 100%;
          padding: 0.5rem;
          border: 1px solid #d1d5db;
          border-radius: 0.375rem;
          font-size: 1rem;
        }
        .resources-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
        }
        .resource-card {
          position: relative;
          padding: 1.25rem !important;
        }
        .resource-title {
          font-size: 1.125rem;
          color: #1e293b;
          margin-bottom: 0.5rem;
        }
        .resource-platform {
          color: #4f46e5;
          font-weight: 600;
          margin-bottom: 0.5rem;
          display: block;
        }
        .resource-meta {
          display: flex;
          justify-content: space-between;
          color: #64748b;
          font-size: 0.875rem;
          margin: 0.5rem 0;
        }
        .resource-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 0.75rem;
        }
        .skill-tag {
          background: #f1f5f9;
          color: #334155;
          padding: 0.25rem 0.5rem;
          border-radius: 12px;
          font-size: 0.75rem;
        }
        .resource-link {
          display: inline-block;
          margin-top: 0.75rem;
          color: #4f46e5;
          text-decoration: none;
          font-weight: 500;
        }
        .resource-link:hover {
          text-decoration: underline;
        }
        .no-results {
          text-align: center;
          color: #64748b;
          font-size: 1.125rem;
          grid-column: 1 / -1;
        }
        .loading {
          text-align: center;
          grid-column: 1 / -1;
          font-size: 1.25rem;
          color: #4f46e5;
        }
        @media (max-width: 768px) {
          .filter-row {
            flex-direction: column;
          }
        }
      `}</style>

      <div className="resources-container">
        <div className="page-header">
          <h1>📚 Free Learning Resources</h1>
          <p>AI-recommended free courses, videos & playlists for Indian students</p>
        </div>

        {/* Filters */}
        <div className="filters">
          <div className="filter-row">
            <div className="filter-group">
              <label className="filter-label">Search</label>
              <input
                type="text"
                className="filter-input"
                placeholder="e.g., DSA, Python, Data Analyst"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="filter-group">
              <label className="filter-label">Filter by Skill</label>
              <select
                className="filter-select"
                value={selectedSkill}
                onChange={(e) => setSelectedSkill(e.target.value)}
              >
                {allSkills.map(skill => (
                  <option key={skill} value={skill}>{skill}</option>
                ))}
              </select>
            </div>
            <div className="filter-group">
              <label className="filter-label">Filter by Career</label>
              <select
                className="filter-select"
                value={selectedCareer}
                onChange={(e) => setSelectedCareer(e.target.value)}
              >
                {allCareers.map(career => (
                  <option key={career} value={career}>{career}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="resources-grid">
          {loading ? (
            <div className="loading">🧠 Fetching AI recommendations...</div>
          ) : resources.length > 0 ? (
            resources.map(resource => (
              <Card key={resource.id || Math.random()} className="resource-card">
                <h3 className="resource-title">{resource.title}</h3>
                <span className="resource-platform">{resource.platform}</span>
                <div className="resource-meta">
                  <span>⏱️ {resource.duration}</span>
                  <span>🔖 {resource.type}</span>
                </div>
                <div className="resource-skills">
                  {(resource.skills || []).slice(0, 3).map(skill => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                  {(resource.skills || []).length > 3 && (
                    <span className="skill-tag">+{(resource.skills || []).length - 3}</span>
                  )}
                </div>
                <a
                  href={resource.link?.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resource-link"
                >
                  ➡️ Open Resource
                </a>
              </Card>
            ))
          ) : (
            <div className="no-results">
              No resources found. Try a different search!
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}