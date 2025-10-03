// src/pages/Roadmap.jsx
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Button from '../components/ui/Button';

export default function Roadmap() {
  const { role } = useParams(); // e.g., 'data-analyst'
  const [activeTab, setActiveTab] = useState('30');
  const [completedTasks, setCompletedTasks] = useState({});

  // Mock roadmap data (later: fetch from backend)
  const roadmaps = {
    'data-analyst': {
      title: 'Data Analyst Career Roadmap',
      description: 'Become job-ready in 90 days with free resources.',
      timeline: {
        '30': [
          { id: 'da1', topic: 'Learn Excel & Google Sheets', resource: 'https://youtube.com/watch?v=rwbho0CgEAE', duration: '8 hrs' },
          { id: 'da2', topic: 'Basic Statistics', resource: 'https://www.khanacademy.org/math/statistics-probability', duration: '10 hrs' },
          { id: 'da3', topic: 'Intro to Python for Data', resource: 'https://www.freecodecamp.org/learn/data-analysis-with-python/', duration: '12 hrs' }
        ],
        '60': [
          { id: 'da4', topic: 'SQL for Data Analysis', resource: 'https://sqlbolt.com/', duration: '6 hrs' },
          { id: 'da5', topic: 'Data Visualization with Matplotlib/Seaborn', resource: 'https://www.youtube.com/watch?v=DAQNPlVq3qQ', duration: '5 hrs' },
          { id: 'da6', topic: 'Build Your First Project', resource: 'https://www.kaggle.com/learn/data-visualization', duration: '15 hrs' }
        ],
        '90': [
          { id: 'da7', topic: 'Advanced SQL & Pandas', resource: 'https://www.kaggle.com/learn/pandas', duration: '8 hrs' },
          { id: 'da8', topic: 'Create a Portfolio on GitHub', resource: 'https://github.com/', duration: '5 hrs' },
          { id: 'da9', topic: 'Apply for Internships', resource: 'https://internshala.com/', duration: 'Ongoing' }
        ]
      }
    },
    'software-dev': {
      title: 'Software Developer Roadmap',
      description: 'Master full-stack development step by step.',
      timeline: {
        '30': [
          { id: 'sd1', topic: 'HTML, CSS, JavaScript Basics', resource: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/', duration: '20 hrs' },
          { id: 'sd2', topic: 'Git & GitHub', resource: 'https://www.youtube.com/watch?v=RGOj5yH7evk', duration: '4 hrs' }
        ],
        '60': [
          { id: 'sd3', topic: 'React.js Fundamentals', resource: 'https://react.dev/learn/tutorial-tic-tac-toe', duration: '15 hrs' },
          { id: 'sd4', topic: 'Node.js & Express', resource: 'https://www.youtube.com/watch?v=Oe421EPjeBE', duration: '12 hrs' }
        ],
        '90': [
          { id: 'sd5', topic: 'Build 2 Full Projects', resource: 'https://github.com/florinpop17/app-ideas', duration: '30 hrs' },
          { id: 'sd6', topic: 'Prepare for DSA Interviews', resource: 'https://leetcode.com/', duration: 'Ongoing' }
        ]
      }
    }
  };

  const roadmap = roadmaps[role] || roadmaps['data-analyst']; // fallback

  // Load completed tasks from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('completedTasks');
    if (saved) {
      setCompletedTasks(JSON.parse(saved));
    }
  }, []);

  // Save completed tasks to localStorage
  const toggleTask = (taskId) => {
    const newCompleted = { ...completedTasks };
    if (newCompleted[taskId]) {
      delete newCompleted[taskId];
    } else {
      newCompleted[taskId] = true;
    }
    setCompletedTasks(newCompleted);
    localStorage.setItem('completedTasks', JSON.stringify(newCompleted));
  };

  const tasks = roadmap.timeline[activeTab] || [];
  const totalTasks = Object.values(roadmap.timeline).flat().length;
  const completedCount = Object.keys(completedTasks).filter(id => 
    tasks.some(t => t.id === id) || Object.values(roadmap.timeline).flat().some(t => t.id === id)
  ).length;
  const overallProgress = Math.round((completedCount / totalTasks) * 100);

  return (
    <MainLayout>
      <style>{`
        .roadmap-container {
          max-width: 900px;
          margin: 2rem auto;
          padding: 0 1.5rem;
        }
        .roadmap-header {
          text-align: center;
          margin-bottom: 2rem;
        }
        .roadmap-header h1 {
          font-size: 2rem;
          color: #1e3a8a;
          margin-bottom: 0.5rem;
        }
        .roadmap-header p {
          color: #4b5563;
          font-size: 1.125rem;
        }
        .progress-bar-container {
          background: #f1f5f9;
          height: 12px;
          border-radius: 6px;
          margin: 1.5rem 0;
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          background: #4f46e5;
          width: ${overallProgress}%;
          transition: width 0.3s ease;
        }
        .tabs {
          display: flex;
          gap: 1rem;
          margin: 2rem 0;
          justify-content: center;
        }
        .tab-btn {
          padding: 0.5rem 1.5rem;
          border: none;
          background: #e2e8f0;
          color: #4b5563;
          border-radius: 20px;
          cursor: pointer;
          font-weight: 500;
        }
        .tab-btn.active {
          background: #4f46e5;
          color: white;
        }
        .task-list {
          list-style: none;
          padding: 0;
        }
        .task-item {
          display: flex;
          align-items: flex-start;
          padding: 1.25rem;
          background: white;
          border-radius: 12px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.05);
          margin-bottom: 1rem;
        }
        .task-checkbox {
          margin-right: 1rem;
          width: 20px;
          height: 20px;
          cursor: pointer;
        }
        .task-content {
          flex: 1;
        }
        .task-topic {
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 0.25rem;
        }
        .task-meta {
          display: flex;
          gap: 1.5rem;
          color: #64748b;
          font-size: 0.9rem;
        }
        .task-link {
          color: #4f46e5;
          text-decoration: none;
          font-weight: 500;
        }
        .task-link:hover {
          text-decoration: underline;
        }
        .back-link {
          display: inline-block;
          margin-top: 1rem;
          color: #4f46e5;
          text-decoration: none;
          font-weight: 500;
        }
        @media (max-width: 640px) {
          .task-meta {
            flex-direction: column;
            gap: 0.25rem;
          }
        }
      `}</style>

      <div className="roadmap-container">
        <div className="roadmap-header">
          <h1>{roadmap.title}</h1>
          <p>{roadmap.description}</p>
          <div style={{ marginTop: '1rem' }}>
            <strong>Progress:</strong> {completedCount}/{totalTasks} tasks completed
            <div className="progress-bar-container">
              <div className="progress-fill"></div>
            </div>
          </div>
        </div>

        {/* Tabs: 30 / 60 / 90 Days */}
        <div className="tabs">
          {['30', '60', '90'].map(day => (
            <button
              key={day}
              className={`tab-btn ${activeTab === day ? 'active' : ''}`}
              onClick={() => setActiveTab(day)}
            >
              {day} Days
            </button>
          ))}
        </div>

        {/* Task List */}
        <ul className="task-list">
          {tasks.map(task => (
            <li key={task.id} className="task-item">
              <input
                type="checkbox"
                className="task-checkbox"
                checked={!!completedTasks[task.id]}
                onChange={() => toggleTask(task.id)}
              />
              <div className="task-content">
                <div className="task-topic">
                  {completedTasks[task.id] ? (
                    <span style={{ textDecoration: 'line-through', color: '#94a3b8' }}>
                      {task.topic}
                    </span>
                  ) : (
                    task.topic
                  )}
                </div>
                <div className="task-meta">
                  <span>⏱️ {task.duration}</span>
                  <a href={task.resource} target="_blank" rel="noopener noreferrer" className="task-link">
                    📚 View Resource
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <Link to="/dashboard" className="back-link">
          ← Back to Dashboard
        </Link>
      </div>
    </MainLayout>
  );
}