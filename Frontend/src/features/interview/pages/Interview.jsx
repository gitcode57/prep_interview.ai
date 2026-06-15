import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import '../style/interview.scss'
import { useInterview } from '../hooks/useInterview'

// const dummyReportData = {
//   matchScore: 88,
//   technicalQuestions: [
//     {
//       question: "Describe the typical request-response flow in your MERN applications, from the user interacting with the UI to data being saved in MongoDB and back. How do Express.js and Node.js facilitate this communication?",
//       intention: "To assess understanding of full-stack data flow, component interaction, and the roles of each MERN layer.",
//       answer: "Begin by explaining a user action in the React UI (e.g., form submission). Detail how React components make API calls (e.g., using Axios) to the Node.js/Express.js backend. Describe how Express.js handles routing and middleware (e.g., parsing body, authentication), then how Node.js logic interacts with MongoDB (typically via Mongoose) to perform CRUD operations. Finally, explain how the backend sends a JSON response back to the React frontend, which then updates the UI based on the response."
//     },
//     {
//       question: "In your 'Digital Time Capsule' project, you mentioned user authentication. Can you detail your implementation of user authentication and authorization? What specific strategies did you use to secure user data, especially for sensitive information like stored messages and images?",
//       intention: "To assess practical knowledge of security, authentication (e.g., JWT, session-based), authorization, and data protection principles.",
//       answer: "Discuss user registration (e.g., hashing passwords with bcrypt for storage). For login, explain how a JSON Web Token (JWT) is generated upon successful authentication and sent to the client. Describe how this token is then sent with subsequent requests (e.g., in an Authorization header) and validated by backend middleware to authorize access to protected routes. For sensitive data, mention using HTTPS for data in transit, server-side input validation, and secure storage practices (e.g., encrypted file storage or ensuring only authorized users can retrieve specific 'time capsule' content)."
//     },
//     {
//       question: "Explain how you designed the database schema for one of your MERN projects, specifically in MongoDB. How did you handle relationships between different data entities (e.g., users and their projects/time capsules)?",
//       intention: "To evaluate understanding of NoSQL schema design principles, embedding vs. referencing, and practical application with MongoDB.",
//       answer: "Describe choosing a schema based on data access patterns. For MongoDB, explain using Mongoose schemas. Discuss the decision between embedding (e.g., user profile details directly within the user document for frequently accessed, tightly coupled data) and referencing (e.g., storing an array of project IDs in a user document to link to separate project documents for larger, less frequently accessed, or growing data). Emphasize considerations for data duplication, query efficiency, and data consistency in a NoSQL environment."
//     },
//     {
//       question: "When building your responsive UIs with React, what approaches did you take to ensure adaptability across various screen sizes? Can you discuss any specific CSS frameworks or techniques you employed? Additionally, describe a scenario where you used a React Hook (e.g., useState, useEffect) to solve a particular UI or data management challenge.",
//       intention: "To assess practical React knowledge, responsive design implementation, and effective use of React hooks.",
//       answer: "For responsive design, mention using CSS media queries, Flexbox and Grid for layout, and possibly Bootstrap (as listed in skills). Explain how these were combined to create layouts that adjust gracefully. For a React Hook example, discuss `useEffect` for fetching data when a component mounts or when certain props/state change, including how to handle cleanup. Or, explain `useState` for managing form input values, component visibility (toggle), or handling dynamic UI states."
//     },
//     {
//       question: "Imagine a scenario where your MERN application starts experiencing performance issues, particularly slow API responses and UI lag. How would you approach debugging and optimizing the application? What specific areas (frontend, backend, database) would you investigate first?",
//       intention: "To assess debugging methodology, performance optimization knowledge across the stack, and systematic problem-solving.",
//       answer: "Start by identifying the bottleneck. For UI lag, use browser developer tools (Performance tab, React DevTools) to profile components. For slow API responses, use browser network tab, Node.js profiling tools, or logging on the backend. Investigate: 1) Frontend: Optimizing React components (e.g., `React.memo`, `useCallback`, `useMemo`), lazy loading, reducing re-renders. 2) Backend: Optimizing API routes, reducing synchronous operations, caching data, efficient database queries. 3) Database: Ensuring proper indexing in MongoDB, optimizing aggregation pipelines, or refactoring schemas if necessary. A systematic approach to isolate the issue is key."
//     },
//     {
//       question: "Your resume mentions deploying your portfolio website. Can you describe the deployment process you followed? What tools or platforms did you use, and what challenges did you encounter during deployment?",
//       intention: "To understand practical deployment experience and familiarity with common deployment practices for MERN applications.",
//       answer: "Mention the specific platform used for deployment (e.g., Vercel/Netlify for the React frontend, Heroku/Render for the Node.js/Express.js backend, or a unified platform if applicable). Describe the steps: setting up environment variables, building the client-side application, pushing code to a version control system (GitHub), linking the repository to the deployment service, configuring build commands, and connecting to the MongoDB Atlas cluster. Discuss challenges such as configuring CORS, correctly setting environment variables, ensuring proper build scripts, or debugging database connection issues in a production environment."
//     }
//   ],
//   behavioralQuestions: [
//     {
//       question: "Tell me about a time when you encountered a significant technical roadblock or a complex problem during one of your projects. How did you approach understanding and resolving it, and what did you learn from that experience?",
//       intention: "To assess problem-solving skills, resilience, debugging approach, and ability to learn from challenges.",
//       answer: "STAR Method: Describe a specific project (Situation) and a technical challenge (Task) – e.g., a tricky API integration bug, an unexpected database performance issue. Detail the steps you took (Action): how you broke down the problem, used debugging tools, consulted documentation/online resources, or sought advice. Conclude with the successful resolution (Result) and the key technical or problem-solving lesson learned, emphasizing your persistence and analytical approach."
//     },
//     {
//       question: "Given that the tech landscape evolves rapidly, how do you ensure your skills remain current? Can you share an example of a time you had to quickly learn a new technology or concept to meet a project requirement or personal goal?",
//       intention: "To assess proactivity in learning, adaptability, self-motivation, and ability to quickly acquire new skills.",
//       answer: "STAR Method: Explain your approach to continuous learning (Situation) – e.g., following tech blogs, online courses, personal projects. Then, provide an example (Task) of needing to learn something new quickly, like implementing a specific authentication method (e.g., OAuth) or using a new state management library. Detail your learning process (Action): reading documentation, watching tutorials, building small test cases. Finally, describe how you successfully applied this new knowledge (Result) and how it benefited your project or skill set."
//     },
//     {
//       question: "Collaboration is key in a development team. Even with individual projects, how do you approach getting feedback on your work or explaining complex technical ideas to others? Can you give an example of a situation where you effectively communicated a technical concept?",
//       intention: "To assess communication skills, openness to feedback, and potential for team collaboration.",
//       answer: "STAR Method: Describe a situation (Situation) where you needed to explain a technical aspect of your project (e.g., your MERN architecture, a specific algorithm) to a non-technical peer, or when you proactively sought feedback on your code. Explain the goal (Task) – clarity for the audience or improvement of your work. Detail your actions (Action): simplifying complex terms, using analogies, drawing diagrams, or actively listening to feedback and asking clarifying questions. Conclude with the positive outcome (Result) – successful understanding, improved project, or a better solution due to collaborative input."
//     }
//   ],
//   skillGaps: [
//     { skill: "Redux or other state management libraries (e.g., Zustand, Recoil)", severity: "medium" },
//     { skill: "TypeScript", severity: "medium" },
//     { skill: "Authentication and Authorization (specifically JWT/OAuth standards in depth)", severity: "medium" },
//     { skill: "Cloud platforms (AWS, Firebase, Azure)", severity: "medium" },
//     { skill: "Agile/Scrum methodologies", severity: "medium" },
//     { skill: "Advanced MongoDB features (e.g., aggregation pipelines, robust indexing strategies)", severity: "low" }
//   ],
//   preparationPlan: [
//     {
//       day: 1,
//       focus: "MERN Core & Projects Review",
//       tasks: [
//         "Review React component lifecycle, Hooks (useState, useEffect, useContext), and functional components.",
//         "Revisit Node.js event loop, Express middleware, and routing.",
//         "Practice explaining your portfolio and 'Digital Time Capsule' projects in detail (architecture, challenges, solutions)."
//       ]
//     },
//     {
//       day: 2,
//       focus: "Authentication & Security",
//       tasks: [
//         "Deep dive into JWT (token generation, verification, refresh tokens) and session-based authentication.",
//         "Understand password hashing (bcrypt) and common security practices (CORS, XSS, CSRF protection).",
//         "Practice implementing a simple auth flow end-to-end."
//       ]
//     },
//     {
//       day: 3,
//       focus: "State Management & Advanced React",
//       tasks: [
//         "Study Redux fundamentals (actions, reducers, store, middleware) or React Context API for global state management.",
//         "Practice with a small Redux example or advanced Context usage.",
//         "Explore memoization techniques (React.memo, useCallback, useMemo) for performance optimization."
//       ]
//     },
//     {
//       day: 4,
//       focus: "JavaScript & TypeScript",
//       tasks: [
//         "Review advanced ES6+ features (async/await, promises, destructuring, modules).",
//         "Learn TypeScript basics: types, interfaces, optional chaining, and how to set up a basic TS project with React/Node.js.",
//         "Practice converting small JavaScript snippets to TypeScript."
//       ]
//     },
//     {
//       day: 5,
//       focus: "Deployment & Cloud Basics",
//       tasks: [
//         "Research common deployment platforms for MERN (Heroku, Render, Vercel/Netlify for frontend, AWS EC2/S3/Lambda basics).",
//         "Understand CI/CD concepts and how they relate to MERN deployment.",
//         "Be ready to explain your portfolio deployment process and potential improvements."
//       ]
//     },
//     {
//       day: 6,
//       focus: "Database Optimization & API Integration",
//       tasks: [
//         "Learn about MongoDB indexing, aggregation pipelines, and performance optimization techniques for large datasets.",
//         "Practice integrating a simple third-party API (e.g., a weather API, payment gateway concepts) into a MERN application.",
//         "Review best practices for RESTful API design."
//       ]
//     },
//     {
//       day: 7,
//       focus: "Mock Interview & Soft Skills",
//       tasks: [
//         "Conduct a mock interview focusing on explaining projects, solving problems verbally, and answering behavioral questions using the STAR method.",
//         "Refine communication skills: clarity, conciseness, and structured thinking.",
//         "Prepare questions to ask the interviewer about the role, team, or company."
//       ]
//     }
//   ]
// }

function Interview() {
  const { interviewId } = useParams()
  const [activeSection, setActiveSection] = useState('technical')
  const { report, loading, getReportById, getResumePdf } = useInterview()
  const [error, setError] = useState(null)

  useEffect(() => {
    if (interviewId) {
      const fetchReport = async () => {
        try {
          setError(null)
          await getReportById(interviewId)
        } catch (err) {
          setError('Failed to load interview report. Please try again.')
          console.error('Error fetching report:', err)
        }
      }
      fetchReport()
    }
  }, [interviewId, getReportById])

  if (loading) {
    return (
      <div className="interview-page loading-state">
        <div className="loading-content">
          <div className="spinner"></div>
          <h1>Loading Your Interview Strategy...</h1>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="interview-page error-state">
        <div className="error-content">
          <h1>❌ Error</h1>
          <p>{error}</p>
          <button onClick={() => window.location.href = '/'} className="back-button">
            ← Back to Home
          </button>
        </div>
      </div>
    )
  }

  if (!report || !report.technicalQuestions) {
    return (
      <div className="interview-page empty-state">
        <div className="empty-content">
          <h1>No Interview Strategy Found</h1>
          <p>Please generate a new interview strategy to continue.</p>
          <button onClick={() => window.location.href = '/'} className="back-button">
            ← Back to Home
          </button>
        </div>
      </div>
    )
  }

  const renderTechnicalQuestions = () => (
    <div className="questions-container">
      <h2>Technical Questions</h2>
      <div className="questions-list">
        {report.technicalQuestions?.map((q, idx) => (
          <div key={idx} className="question-card">
            <div className="question-header">
              <span className="question-number">Q{idx + 1}</span>
              <p className="question-text">{q.question}</p>
            </div>
            <div className="intention-section">
              <h4>💡 Intention:</h4>
              <p>{q.intention}</p>
            </div>
            <div className="answer-section">
              <h4>✓ Suggested Answer:</h4>
              <p>{q.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderBehavioralQuestions = () => (
    <div className="questions-container">
      <h2>Behavioral Questions</h2>
      <div className="questions-list">
        {report.behavioralQuestions?.map((q, idx) => (
          <div key={idx} className="question-card">
            <div className="question-header">
              <span className="question-number">Q{idx + 1}</span>
              <p className="question-text">{q.question}</p>
            </div>
            <div className="intention-section">
              <h4>💡 Intention:</h4>
              <p>{q.intention}</p>
            </div>
            <div className="answer-section">
              <h4>✓ Suggested Answer:</h4>
              <p>{q.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderSkillGaps = () => (
    <div className="skill-gaps-container">
      <h2>Skill Gaps Identified</h2>
      <div className="skills-grid">
        {report.skillGaps?.map((gap, idx) => (
          <div key={idx} className={`skill-card severity-${gap.severity}`}>
            <div className="skill-content">
              <p className="skill-name">{gap.skill}</p>
              <span className={`severity-badge ${gap.severity}`}>
                {gap.severity.charAt(0).toUpperCase() + gap.severity.slice(1)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderRoadMap = () => (
    <div className="roadmap-container">
      <h2>7-Day Preparation Roadmap</h2>
      <div className="roadmap-timeline">
        {report.preparationPlan?.map((day, idx) => (
          <div key={idx} className="roadmap-card">
            <div className="day-header">
              <span className="day-number">Day {day.day}</span>
              <h3>{day.focus}</h3>
            </div>
            <ul className="tasks-list">
              {day.tasks?.map((task, taskIdx) => (
                <li key={taskIdx} className="task-item">
                  <span className="task-bullet">▸</span>
                  {task}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="interview-page">
      <div className="interview-wrapper">
        {/* Column 1: Navigation */}
        <aside className="interview-column column-nav">
          <nav className="sidebar-nav">
            <button
              className={`nav-item ${activeSection === 'technical' ? 'active' : ''}`}
              onClick={() => setActiveSection('technical')}
            >
              <span className="icon">📝</span>
              <span className="label">Technical Questions</span>
            </button>
            <button
              className={`nav-item ${activeSection === 'behavioral' ? 'active' : ''}`}
              onClick={() => setActiveSection('behavioral')}
            >
              <span className="icon">🎯</span>
              <span className="label">Behavioral Questions</span>
            </button>
            <button
              className={`nav-item ${activeSection === 'roadmap' ? 'active' : ''}`}
              onClick={() => setActiveSection('roadmap')}
            >
              <span className="icon">🗺️</span>
              <span className="label">Road Map</span>
            </button>
            <button
            onClick={() => getResumePdf(interviewId)}
            className="button primary-button">
              <span className="icon">📄</span>
              <span className="label">Download AI generated Resume</span>
            </button>
          </nav>
        </aside>

        {/* Column 2: Main Content */}
        <main className="interview-column column-content">
          {activeSection === 'technical' && renderTechnicalQuestions()}
          {activeSection === 'behavioral' && renderBehavioralQuestions()}
          {activeSection === 'roadmap' && renderRoadMap()}
          {activeSection === 'skills' && renderSkillGaps()}
        </main>

        {/* Column 3: Match Score & Skill Gaps */}
        <aside className="interview-column column-sidebar">
          {/* Match Score */}
          {report.matchScore && (
            <div className="sidebar-match-score">
              <div className="score-display">
                <span className="score-value">{report.matchScore}%</span>
                <span className="score-label">Match Score</span>
              </div>
            </div>
          )}

          {/* Skill Gaps Sidebar */}
          <div className="sidebar-skill-gaps">
            <h3>Skill Gaps</h3>
            <div className="gaps-preview">
              {report.skillGaps?.map((gap, idx) => (
                <div key={idx} className={`gap-tag severity-${gap.severity}`}>
                  <span className="gap-skill">{gap.skill}</span>
                  <span className={`gap-badge ${gap.severity}`}>{gap.severity.charAt(0).toUpperCase()}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default Interview