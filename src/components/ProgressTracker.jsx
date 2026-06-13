import { topics } from '../data/topics'
import './ProgressTracker.css'

export default function ProgressTracker({ progress, quizHistory, onNavigate }) {
  const getTopicProgress = (topicId) => {
    return progress[topicId] || { attempted: 0, lastScore: 0, bestScore: 0 }
  }

  const getTotalStats = () => {
    let totalAttempted = 0
    let totalQuestions = 0
    let totalScore = 0

    Object.values(progress).forEach(p => {
      totalAttempted += p.attempted || 0
    })

    quizHistory.forEach(entry => {
      totalQuestions += entry.totalQuestions
      totalScore += entry.score
    })

    const avgScore = quizHistory.length > 0 ? Math.round(totalScore / quizHistory.length) : 0

    return { totalAttempted, totalQuestions, avgScore, quizzesTaken: quizHistory.length }
  }

  const getStreak = () => {
    if (quizHistory.length === 0) return 0
    let streak = 0
    for (let i = quizHistory.length - 1; i >= 0; i--) {
      if (quizHistory[i].score >= 70) {
        streak++
      } else {
        break
      }
    }
    return streak
  }

  const stats = getTotalStats()
  const streak = getStreak()

  return (
    <div className="progress-tracker">
      <button className="btn-secondary" onClick={() => onNavigate('home')}>← Back to Home</button>

      <div className="progress-container">
        <h1>Your Progress</h1>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📝</div>
            <div className="stat-content">
              <h3>Quizzes Taken</h3>
              <p className="stat-number">{stats.quizzesTaken}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-content">
              <h3>Average Score</h3>
              <p className="stat-number">{stats.avgScore}%</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🔥</div>
            <div className="stat-content">
              <h3>Current Streak</h3>
              <p className="stat-number">{streak}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">❓</div>
            <div className="stat-content">
              <h3>Questions Answered</h3>
              <p className="stat-number">{stats.totalQuestions}</p>
            </div>
          </div>
        </div>

        <section className="topic-progress">
          <h2>Performance by Topic</h2>
          <div className="topic-progress-grid">
            {topics.map(topic => {
              const topicData = getTopicProgress(topic.id)
              return (
                <div key={topic.id} className="topic-progress-card">
                  <div className="topic-header">
                    <span className="topic-icon">{topic.icon}</span>
                    <h3>{topic.name}</h3>
                  </div>

                  {topicData.attempted === 0 ? (
                    <div className="not-started">
                      <p>Not started</p>
                      <button
                        className="btn-primary"
                        onClick={() => onNavigate('quiz', topic.id)}
                      >
                        Start Quiz
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="progress-bar-container">
                        <div className="progress-bar">
                          <div
                            className="progress-fill"
                            style={{ width: `${topicData.bestScore}%` }}
                          />
                        </div>
                        <p className="score-text">Best: {topicData.bestScore}%</p>
                      </div>

                      <div className="topic-stats">
                        <div className="stat">
                          <span className="label">Last Score</span>
                          <span className="value">{topicData.lastScore}%</span>
                        </div>
                        <div className="stat">
                          <span className="label">Attempts</span>
                          <span className="value">{topicData.attempted}</span>
                        </div>
                      </div>

                      <div className="last-attempted">
                        <small>Last attempted: {new Date(topicData.lastAttempted).toLocaleDateString()}</small>
                      </div>

                      <button
                        className="btn-secondary btn-small"
                        onClick={() => onNavigate('quiz', topic.id)}
                      >
                        Retry Quiz
                      </button>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        {quizHistory.length > 0 && (
          <section className="history-section">
            <h2>Recent Quiz History</h2>
            <div className="history-table">
              <div className="history-header">
                <div className="col-topic">Topic</div>
                <div className="col-score">Score</div>
                <div className="col-questions">Questions</div>
                <div className="col-date">Date</div>
              </div>
              {[...quizHistory].reverse().slice(0, 10).map((entry, index) => {
                const topicData = topics.find(t => t.id === entry.topicId)
                const percentage = Math.round((entry.score / entry.totalQuestions) * 100)

                return (
                  <div key={index} className="history-row">
                    <div className="col-topic">{topicData?.name || 'Full Exam'}</div>
                    <div className="col-score">
                      <span className={`score-badge ${percentage >= 70 ? 'pass' : 'fail'}`}>
                        {percentage}%
                      </span>
                    </div>
                    <div className="col-questions">{entry.score}/{entry.totalQuestions}</div>
                    <div className="col-date">{new Date(entry.timestamp).toLocaleDateString()}</div>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        <section className="recommendations">
          <h2>Recommendations</h2>
          <div className="recommendations-list">
            {stats.quizzesTaken === 0 && (
              <div className="recommendation-card">
                <div className="rec-icon">🚀</div>
                <div className="rec-content">
                  <h4>Get Started</h4>
                  <p>Take your first quiz to begin tracking your progress. Start with any topic that interests you!</p>
                </div>
              </div>
            )}

            {topics
              .map(topic => ({
                ...topic,
                progress: getTopicProgress(topic.id)
              }))
              .filter(t => t.progress.bestScore > 0 && t.progress.bestScore < 70)
              .sort((a, b) => a.progress.bestScore - b.progress.bestScore)
              .slice(0, 2)
              .map(topic => (
                <div key={topic.id} className="recommendation-card">
                  <div className="rec-icon">📚</div>
                  <div className="rec-content">
                    <h4>Focus on {topic.name}</h4>
                    <p>Your score in this topic ({topic.progress.bestScore}%) could use improvement. Review the study guide and try again.</p>
                    <button
                      className="btn-primary btn-small"
                      onClick={() => onNavigate('study', topic.id)}
                    >
                      Study Guide
                    </button>
                  </div>
                </div>
              ))}

            {stats.quizzesTaken > 0 && streak >= 3 && (
              <div className="recommendation-card">
                <div className="rec-icon">🎉</div>
                <div className="rec-content">
                  <h4>Keep it Up!</h4>
                  <p>You're on a {streak}-quiz winning streak! You're making great progress.</p>
                </div>
              </div>
            )}

            {stats.avgScore >= 80 && (
              <div className="recommendation-card">
                <div className="rec-icon">✅</div>
                <div className="rec-content">
                  <h4>Ready for the Full Exam</h4>
                  <p>Your average score is excellent! Try taking the full practice exam to assess your overall readiness.</p>
                  <button
                    className="btn-primary btn-small"
                    onClick={() => onNavigate('exam')}
                  >
                    Take Full Exam
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        <button
          className="btn-danger"
          onClick={() => {
            if (window.confirm('Are you sure you want to clear all progress? This cannot be undone.')) {
              localStorage.removeItem('fe-prep-progress')
              localStorage.removeItem('fe-prep-history')
              window.location.reload()
            }
          }}
        >
          Clear All Progress
        </button>
      </div>
    </div>
  )
}
