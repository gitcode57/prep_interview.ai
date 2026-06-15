import React, { useState,useRef, useEffect } from 'react'
import '../style/home.scss'
import { useInterview } from '../hooks/useInterview'
import { useNavigate } from 'react-router-dom'

function Home() {
      const { loading, generateReport, reports = [], getAllReports } = useInterview();
      const navigate = useNavigate();

      useEffect(() => {
            getAllReports();
      }, []);

      const [jobDescription, setJobDescription] = useState('')
      const [selfDescription, setSelfDescription] = useState('')
      const resumeInputRef = useRef()
      const [resumeFile, setResumeFile] = useState(null)
      const [dragActive, setDragActive] = useState(false)

      const handleDrag = (e) => {
        e.preventDefault()
        e.stopPropagation()
        if (e.type === 'dragenter' || e.type === 'dragover') {
          setDragActive(true)
        } else if (e.type === 'dragleave') {
          setDragActive(false)
        }
      }

      const handleDrop = (e) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(false)
        
        const files = e.dataTransfer.files
        if (files && files[0]) {
          setResumeFile(files[0])
        }
      }

      const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
          setResumeFile(e.target.files[0])
        }
      }

      const handleGenerateStrategy = async(e) => {
        if (!resumeFile) {
          alert("Please upload a resume file");
          return;
        }
        if (!jobDescription.trim()) {
          alert("Please enter a job description");
          return;
        }
        try {
          const data = await generateReport(jobDescription, selfDescription, resumeFile);
          navigate(`/Interview/${data._id}`);
        } catch (error) {
          alert("Failed to generate interview strategy. Please try again.");
        }
      }

       if(loading) {
        return (
          <main className = 'loading-screen'>
            <div className="loading-content">
              <div className="spinner"></div>
              <h1>Generating Your Interview Strategy...</h1>
              <p className="loading-subtitle">Our AI is analyzing your profile and job requirements...</p>
            </div>
            </main>
        )
       }

  return (
    <main className='home'>
      <div className="interview-container">
        <div className="header-section">
          <h1>Create Your Custom <span className="highlight-text">Interview Plan</span></h1>
          <p>Let our AI analyze the job requirements and your unique profile to build a winning strategy.</p>
        </div>

        <div className="interview-input-group">
          <div className='left'>
            <div className="section-card">
              <div className="section-header">
                <span className="section-icon">📋</span>
                <h2>Target Job Description</h2>
                <span className="tag">REQUIRED</span>
              </div>
              <textarea 
                name="jobDescription"
                id="jobDescription" 
                placeholder='Paste the full job description here... e.g. Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale systems design...'
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="job-textarea"
              />
              <div className="char-count">{jobDescription.length} / 5000 chars</div>
            </div>
          </div>

          <div className='right'>
            <div className="section-card">
              <div className="section-header">
                <span className="section-icon">👤</span>
                <h2>Your Profile</h2>
                <span className="tag highlight-tag">JUST 1 UPLOAD</span>
              </div>
              <div 
                className={`file-upload-box ${dragActive ? 'drag-active' : ''} ${resumeFile ? 'file-uploaded' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input 
                  hidden 
                  ref={resumeInputRef}
                  type="file" 
                  id="resume" 
                  name="resume" 
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                />
                <label htmlFor="resume" className="file-upload-label">
                  <div className="upload-icon">📎</div>
                  <p className="upload-text">Click to upload or drag & drop</p>
                  <p className="upload-subtext">PDF • DOCX (Max 5MB)</p>
                  {resumeFile && <p className="file-name">{resumeFile.name}</p>}
                </label>
              </div>
            </div>

            <div className="section-card">
              <div className="section-header">
                <h2>Quick Self-Description</h2>
              </div>
              <textarea 
                name="selfDescription" 
                id="selfDescription" 
                placeholder='Briefly describe your experience, key skills, and years of experience if you don&apos;t have a resume handy...'
                value={selfDescription}
                onChange={(e) => setSelfDescription(e.target.value)}
                className="self-textarea"
              />
              <div className="info-box">
                <span className="info-icon">ℹ️</span>
                <p><strong>Tip:</strong> Combine this with your resume to generate personalized prep plan</p>
              </div>
            </div>

            <button 
              className='button primary-button'
              onClick={handleGenerateStrategy}
            >
              ★ Generate My Interview Strategy
            </button>
          </div>
          
        </div>
        
        {/* Recent Reports list */}
        {reports.length > 0 && (
          <section className="recent-reports">
            <h2> My Recent Reports</h2>
            <ul className="report-list">
              {reports.map((report) => (
                <li key={report._id} className='report-item' onClick={() => navigate(`/Interview/${report._id}`)}>
                  <h3>{report.jobTitle || "Untitled Report"}</h3>
                  <p className='report-meta'>Generated on {new Date(report.createdAt).toLocaleDateString()}</p>
                  <p className='match-score'>Match Score: {report.matchScore ? `${report.matchScore}%` : "N/A"}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About Us</h3>
            <p>Interview AI helps you prepare for your dream job with personalized interview strategies powered by artificial intelligence.</p>
          </div>
          
          <div className="footer-section">
            <h3>Contact Us</h3>
            <ul className="contact-list">
              <li><a href="mailto:support@interviewai.com">📧 support@interviewai.com</a></li>
              <li><a href="tel:+1234567890">📞 +1 (234) 567-890</a></li>
              <li><a href="#">💬 Live Chat Support</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="links-list">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Blog</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Interview AI. All rights reserved. | Crafted with ❤️ to help you succeed</p>
        </div>
      </footer>
    </main>
  )
}

export default Home