import { useState } from 'react'
import { topics } from '../data/topics'
import { questions as allQuestions } from '../data/questions'
import './QuizMode.css'

export default function QuizMode({ topic, onNavigate, onComplete, progress }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [quizComplete, setQuizComplete] = useState(false)
  const [score, setScore] = useState(0)

  if (!topic) {
    return (
      <div className="quiz-mode">
        <button className="btn-secondary" onClick={() => onNavigate('home')}>← Back to Home</button>
        <p>Please select a topic to take a quiz.</p>
      </div>
    )
  }

  const topicData = topics.find(t => t.id === topic)
  const quizQuestions = allQuestions[topic] || []

  if (quizQuestions.length === 0) {
    return <div>No questions available for this topic.</div>
  }

  const handleAnswerSelect = (questionId, optionIndex) => {
    if (!quizComplete) {
      setSelectedAnswers(prev => ({
        ...prev,
        [questionId]: optionIndex
      }))
    }
  }

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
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
    quizQuestions.forEach(q => {
      if (selectedAnswers[q.id] === q.correct) {
        correctCount++
      }
    })
    const finalScore = Math.round((correctCount / quizQuestions.length) * 100)
    setScore(finalScore)
    setQuizComplete(true)
    onComplete(topic, correctCount, quizQuestions.length)
  }

  const question = quizQuestions[currentQuestion]
  const isAnswered = selectedAnswers[question.id] !== undefined
  const isCorrect = selectedAnswers[question.id] === question.correct

  if (quizComplete) {
    const correctCount = Object.keys(selectedAnswers).filter(
      qId => selectedAnswers[qId] === allQuestions[topic].find(q => q.id === qId).correct
    ).length

    return (
      <div className="quiz-mode">
        <button className="btn-secondary" onClick={() => onNavigate('home')}>← Back to Home</button>
        <div className="results-container">
          <h2>Quiz Complete!</h2>
          <div className="score-display">
            <div className="score-circle">
              <span className="score-text">{score}%</span>
            </div>
          </div>
          <p className="result-message">
            {score >= 80 ? '🎉 Excellent work!' : score >= 60 ? '👍 Good effort!' : '📚 Keep studying!'}
          </p>
          <p className="score-details">You got {correctCount} out of {quizQuestions.length} questions correct</p>

          <div className="review-section">
            <h3>Review Your Answers</h3>
            <div className="review-list">
              {quizQuestions.map((q, index) => {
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
              setCurrentQuestion(0)
              setSelectedAnswers({})
              setQuizComplete(false)
              setScore(0)
            }}>Retake Quiz</button>
            <button className="btn-secondary" onClick={() => onNavigate('home')}>Home</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="quiz-mode">
      <button className="btn-secondary" onClick={() => onNavigate('home')}>← Back to Home</button>

      <div className="quiz-container">
        <header className="quiz-header">
          <h1>{topicData.icon} {topicData.name} - Practice Quiz</h1>
          <div className="progress-info">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
              />
            </div>
            <p>Question {currentQuestion + 1} of {quizQuestions.length}</p>
          </div>
        </header>

        <div className="question-container">
          <h2 className="question-text">{question.question}</h2>

          <div className="options">
            {question.options.map((option, index) => (
              <label key={index} className={`option ${selectedAnswers[question.id] === index ? 'selected' : ''} ${quizComplete && index === question.correct ? 'correct' : ''}`}>
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value={index}
                  checked={selectedAnswers[question.id] === index}
                  onChange={() => handleAnswerSelect(question.id, index)}
                  disabled={quizComplete}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="navigation">
          <button
            className="btn-secondary"
            onClick={handlePrev}
            disabled={currentQuestion === 0}
          >
            ← Previous
          </button>

          <div className="question-indicators">
            {quizQuestions.map((q, index) => (
              <button
                key={q.id}
                className={`question-indicator ${index === currentQuestion ? 'current' : ''} ${selectedAnswers[q.id] !== undefined ? 'answered' : ''}`}
                onClick={() => setCurrentQuestion(index)}
              >
                {index + 1}
              </button>
            ))}
          </div>

          {currentQuestion === quizQuestions.length - 1 ? (
            <button
              className="btn-primary"
              onClick={handleSubmit}
            >
              Submit Quiz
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

        <div className="unanswered-count">
          {Object.keys(selectedAnswers).length}/{quizQuestions.length} answered
        </div>
      </div>
    </div>
  )
}
