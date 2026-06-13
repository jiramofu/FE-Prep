import { useState, useEffect } from 'react'
import { questions as allQuestions } from '../data/questions'
import './ExamMode.css'

const EXAM_DURATION = 10 * 60 // 10 minutes for demo (normally 4 hours)

export default function ExamMode({ onNavigate, onComplete }) {
  const [started, setStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [examComplete, setExamComplete] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(EXAM_DURATION)
  const [score, setScore] = useState(0)

  // Get all questions from all topics
  const allExamQuestions = Object.values(allQuestions).flat()

  useEffect(() => {
    if (!started || examComplete) return

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          handleSubmit()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [started, examComplete])

  const handleAnswerSelect = (questionId, optionIndex) => {
    if (!examComplete) {
      setSelectedAnswers(prev => ({
        ...prev,
        [questionId]: optionIndex
      }))
    }
  }

  const handleNext = () => {
    if (currentQuestion < allExamQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = () => {
    let correctCount = 0
    allExamQuestions.forEach(q => {
      if (selectedAnswers[q.id] === q.correct) {
        correctCount++
      }
    })
    const finalScore = Math.round((correctCount / allExamQuestions.length) * 100)
    setScore(finalScore)
    setExamComplete(true)
    onComplete('full-exam', correctCount, allExamQuestions.length)
  }

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  if (!started) {
    return (
      <div className="exam-mode">
        <button className="btn-secondary" onClick={() => onNavigate('home')}>← Back to Home</button>
        <div className="exam-intro">
          <h1>FE Civil Exam - Full Practice Test</h1>
          <div className="exam-info">
            <div className="info-card">
              <h3>Total Questions</h3>
              <p className="large-text">{allExamQuestions.length}</p>
            </div>
            <div className="info-card">
              <h3>Time Limit</h3>
              <p className="large-text">10 min*</p>
              <small>*Demo duration. Actual FE exam is 4 hours.</small>
            </div>
            <div className="info-card">
              <h3>Topics Covered</h3>
              <p className="large-text">6</p>
              <small>All core FE Civil subjects</small>
            </div>
          </div>

          <div className="exam-instructions">
            <h2>Instructions</h2>
            <ul>
              <li>You have {Math.floor(EXAM_DURATION / 60)} minutes to complete the exam</li>
              <li>All questions are multiple choice with 4 options each</li>
              <li>You can navigate between questions using Previous/Next buttons</li>
              <li>You can also jump to any question using the question indicator buttons</li>
              <li>All your answers will be saved automatically</li>
              <li>You cannot pause the exam once started</li>
              <li>Review your answers after submission</li>
            </ul>
          </div>

          <button
            className="btn-primary btn-large"
            onClick={() => {
              setStarted(true)
              setTimeRemaining(EXAM_DURATION)
            }}
          >
            Start Exam
          </button>
        </div>
      </div>
    )
  }

  if (examComplete) {
    const correctCount = Object.keys(selectedAnswers).filter(
      qId => selectedAnswers[qId] === allExamQuestions.find(q => q.id === qId)?.correct
    ).length

    return (
      <div className="exam-mode">
        <button className="btn-secondary" onClick={() => onNavigate('home')}>← Back to Home</button>
        <div className="results-container">
          <h2>Exam Complete!</h2>
          <div className="score-display">
            <div className="score-circle">
              <span className="score-text">{score}%</span>
            </div>
          </div>
          <p className="result-message">
            {score >= 80 ? '🎉 Excellent! You\'re well-prepared!' : score >= 60 ? '👍 Good effort! Keep studying.' : '📚 More practice needed!'}
          </p>
          <p className="score-details">You got {correctCount} out of {allExamQuestions.length} questions correct</p>
          <p className="time-info">Time taken: {formatTime(EXAM_DURATION - timeRemaining)}</p>

          <div className="review-section">
            <h3>Review Your Answers</h3>
            <div className="review-list">
              {allExamQuestions.map((q, index) => {
                const userAnswer = selectedAnswers[q.id]
                const wasCorrect = userAnswer === q.correct

                return (
                  <div key={q.id} className={`review-item ${wasCorrect ? 'correct' : 'incorrect'}`}>
                    <h4>Question {index + 1}</h4>
                    <p className="question-text">{q.question}</p>
                    <p className={`user-answer ${wasCorrect ? 'correct-answer' : 'incorrect-answer'}`}>
                      Your answer: {q.options[userAnswer]}
                    </p>
                    {!wasCorrect && (
                      <p className="correct-answer-text">
                        Correct answer: {q.options[q.correct]}
                      </p>
                    )}
                    <p className="explanation">{q.explanation}</p>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="action-buttons">
            <button className="btn-primary" onClick={() => {
              setStarted(false)
              setCurrentQuestion(0)
              setSelectedAnswers({})
              setExamComplete(false)
              setScore(0)
              setTimeRemaining(EXAM_DURATION)
            }}>Retake Exam</button>
            <button className="btn-secondary" onClick={() => onNavigate('home')}>Home</button>
          </div>
        </div>
      </div>
    )
  }

  const question = allExamQuestions[currentQuestion]

  return (
    <div className="exam-mode">
      <div className="exam-header-bar">
        <div className="exam-title">FE Civil Exam</div>
        <div className={`time-display ${timeRemaining < 300 ? 'critical' : ''}`}>
          ⏱️ {formatTime(timeRemaining)}
        </div>
      </div>

      <div className="exam-container">
        <div className="exam-sidebar">
          <div className="question-map">
            <h4>Questions</h4>
            <div className="question-grid">
              {allExamQuestions.map((q, index) => (
                <button
                  key={q.id}
                  className={`q-btn ${index === currentQuestion ? 'current' : ''} ${selectedAnswers[q.id] !== undefined ? 'answered' : ''}`}
                  onClick={() => setCurrentQuestion(index)}
                  title={`Question ${index + 1}`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="exam-main">
          <header className="exam-header">
            <h2>Question {currentQuestion + 1} of {allExamQuestions.length}</h2>
            <p className="progress-text">Answered: {Object.keys(selectedAnswers).length}/{allExamQuestions.length}</p>
          </header>

          <div className="question-container">
            <h3 className="question-text">{question.question}</h3>

            <div className="options">
              {question.options.map((option, index) => (
                <label key={index} className={`option ${selectedAnswers[question.id] === index ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={index}
                    checked={selectedAnswers[question.id] === index}
                    onChange={() => handleAnswerSelect(question.id, index)}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="exam-navigation">
            <button
              className="btn-secondary"
              onClick={handlePrev}
              disabled={currentQuestion === 0}
            >
              ← Previous
            </button>

            {currentQuestion === allExamQuestions.length - 1 ? (
              <button
                className="btn-success"
                onClick={handleSubmit}
              >
                Submit Exam
              </button>
            ) : (
              <button
                className="btn-secondary"
                onClick={handleNext}
              >
                Next →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
