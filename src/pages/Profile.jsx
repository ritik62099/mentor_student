// src/pages/Profile.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { profileAPI,careerAPI } from '../services/api'; 
import { getCurrentUser } from '../services/authService';


export default function Profile() {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    education: '12th',
    stream: 'Science',
    interests: [],
    skills: [],
    newSkill: '',
    projects: '',
    resume: null
  });

  // Load data from localStorage (saved during onboarding)
// src/pages/Profile.jsx
useEffect(() => {
  const loadProfile = async () => {
    try {
      const currentUser = getCurrentUser(); // <-- localStorage se user nikala
      const res = await profileAPI.getProfile();

      if (res.data?.profile) {
        setFormData(prev => ({
          ...prev,
          name: currentUser?.name || prev.name,   // <-- name set
          email: currentUser?.email || prev.email, // <-- email set
          ...res.data.profile,
          resume: res.data.profile.resumePath ? res.data.profile.resumePath.split('/').pop() : null
        }));
      } else {
        // agar profile nahi hai to bhi kam se kam name/email dikhe
        setFormData(prev => ({
          ...prev,
          name: currentUser?.name || prev.name,
          email: currentUser?.email || prev.email
        }));
      }
    } catch (err) {
      console.error("Failed to fetch profile", err);
      navigate('/onboarding');
    }
  };

  loadProfile();
}, [navigate]);


  const educationLevels = ['10th', '12th', 'Graduate', 'Post Graduate'];
  const streams = ['Science', 'Commerce', 'Arts', 'Engineering', 'Other'];
  const interestsList = ['Coding', 'Design', 'Business', 'Research', 'Teaching', 'Writing', 'Marketing', 'Data'];

  const handleInputChange = (e) => {
  const { name, value } = e.target;
  setFormData(prev => ({ ...prev, [name]: value })); 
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

  const handleFileChange = async (e) => {
  const file = e.target.files[0];
  if (file && file.type === 'application/pdf') {
    const formDataUpload = new FormData();
    formDataUpload.append('resume', file);
    try {
      const res = await profileAPI.uploadResume(formDataUpload);
      setFormData({ ...formData, resume: file.name, resumeText: res.data.resumeText });
      alert("Resume uploaded successfully!");
    } catch (err) {
      console.error("Resume upload failed", err);
      alert("Failed to upload resume");
    }
  } else {
    alert('Please upload a PDF file.');
  }
};


const handleSave = async () => {
  try {
    await profileAPI.updateProfile({
      name: formData.name,
      email: formData.email,
      education: formData.education,
      stream: formData.stream,
      interests: formData.interests,
      skills: formData.skills,
      projects: formData.projects,
      resumePath: formData.resume
    });
    setIsEditing(false);

    // LocalStorage me bhi naam/email update karo
    const currentUser = getCurrentUser();
    localStorage.setItem("user", JSON.stringify({
      ...currentUser,
      name: formData.name,
      email: formData.email
    }));

    alert('Profile updated successfully!');
  } catch (err) {
    console.error("Failed to update profile", err);
    alert("Failed to update profile");
  }
};





const handleRegenerate = async () => {
  try {
    const { skills, interests, projects, resumeText } = formData;
    const res = await careerAPI.analyzeProfile({ skills, interests, resumeText: resumeText || projects });
    console.log("New AI suggestions:", res.data.suggestions);
    alert('🔄 Career recommendations regenerated! Check your Dashboard.');
  } catch (err) {
    console.error("Failed to regenerate", err);
    alert("Failed to regenerate recommendations");
  }
};


  return (
    <MainLayout>
      <style>{`
        .profile-container {
          max-width: 800px;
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
        .profile-card {
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          padding: 2rem;
          margin-bottom: 2rem;
        }
        .section-title {
          font-size: 1.25rem;
          color: #1e293b;
          margin: 1.5rem 0 1rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid #e2e8f0;
        }
        .info-row {
          display: flex;
          margin-bottom: 1rem;
        }
        .info-label {
          font-weight: 600;
          color: #334155;
          width: 150px;
        }
        .info-value {
          color: #1e293b;
        }
        .tags-container {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }
        .tag {
          background: #f1f5f9;
          color: #334155;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.9rem;
        }
        .edit-section {
          margin-top: 1.5rem;
        }
        .form-row {
          display: flex;
          gap: 1rem;
          margin-bottom: 1rem;
        }
        .form-group {
          flex: 1;
        }
        .select-field {
          width: 100%;
          padding: 0.5rem;
          border: 1px solid #d1d5db;
          border-radius: 0.375rem;
          background: white;
        }
        .interests-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin: 0.5rem 0 1.5rem;
        }
        .interest-tag {
          padding: 0.5rem 1rem;
          border: 1px solid #d1d5db;
          border-radius: 20px;
          background: white;
          color: #334155;
          cursor: pointer;
        }
        .interest-tag.selected {
          background: #dbeafe;
          border-color: #4f46e5;
          color: #2563eb;
        }
        .skill-input-group {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 1rem;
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
          padding: 1.5rem;
          text-align: center;
          margin: 1rem 0;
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
        .action-buttons {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
          flex-wrap: wrap;
        }
        @media (max-width: 640px) {
          .form-row {
            flex-direction: column;
          }
          .skill-input-group {
            flex-direction: column;
          }
          .info-row {
            flex-direction: column;
            margin-bottom: 1.5rem;
          }
          .info-label {
            width: auto;
            margin-bottom: 0.25rem;
          }
        }
      `}</style>

      <div className="profile-container">
        <div className="page-header">
          <h1>👤 My Profile</h1>
          <p>View and update your career profile</p>
        </div>

        <div className="profile-card">
          {!isEditing ? (
            <>
              <div className="info-row">
                <div className="info-label">Name:</div>
                <div className="info-value">{formData.name || 'Not provided'}</div>
              </div>
              <div className="info-row">
                <div className="info-label">Email:</div>
                <div className="info-value">{formData.email || 'Not provided'}</div>
              </div>
              <div className="info-row">
                <div className="info-label">Education:</div>
                <div className="info-value">{formData.education}</div>
              </div>
              <div className="info-row">
                <div className="info-label">Stream:</div>
                <div className="info-value">{formData.stream}</div>
              </div>

              <h3 className="section-title">Interests</h3>
              <div className="tags-container">
                {formData.interests.length > 0 ? (
                  formData.interests.map(interest => (
                    <span key={interest} className="tag">{interest}</span>
                  ))
                ) : (
                  <span className="info-value">No interests selected</span>
                )}
              </div>

              <h3 className="section-title">Skills</h3>
              <div className="tags-container">
                {formData.skills.length > 0 ? (
                  formData.skills.map(skill => (
                    <span key={skill} className="tag">{skill}</span>
                  ))
                ) : (
                  <span className="info-value">No skills added</span>
                )}
              </div>

              <h3 className="section-title">Projects / Experience</h3>
              <div className="info-value">
                {formData.projects || 'Not provided'}
              </div>

              <h3 className="section-title">Resume</h3>
              <div className="info-value">
                {formData.resume ? `📄 ${formData.resume}` : 'No resume uploaded'}
              </div>

              <div className="action-buttons">
                <Button onClick={() => setIsEditing(true)} variant="primary">
                  ✏️ Edit Profile
                </Button>
                <Button onClick={handleRegenerate} variant="outline">
                  🔄 Regenerate Recommendations
                </Button>
              </div>
            </>
          ) : (
            <div className="edit-section">
              <h3 className="section-title">Edit Basic Info</h3>
             <Input
  label="Full Name"
  id="name"
  name="name"
  value={formData.name}
  onChange={handleInputChange}
/>
<Input
  label="Email"
  id="email"
  name="email"
  type="email"
  value={formData.email}
  onChange={handleInputChange}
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

              <h3 className="section-title">Update Interests</h3>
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

              <h3 className="section-title">Update Skills</h3>
              <div className="skill-input-group">
                <input
                  type="text"
                  value={formData.newSkill}
                  onChange={(e) => setFormData({ ...formData, newSkill: e.target.value })}
                  placeholder="e.g., React, Communication"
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

              <h3 className="section-title">Projects / Experience</h3>
              <textarea
                value={formData.projects}
                onChange={(e) => setFormData({ ...formData, projects: e.target.value })}
                placeholder="Describe your projects, internships, or experience..."
                className="input-field"
                rows="3"
                style={{ width: '100%', marginTop: '0.5rem' }}
              />

              <h3 className="section-title">Upload New Resume (PDF)</h3>
              <div className="upload-area">
                <label htmlFor="resume-upload" className="upload-label">
                  {formData.resume ? `✅ ${formData.resume}` : '📁 Click to upload PDF'}
                </label>
                <input
                  id="resume-upload"
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="file-input"
                />
              </div>

              <div className="action-buttons">
                <Button onClick={handleSave} variant="primary">
                  💾 Save Changes
                </Button>
                <Button onClick={() => setIsEditing(false)} variant="outline">
                  ❌ Cancel
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}