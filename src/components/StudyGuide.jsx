import { topics, studyGuides } from '../data/topics'
import './StudyGuide.css'

export default function StudyGuide({ topic, onNavigate }) {
  if (!topic) {
    return (
      <div className="study-guide">
        <button className="btn-secondary" onClick={() => onNavigate('home')}>← Back to Home</button>
        <p>Please select a topic to view the study guide.</p>
      </div>
    )
  }

  const topicData = topics.find(t => t.id === topic)
  const guide = studyGuides[topic]

  if (!guide) {
    return <div>Study guide not found</div>
  }

  return (
    <div className="study-guide">
      <button className="btn-secondary" onClick={() => onNavigate('home')}>← Back to Home</button>

      <div className="study-container">
        <header className="study-header">
          <h1>{topicData.icon} {guide.title}</h1>
          <p>{topicData.description}</p>
        </header>

        <div className="action-buttons">
          <button
            className="btn-primary"
            onClick={() => onNavigate('quiz', topic)}
          >
            Take Practice Quiz
          </button>
        </div>

        <div className="sections">
          {guide.sections.map((section, index) => (
            <section key={index} className="study-section">
              <h2>{section.title}</h2>
              <div className="section-content">
                {section.content.split('\n').map((line, i) => (
                  line.trim() === '' ? (
                    <br key={i} />
                  ) : (
                    <p key={i}>{line}</p>
                  )
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="bottom-actions">
          <button
            className="btn-primary btn-large"
            onClick={() => onNavigate('quiz', topic)}
          >
            Take Practice Quiz
          </button>
        </div>
      </div>
    </div>
  )
}
