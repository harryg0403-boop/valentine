import React, { useEffect, useState, useRef } from 'react'
import confetti from 'canvas-confetti'
import html2pdf from 'html2pdf.js'
import './Valentine.css'
import photo1 from '../assets/valentine/1000309317.jpg'
import photo2 from '../assets/valentine/1000309320.jpg'
import photo3 from '../assets/valentine/1000309325.jpg'
import photo4 from '../assets/valentine/1000309326.jpg'
import sahibaMusic from '../assets/valentine/Sahiba(KoshalWorld.Com).mp3'

const romanticQuotes = [
  "You are my favorite adventure.",
  "My heart chose you before my mind understood why.",
  "In your eyes, I found my home.",
  "You make my heart race and my soul smile.",
  "Forever isn't long enough with you.",
  "I love you more than my favorite song.",
  "You're the best decision I never planned to make.",
  "With you, I found my forever.",
  "You are my today and all of my tomorrows.",
  "I fell in love with your heart first.",
  "Every moment with you is a treasure.",
  "You are my greatest blessing."
]

export default function Valentine() {
  const [passwordMode, setPasswordMode] = useState(true)
  const [passwordInput, setPasswordInput] = useState('')
  const [passwordError, setPasswordError] = useState(false)
  const [showIntro, setShowIntro] = useState(true)
  const [revealed, setRevealed] = useState(false)
  const [index, setIndex] = useState(0)
  const [redMode, setRedMode] = useState(false)
  const [notNowDisabled, setNotNowDisabled] = useState(false)
  const [notNowStyle, setNotNowStyle] = useState({})
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [currentQuote, setCurrentQuote] = useState(romanticQuotes[0])
  const images = [photo1, photo2, photo3, photo4]

  const moveIntervalRef = useRef(null)
  const moveTimeoutRef = useRef(null)
  const audioRef = useRef(null)
  const cardRef = useRef(null)
  const touchStartXRef = useRef(0)
  const [heartCount, setHeartCount] = useState(15)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % images.length), 4000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    function updateHearts() {
      const w = window.innerWidth || 1024
      setHeartCount(w < 576 ? 6 : 15)
    }
    updateHearts()
    window.addEventListener('resize', updateHearts)
    return () => window.removeEventListener('resize', updateHearts)
  }, [])

  useEffect(() => {
    return () => {
      if (moveIntervalRef.current) clearInterval(moveIntervalRef.current)
      if (moveTimeoutRef.current) clearTimeout(moveTimeoutRef.current)
    }
  }, [])

  const handlePrev = () => setIndex((i) => (i - 1 + images.length) % images.length)
  const handleNext = () => setIndex((i) => (i + 1) % images.length)

  const handlePasswordSubmit = (e) => {
    e.preventDefault()
    if (passwordInput === '31Dec2025') {
      setPasswordMode(false)
      setPasswordError(false)
    } else {
      setPasswordError(true)
      setPasswordInput('')
    }
  }

  const handleYes = () => {
    // Confetti burst
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff4d6d', '#ff6b6b', '#ffd1dc', '#fff', '#ff9fb1']
    })
    // Autoplay music when she accepts
    if (audioRef.current) {
      try {
        audioRef.current.currentTime = 0
        const p = audioRef.current.play()
        if (p && typeof p.then === 'function') p.catch(() => {})
        setMusicPlaying(true)
      } catch (e) {
        // ignore autoplay errors
      }
    }
    setShowIntro(false)
    setRevealed(true)
  }

  const startRoam = () => {
    // start roaming and red theme
    if (moveIntervalRef.current) clearInterval(moveIntervalRef.current)
    setRedMode(true)
    setNotNowDisabled(true)

    const moveOnce = () => {
      const w = window.innerWidth || 800
      const h = window.innerHeight || 600
      const x = Math.floor(Math.random() * Math.max(100, w - 160)) + 10
      const y = Math.floor(Math.random() * Math.max(50, h - 80)) + 10
      setNotNowStyle({ position: 'fixed', left: `${x}px`, top: `${y}px`, zIndex: 9999 })
    }

    moveOnce()
    moveIntervalRef.current = setInterval(moveOnce, 600)

    // stop after a few seconds and restore
    if (moveTimeoutRef.current) clearTimeout(moveTimeoutRef.current)
    moveTimeoutRef.current = setTimeout(() => {
      if (moveIntervalRef.current) { clearInterval(moveIntervalRef.current); moveIntervalRef.current = null }
      setRedMode(false)
      setNotNowDisabled(false)
      setNotNowStyle({})
    }, 5000)
  }

  const handleNotNowEnter = () => {
    // Trigger roam when user tries to hover/catch the button
    startRoam()
  }

  // Touch handlers for slideshow (mobile swipe)
  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    const endX = e.changedTouches[0].clientX
    const diff = touchStartXRef.current - endX
    const threshold = 50
    if (diff > threshold) {
      handleNext()
    } else if (diff < -threshold) {
      handlePrev()
    }
  }

  const handleNo = () => setShowIntro(false)

  const toggleMusic = () => {
    if (audioRef.current) {
      if (musicPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play().catch(() => {})
      }
      setMusicPlaying(!musicPlaying)
    }
  }

  const getNewQuote = () => {
    const randomIndex = Math.floor(Math.random() * romanticQuotes.length)
    setCurrentQuote(romanticQuotes[randomIndex])
  }

  const downloadPDF = () => {
    const element = cardRef.current
    const opt = {
      margin: 10,
      filename: 'valentine-love-letter.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
    }
    html2pdf().set(opt).from(element).save()
  }

  const message = `Hey Apurva,

It's Harshal — I love you more than words can say.

You have filled my life with light and warmth. Your laughter is my favorite song, your kindness is my steady comfort, and the quiet, simple moments we share are the ones I treasure most. I made this little page to celebrate you and to remind you how deeply loved and cherished you are.

Forever and always,
With all my heart,
Harshal`

  // Password overlay
  if (passwordMode) {
    return (
      <div className="valentine-page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="password-overlay-card">
          <h2>🔐 This message is for someone special</h2>
          <p>Enter the password to unlock this Valentine's message</p>
          <form onSubmit={handlePasswordSubmit}>
            <input
              type="password"
              placeholder="Enter password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              className={`password-input ${passwordError ? 'error' : ''}`}
              autoFocus
            />
            <button type="submit" className="btn btn-danger">Unlock 💕</button>
          </form>
          {passwordError && <p className="password-error">Incorrect password. Try again! 💔</p>}
          <p style={{ fontSize: '0.9rem', color: '#999', marginTop: '1rem' }}>Format: DDMmmYYYY (e.g., 31Dec2025)</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`valentine-page ${redMode ? 'red-mode-active' : ''}`}>
      <div className="decor" aria-hidden="true">
        <div className="hearts" />
        <div className="falling-hearts">
          {[...Array(heartCount)].map((_, i) => (
            <div key={i} className="falling-heart" style={{ left: `${Math.random() * 100}%`, animationDelay: `${i * 0.3}s` }}>❤️</div>
          ))}
        </div>
      </div>

      {/* Music control */}
      <button className="music-toggle" onClick={toggleMusic} title={musicPlaying ? 'Pause Music' : 'Play Music'}>
        {musicPlaying ? '🔊' : '🔇'} Music
      </button>
      <audio ref={audioRef} loop>
        <source src={sahibaMusic} type="audio/mpeg" />
      </audio>

      {showIntro && (
        <div className={`intro-overlay ${redMode ? 'red-mode' : ''}`} role="dialog" aria-modal="true">
          <div className={`intro-card text-center p-4 ${redMode ? 'card-red' : ''}`}>
            <h2 className="mb-3">Would you love me?</h2>
            <p className="lead mb-4">Apurva — will you be my Valentine?</p>

            <div className="d-flex justify-content-center gap-3">
              <button className="btn btn-danger btn-lg" onClick={handleYes}>Yes 💕</button>
              <button
                className={`btn btn-outline-secondary btn-lg not-now-btn ${redMode ? 'not-now-red' : ''}`}
                onClick={handleNo}
                onMouseEnter={handleNotNowEnter}
                style={notNowStyle}
                disabled={notNowDisabled}
              >
                Not now
              </button>
            </div>
          </div>
        </div>
      )}

      <div className={`valentine-card card mx-auto mt-4 p-4 pastel-card ${showIntro ? 'blurred' : ''}`} ref={cardRef}>
        <h1 className="text-center mb-3">Happy Valentine's Day 💌</h1>

        <div className="toolbar d-flex justify-content-end gap-2 mb-3 flex-wrap">
          <button
            className="btn btn-outline-primary btn-sm"
            onClick={() => navigator.clipboard.writeText(window.location.href)}
          >
            Copy Link 🔗
          </button>

          <button className="btn btn-outline-secondary btn-sm" onClick={downloadPDF}>
            Download PDF 📄
          </button>

          <button className="btn btn-primary btn-sm" onClick={() => setRevealed((r) => !r)}>
            {revealed ? 'Hide' : 'Reveal'} Message 💌
          </button>
        </div>

        {/* Love Quotes Section */}
        <div className="love-quotes-section mb-4 p-3" style={{ background: 'rgba(255, 77, 109, 0.05)', borderRadius: '10px', borderLeft: '4px solid #ff4d6d' }}>
          <p className="sparkle-text" style={{ fontSize: '1.2rem', color: '#7a0014', fontStyle: 'italic', marginBottom: '0.5rem' }}>
            ✨ {currentQuote} ✨
          </p>
          <button className="btn btn-sm btn-outline-danger" onClick={getNewQuote}>Get Another Quote 💭</button>
        </div>

        <div className={`message ${revealed ? 'show' : ''}`}>
          {revealed ? (
            message.split('\n\n').map((p, i) => (
              <p key={i} className="sparkle-text">{p}</p>
            ))
          ) : (
            <p className="lead">Click "Reveal Message" to see the full letter.</p>
          )}
        </div>

        <div className="slideshow mt-4">
          <img src={images[index]} alt={`Photo ${index + 1}`} className="d-block w-100 rounded" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} />

          <div className="slideshow-controls d-flex justify-content-between mt-2">
            <button className="btn btn-sm btn-outline-primary" onClick={handlePrev}>Prev</button>
            <button className="btn btn-sm btn-outline-primary" onClick={handleNext}>Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}
