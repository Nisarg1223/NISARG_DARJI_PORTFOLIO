import React, { useState, useEffect, useRef } from 'react'
import introImage from '../assets/Cobalt Blue NISARG Editorial Portrait Transparent.png'
import introBgImage from '../assets/intro_background.png'

const IntroLoader = ({ onComplete }) => {
  const [isExiting, setIsExiting] = useState(false)
  const exitTimeoutRef = useRef(null)
  const hasFinishedRef = useRef(false)

  const handleEnter = () => {
    if (hasFinishedRef.current) return
    hasFinishedRef.current = true
    setIsExiting(true)

    if (exitTimeoutRef.current) {
      clearTimeout(exitTimeoutRef.current)
    }

    exitTimeoutRef.current = setTimeout(() => {
      if (onComplete) onComplete()
    }, 900)
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === 'Escape') {
        handleEnter()
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      if (exitTimeoutRef.current) {
        clearTimeout(exitTimeoutRef.current)
        exitTimeoutRef.current = null
      }
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <div className={`intro-loader-fullscreen ${isExiting ? 'is-exiting-up' : ''}`}>
      <img
        src={introBgImage}
        alt=""
        className="intro-bg-fullscreen"
        aria-hidden="true"
      />
      <img
        src={introImage}
        alt="Nisarg Darji"
        className="intro-video-fullscreen intro-image-fullscreen"
      />

      {/* Stylish Enter Button */}
      <button
        type="button"
        className="intro-enter-btn"
        onClick={handleEnter}
        aria-label="Enter Portfolio"
      >
        <span className="intro-enter-text">ENTER</span>
        <span className="intro-enter-arrow" aria-hidden="true">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </span>
      </button>
    </div>
  )
}

export default IntroLoader
