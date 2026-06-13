import { topics } from '../data/topics'
import './HomePage.css'

export default function HomePage({ onNavigate }) {
  return (
    <div className="home-page">
      <section className="hero">
        <h1>Master the FE Civil Exam</h1>
        <p>Comprehensive study materials and practice questions for the Fundamentals of Engineering Civil exam</p>
        <div className="cta-buttons">
          <button className="btn-primary btn-large" onClick={() => onNavigate('exam')}>
            Start Full Exam
          </button>
          <button className="btn-secondary btn-large">Choose Topic Below</button>
        </div>
      </section>

      <section className="topics-section">
        <h2>Study by Topic</h2>
        <div className="topics-grid">
          {topics.map(topic => (
            <div key={topic.id} className="topic-card">
              <div className="topic-icon">{topic.icon}</div>
              <h3>{topic.name}</h3>
              <p>{topic.description}</p>
              <div className="topic-actions">
                <button
                  className="btn-primary"
                  onClick={() => onNavigate('study', topic.id)}
                >
                  Study Guide
                </button>
                <button
                  className="btn-secondary"
                  onClick={() => onNavigate('quiz', topic.id)}
                >
                  Practice Quiz
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="features">
        <h2>Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📖</div>
            <h3>Study Guides</h3>
            <p>Comprehensive study materials organized by topic</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">❓</div>
            <h3>Practice Questions</h3>
            <p>Multiple-choice questions with detailed explanations</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⏱️</div>
            <h3>Timed Exams</h3>
            <p>Full-length practice exams with realistic time constraints</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Progress Tracking</h3>
            <p>Monitor your scores and identify weak areas</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💾</div>
            <h3>Local Storage</h3>
            <p>Your progress is saved automatically</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Mobile Ready</h3>
            <p>Study on any device, anywhere, anytime</p>
          </div>
        </div>
      </section>
    </div>
  )
}
