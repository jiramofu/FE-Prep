import { useState, useEffect } from 'react'
import Header from './components/Header'
import HomePage from './components/HomePage'
import StudyGuide from './components/StudyGuide'
import QuizMode from './components/QuizMode'
import ExamMode from './components/ExamMode'
import ProgressTracker from './components/ProgressTracker'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [progress, setProgress] = useState({})
  const [quizHistory, setQuizHistory] = useState([])

  // Load progress from localStorage on mount
  useEffect(() => {
    const savedProgress = localStorage.getItem('fe-prep-progress')
    const savedHistory = localStorage.getItem('fe-prep-history')

    if (savedProgress) setProgress(JSON.parse(savedProgress))
    if (savedHistory) setQuizHistory(JSON.parse(savedHistory))
  }, [])

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('fe-prep-progress', JSON.stringify(progress))
  }, [progress])

  useEffect(() => {
    localStorage.setItem('fe-prep-history', JSON.stringify(quizHistory))
  }, [quizHistory])

  const handlePageChange = (page, topic = null) => {
    setCurrentPage(page)
    setSelectedTopic(topic)
  }

  const handleQuizComplete = (topicId, score, totalQuestions) => {
    const timestamp = new Date().toISOString()

    setProgress(prev => ({
      ...prev,
      [topicId]: {
        attempted: (prev[topicId]?.attempted || 0) + 1,
        lastScore: score,
        bestScore: Math.max(prev[topicId]?.bestScore || 0, score),
        lastAttempted: timestamp
      }
    }))

    setQuizHistory(prev => [...prev, {
      topicId,
      score,
      totalQuestions,
      timestamp
    }])
  }

  return (
    <div className="app">
      <Header onNavigate={handlePageChange} />
      <main className="main-content">
        {currentPage === 'home' && <HomePage onNavigate={handlePageChange} />}
        {currentPage === 'study' && <StudyGuide topic={selectedTopic} onNavigate={handlePageChange} />}
        {currentPage === 'quiz' && <QuizMode topic={selectedTopic} onNavigate={handlePageChange} onComplete={handleQuizComplete} progress={progress} />}
        {currentPage === 'exam' && <ExamMode onNavigate={handlePageChange} onComplete={handleQuizComplete} />}
        {currentPage === 'progress' && <ProgressTracker progress={progress} quizHistory={quizHistory} onNavigate={handlePageChange} />}
      </main>
    </div>
  )
}

export default App
