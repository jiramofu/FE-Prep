import './Header.css'

export default function Header({ onNavigate }) {
  return (
    <header className="header">
      <div className="header-container">
        <h1 className="header-title" onClick={() => onNavigate('home')}>
          📚 FE Civil Exam Tutor
        </h1>
        <nav className="nav-menu">
          <button className="nav-btn" onClick={() => onNavigate('home')}>Home</button>
          <button className="nav-btn" onClick={() => onNavigate('progress')}>Progress</button>
        </nav>
      </div>
    </header>
  )
}
