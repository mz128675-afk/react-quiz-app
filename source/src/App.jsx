import { useEffect, useRef, useState } from 'react'
import { questions, TIME_PER_QUESTION } from './questions.js'

const BEST_SCORE_KEY = 'react-quiz-app-best-score'
const LETTERS = ['A', 'B', 'C', 'D']

function loadBestScore() {
  try {
    const saved = window.localStorage.getItem(BEST_SCORE_KEY)
    return saved === null ? 0 : Number(saved)
  } catch {
    return 0
  }
}

function messageForScore(score, total) {
  const ratio = score / total
  if (ratio === 1) return { title: 'Perfect score!', text: '10 out of 10 — outstanding! You know your stuff.' }
  if (ratio >= 0.8) return { title: 'Excellent!', text: 'Great job — you really know web development.' }
  if (ratio >= 0.6) return { title: 'Good work!', text: 'Solid score. A little revision and you will ace it.' }
  if (ratio >= 0.4) return { title: 'Keep practising!', text: 'You got the basics — try again and beat this score.' }
  return { title: 'Good try!', text: 'Every expert was once a beginner. Play again and learn from the review below.' }
}

export default function App() {
  const [screen, setScreen] = useState('start') // 'start' | 'quiz' | 'result'
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState(null) // null = not answered yet, -1 = time ran out
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState([]) // { selected, correct, timedOut }
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION)
  const [best, setBest] = useState(loadBestScore)
  const [isNewBest, setIsNewBest] = useState(false)
  const advanceTimer = useRef(null)

  const question = questions[current]
  const total = questions.length

  // Per-question countdown: ticks once a second while the question is unanswered.
  useEffect(() => {
    if (screen !== 'quiz' || selected !== null) return undefined
    if (timeLeft <= 0) {
      handleTimeout()
      return undefined
    }
    const id = window.setInterval(() => {
      setTimeLeft((t) => t - 1)
    }, 1000)
    return () => window.clearInterval(id)
  }, [screen, selected, timeLeft, current])

  // Clear any pending auto-advance when the component unmounts.
  useEffect(() => () => window.clearTimeout(advanceTimer.current), [])

  function startQuiz() {
    window.clearTimeout(advanceTimer.current)
    setCurrent(0)
    setSelected(null)
    setScore(0)
    setAnswers([])
    setTimeLeft(TIME_PER_QUESTION)
    setIsNewBest(false)
    setScreen('quiz')
  }

  function recordAnswer(picked, finalScore) {
    setAnswers((prev) => [
      ...prev,
      { selected: picked, correct: picked === question.answer, timedOut: picked === null },
    ])
    if (picked === question.answer) {
      setScore(finalScore)
    }
  }

  function moveNext(finalScore) {
    if (current + 1 < total) {
      setCurrent((c) => c + 1)
      setSelected(null)
      setTimeLeft(TIME_PER_QUESTION)
    } else {
      finishQuiz(finalScore)
    }
  }

  function finishQuiz(finalScore) {
    if (finalScore > best) {
      setBest(finalScore)
      setIsNewBest(true)
      try {
        window.localStorage.setItem(BEST_SCORE_KEY, String(finalScore))
      } catch {
        // localStorage may be unavailable — the score still shows on screen.
      }
    }
    setScreen('result')
  }

  function handleSelect(index) {
    if (selected !== null) return
    const finalScore = index === question.answer ? score + 1 : score
    setSelected(index)
    recordAnswer(index, finalScore)
    advanceTimer.current = window.setTimeout(() => moveNext(finalScore), 1500)
  }

  function handleTimeout() {
    if (selected !== null) return
    setSelected(-1)
    recordAnswer(null, score)
    advanceTimer.current = window.setTimeout(() => moveNext(score), 1500)
  }

  function optionClass(index) {
    if (selected === null) return 'option'
    if (index === question.answer) return 'option correct'
    if (index === selected) return 'option wrong'
    return 'option dimmed'
  }

  function feedbackText() {
    if (selected === null) return ''
    if (selected === -1) return `Time's up! The correct answer was ${question.options[question.answer]}.`
    if (selected === question.answer) return 'Correct! Well done.'
    return `Not quite — the correct answer was ${question.options[question.answer]}.`
  }

  const result = messageForScore(score, total)

  return (
    <div className="page">
      <header className="hero">
        <h1>React Quiz App</h1>
        <p>10 questions about HTML, CSS, JavaScript, React, Python &amp; databases</p>
        <div className="stat-cards">
          <div className="stat">
            <span className="stat-label">Questions</span>
            <span className="stat-value">{total}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Time per question</span>
            <span className="stat-value">{TIME_PER_QUESTION}s</span>
          </div>
          <div className="stat">
            <span className="stat-label">Best score</span>
            <span className="stat-value">{best} / {total}</span>
          </div>
        </div>
      </header>

      <main className="card">
        {screen === 'start' && (
          <div className="start-screen">
            <div className="quiz-icon">?</div>
            <h2>Test your knowledge</h2>
            <p className="muted">
              Answer {total} multiple-choice questions. You get {TIME_PER_QUESTION} seconds
              for each question — answer fast, but think first! Your best score is saved
              in your browser.
            </p>
            <div className="category-tags">
              {[...new Set(questions.map((q) => q.category))].map((category) => (
                <span key={category} className="tag">{category}</span>
              ))}
            </div>
            <button className="btn-primary" onClick={startQuiz}>
              Start Quiz
            </button>
            {best > 0 && (
              <p className="muted best-note">Your best score so far: {best} / {total}</p>
            )}
          </div>
        )}

        {screen === 'quiz' && (
          <div className="quiz-screen">
            <div className="quiz-top">
              <span>Question {current + 1} of {total}</span>
              <span>Score: {score}</span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${((current + (selected !== null ? 1 : 0)) / total) * 100}%` }}
              />
            </div>

            <div className="timer-row">
              <div className="timer-bar">
                <div
                  className={`timer-fill ${timeLeft <= 5 ? 'timer-low' : ''}`}
                  style={{ width: `${(timeLeft / TIME_PER_QUESTION) * 100}%` }}
                />
              </div>
              <span className={`timer-text ${timeLeft <= 5 ? 'timer-low-text' : ''}`}>
                {timeLeft}s
              </span>
            </div>

            <span className="category-badge">{question.category}</span>
            <h2 className="question-text">{question.question}</h2>

            <div className="options">
              {question.options.map((option, index) => (
                <button
                  key={option}
                  type="button"
                  className={optionClass(index)}
                  onClick={() => handleSelect(index)}
                  disabled={selected !== null}
                >
                  <span className="option-letter">{LETTERS[index]}</span>
                  <span>{option}</span>
                </button>
              ))}
            </div>

            {selected !== null && (
              <p className={`feedback ${selected === question.answer ? 'feedback-correct' : 'feedback-wrong'}`}>
                {feedbackText()}
              </p>
            )}
          </div>
        )}

        {screen === 'result' && (
          <div className="result-screen">
            <div className="score-circle">
              <span className="score-number">{score}</span>
              <span className="score-total">/ {total}</span>
            </div>
            {isNewBest && <span className="new-best">New best score!</span>}
            <h2>{result.title}</h2>
            <p className="muted">{result.text}</p>
            <p className="result-percent">
              {Math.round((score / total) * 100)}% correct
            </p>
            <button className="btn-primary" onClick={startQuiz}>
              Play Again
            </button>

            <h3 className="review-heading">Review your answers</h3>
            <ol className="review-list">
              {questions.map((q, index) => {
                const a = answers[index] || {}
                return (
                  <li key={q.question} className={a.correct ? 'review-correct' : 'review-wrong'}>
                    <p className="review-question">
                      <span className="review-mark">{a.correct ? '✓' : '✗'}</span>
                      {q.question}
                    </p>
                    <p className="review-detail">
                      Your answer:{' '}
                      {a.timedOut
                        ? 'No answer (time ran out)'
                        : q.options[a.selected]}
                    </p>
                    {!a.correct && (
                      <p className="review-detail">
                        Correct answer: {q.options[q.answer]}
                      </p>
                    )}
                    <p className="review-explain">{q.explanation}</p>
                  </li>
                )
              })}
            </ol>
          </div>
        )}
      </main>

      <footer className="footer">
        Built with React 19 + Vite — Project #11 in Mirza Zubair&apos;s GitHub portfolio
      </footer>
    </div>
  )
}
