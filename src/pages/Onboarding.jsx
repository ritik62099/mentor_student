// src/pages/Onboarding.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export default function Onboarding() {
  const navigate = useNavigate();

  // Form state
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    education: '12th', // default
    stream: 'Science',
    interests: [],
    skills: [],
    newSkill: '',
    projects: '',
    resume: null,
  });

  const interestsList = ['Coding', 'Design', 'Business', 'Research', 'Teaching', 'Writing', 'Marketing', 'Data'];
  const educationLevels = ['10th', '12th', 'Graduate', 'Post Graduate'];
  const streams = ['Science', 'Commerce', 'Arts', 'Engineering', 'Other'];

  // --- Handlers ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const toggleInterest = (interest) => {
    if (formData.interests.includes(interest)) {
      setFormData({
        ...formData,
        interests: formData.interests.filter(i => i !== interest)
      });
    } else {
      setFormData({
        ...formData,
        interests: [...formData.interests, interest]
      });
    }
  };

  const addSkill = () => {
    if (formData.newSkill.trim() && !formData.skills.includes(formData.newSkill.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, formData.newSkill.trim()],
        newSkill: ''
      });
    }
  };

  const removeSkill = (skillToRemove) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(skill => skill !== skillToRemove)
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setFormData({ ...formData, resume: file });
    } else {
      alert('Please upload a PDF file.');
    }
  };

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    console.log('Final Form Data:', formData);
    // Later: send to backend
    alert('Profile created! Redirecting to Dashboard...');
    navigate('/dashboard');
  };

  // --- Render Step ---
  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="onboarding-step">
            <h2>Basic Information</h2>
            <Input
              label="Full Name"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="e.g., Priya Sharma"
            />
            <Input
              label="Email"
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="you@example.com"
            />
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="education" className="input-label">Education Level</label>
                <select
                  id="education"
                  name="education"
                  value={formData.education}
                  onChange={handleInputChange}
                  className="select-field"
                >
                  {educationLevels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="stream" className="input-label">Stream / Field</label>
                <select
                  id="stream"
                  name="stream"
                  value={formData.stream}
                  onChange={handleInputChange}
                  className="select-field"
                >
                  {streams.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="onboarding-step">
            <h2>Your Interests</h2>
            <p className="step-desc">Select all that excite you!</p>
            <div className="interests-grid">
              {interestsList.map(interest => (
                <button
                  key={interest}
                  type="button"
                  className={`interest-tag ${formData.interests.includes(interest) ? 'selected' : ''}`}
                  onClick={() => toggleInterest(interest)}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="onboarding-step">
            <h2>Your Skills</h2>
            <p className="step-desc">Add technical or soft skills you know</p>
            
            <div className="skill-input-group">
              <input
                type="text"
                value={formData.newSkill}
                onChange={(e) => setFormData({ ...formData, newSkill: e.target.value })}
                placeholder="e.g., Python, Communication"
                className="input-field"
                onKeyPress={(e) => e.key === 'Enter' && addSkill()}
              />
              <Button type="button" onClick={addSkill} variant="outline">Add</Button>
            </div>

            {formData.skills.length > 0 && (
              <div className="skills-preview">
                {formData.skills.map(skill => (
                  <span key={skill} className="skill-chip">
                    {skill}
                    <button type="button" onClick={() => removeSkill(skill)} className="remove-skill">
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        );

      case 4:
        return (
          <div className="onboarding-step">
            <h2>Upload Resume (Optional)</h2>
            <p className="step-desc">PDF only (max 5MB). We’ll extract your projects & experience.</p>
            
            <div className="upload-area">
              <label htmlFor="resume-upload" className="upload-label">
                {formData.resume ? `✅ ${formData.resume.name}` : '📁 Click to upload your resume (PDF)'}
              </label>
              <input
                id="resume-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="file-input"
              />
            </div>

            <p className="note">Don’t have a resume? No problem! You can skip this.</p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <MainLayout>
      <style>{`
        .onboarding-container {
          max-width: 700px;
          margin: 2rem auto;
          padding: 0 1.5rem;
        }
        .onboarding-header {
          text-align: center;
          margin-bottom: 2rem;
        }
        .onboarding-header h1 {
          font-size: 1.875rem;
          color: #1e3a8a;
          margin-bottom: 0.5rem;
        }
        .progress-bar {
          display: flex;
          justify-content: space-between;
          position: relative;
          margin-bottom: 2rem;
          max-width: 400px;
          margin-left: auto;
          margin-right: auto;
        }
        .progress-bar::before {
          content: '';
          position: absolute;
          top: 12px;
          left: 0;
          right: 0;
          height: 4px;
          background: #e2e8f0;
          z-index: 1;
        }
        .progress-fill {
          position: absolute;
          top: 12px;
          left: 0;
          height: 4px;
          background: #4f46e5;
          z-index: 2;
          transition: width 0.3s ease;
        }
        .step-indicator {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #cbd5e1;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 0.75rem;
          font-weight: bold;
          position: relative;
          z-index: 3;
        }
        .step-indicator.active {
          background: #4f46e5;
        }
        .onboarding-step {
          background: white;
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }
        .onboarding-step h2 {
          font-size: 1.5rem;
          color: #1e293b;
          margin-bottom: 1.25rem;
          text-align: center;
        }
        .step-desc {
          text-align: center;
          color: #64748b;
          margin-bottom: 1.5rem;
        }
        .form-row {
          display: flex;
          gap: 1rem;
        }
        .form-group {
          flex: 1;
        }
        .input-label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: #1f2937;
        }
        .select-field {
          width: 100%;
          padding: 0.5rem;
          border: 1px solid #d1d5db;
          border-radius: 0.375rem;
          font-size: 1rem;
          background: white;
        }
        .interests-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          justify-content: center;
        }
        .interest-tag {
          padding: 0.5rem 1rem;
          border: 1px solid #d1d5db;
          border-radius: 20px;
          background: white;
          color: #334155;
          cursor: pointer;
          transition: all 0.2s;
        }
        .interest-tag.selected {
          background: #dbeafe;
          border-color: #4f46e5;
          color: #2563eb;
        }
        .skill-input-group {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }
        .skills-preview {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .skill-chip {
          display: flex;
          align-items: center;
          background: #f1f5f9;
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.9rem;
        }
        .remove-skill {
          margin-left: 0.5rem;
          background: none;
          border: none;
          color: #ef4444;
          cursor: pointer;
          font-weight: bold;
        }
        .upload-area {
          border: 2px dashed #cbd5e1;
          border-radius: 12px;
          padding: 2rem;
          text-align: center;
          margin-bottom: 1rem;
        }
        .upload-label {
          display: block;
          cursor: pointer;
          color: #4f46e5;
          font-weight: 500;
        }
        .file-input {
          display: none;
        }
        .note {
          text-align: center;
          color: #94a3b8;
          font-size: 0.875rem;
        }
        .nav-buttons {
          display: flex;
          justify-content: space-between;
          margin-top: 2rem;
        }
        @media (max-width: 640px) {
          .form-row {
            flex-direction: column;
            gap: 1rem;
          }
          .skill-input-group {
            flex-direction: column;
          }
        }
      `}</style>

      <div className="onboarding-container">
        <div className="onboarding-header">
          <h1>Let’s Build Your Career Profile</h1>
          <p>Just 4 quick steps — takes less than 5 minutes!</p>
        </div>

        {/* Progress Bar */}
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${(step - 1) * 33.33}%` }}></div>
          {[1, 2, 3, 4].map(i => (
            <div key={i} className={`step-indicator ${i <= step ? 'active' : ''}`}>
              {i}
            </div>
          ))}
        </div>

        {/* Step Content */}
        {renderStep()}

        {/* Navigation Buttons */}
        <div className="nav-buttons">
          {step > 1 && (
            <Button variant="outline" onClick={prevStep}>
              ← Back
            </Button>
          )}
          {step < 4 ? (
            <Button onClick={nextStep}>
              Next Step →
            </Button>
          ) : (
            <Button onClick={handleSubmit}>
              Finish & Go to Dashboard
            </Button>
          )}
        </div>
      </div>
    </MainLayout>
  );
}