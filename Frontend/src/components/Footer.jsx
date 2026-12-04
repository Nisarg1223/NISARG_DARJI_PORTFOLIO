import React, { useState, useEffect } from 'react'
import stylishNisargImg from '../assets/Stylish_nisarg.png'
import './Footer.css'

export default function Footer({ onScrollToSection, onNavigate }) {
  const [copied, setCopied] = useState(false)
  const [istTime, setIstTime] = useState('')

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date())
        setIstTime(`${formatted} IST`)
      } catch {
        setIstTime('IST')
      }
    }
    updateClock()
    const id = setInterval(updateClock, 30000)
    return () => clearInterval(id)
  }, [])

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText('darjinisarg49@gmail.com').then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2200)
      }).catch(() => {})
    }
  }

  return (
    <footer className="awwwards-footer">
      <div className="aw-footer-glow" aria-hidden="true"></div>

      {/* 1. Kinetic Status Ticker */}
      <div className="aw-footer-marquee" aria-hidden="true">
        <div className="aw-marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="aw-marquee-group">
              <span className="aw-marquee-item">
                <span className="aw-live-dot"></span>
                AVAILABLE FOR FULL-STACK &amp; CREATIVE DEV ROLES
              </span>
              <span className="aw-marquee-item">
                <span className="aw-live-dot"></span>
                BASED IN AHMEDABAD, INDIA
              </span>
              <span className="aw-marquee-item">
                <span className="aw-live-dot"></span>
                REACT &bull; GSAP &bull; NODE.JS &bull; AI AGENTS
              </span>
              <span className="aw-marquee-item">
                <span className="aw-live-dot"></span>
                LET&apos;S BUILD SOMETHING UNFORGETTABLE
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Main Editorial Grid */}
      <div className="aw-footer-inner">
        <div className="aw-footer-grid">
          {/* Left Column: Stylish Nisarg Portrait + Live Metadata */}
          <div className="aw-footer-portrait-col">
            <div className="aw-portrait-frame">
              <img src={stylishNisargImg} alt="Nisarg Darji Editorial Portrait" />
              <div className="aw-portrait-badge">
                <span className="aw-live-dot"></span>
                <span>NISARG DARJI</span>
              </div>
            </div>

            <div className="aw-meta-row">
              <div className="aw-meta-item">
                <span className="aw-meta-label">LOCAL TIME</span>
                <span className="aw-meta-value">{istTime || 'AHMEDABAD, IN'}</span>
              </div>
              <div className="aw-meta-item">
                <span className="aw-meta-label">LOCATION</span>
                <span className="aw-meta-value">Ahmedabad, India</span>
              </div>
              <div className="aw-meta-item">
                <span className="aw-meta-label">FOCUS</span>
                <span className="aw-meta-value">Full-Stack &amp; Motion</span>
              </div>
            </div>
          </div>

          {/* Right Column: Giant Statement CTA + Navigation Matrix */}
          <div className="aw-footer-content-col">
            <div>
              <h2 className="aw-footer-headline">
                LET&apos;S BUILD<br />
                SOMETHING <span className="is-accent">iconic.</span>
              </h2>
            </div>

            <div className="aw-email-action-row">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=darjinisarg49@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="aw-email-pill"
              >
                <span>darjinisarg49@gmail.com</span>
                <span aria-hidden="true">↗</span>
              </a>

              <button
                type="button"
                className={`aw-copy-btn ${copied ? 'is-copied' : ''}`}
                onClick={handleCopyEmail}
              >
                {copied ? 'COPIED ✓' : 'COPY EMAIL'}
              </button>
            </div>

            <div className="aw-nav-columns">
              <div className="aw-nav-col">
                <span className="aw-nav-heading">EXPLORE</span>
                <a
                  href="#home"
                  onClick={(e) => { e.preventDefault(); onScrollToSection('#home') }}
                  className="aw-nav-link"
                >
                  Home
                </a>
                <a
                  href="https://github.com/Nisarg1223/my-live-projects"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aw-nav-link"
                >
                  Live Projects ↗
                </a>
                <a
                  href="#about"
                  onClick={(e) => { e.preventDefault(); onScrollToSection('#about') }}
                  className="aw-nav-link"
                >
                  About
                </a>
                <a
                  href="/interest"
                  onClick={(e) => { e.preventDefault(); onNavigate('/interest') }}
                  className="aw-nav-link"
                >
                  Interest
                </a>
                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); onScrollToSection('#contact') }}
                  className="aw-nav-link"
                >
                  Contact
                </a>
              </div>

              <div className="aw-nav-col">
                <span className="aw-nav-heading">SOCIALS</span>
                <a
                  href="https://github.com/Nisarg1223"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aw-nav-link"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/nisarg-darji-008106343?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aw-nav-link"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aw-nav-link"
                >
                  Instagram ↗
                </a>
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aw-nav-link"
                >
                  YouTube ↗
                </a>
              </div>

              <div className="aw-nav-col">
                <span className="aw-nav-heading">DIRECT</span>
                <a
                  href="https://store.landonorris.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aw-nav-link"
                >
                  Resume ↗
                </a>
                <a href="tel:+918320377379" className="aw-nav-link">
                  +91 8320377379
                </a>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=darjinisarg49@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aw-nav-link"
                >
                  Business Enquiries ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Screen-Filling Giant Wordmark Signature */}
      <div className="aw-giant-wordmark-wrap" aria-hidden="true">
        <h2 className="aw-giant-wordmark">NISARG DARJI</h2>
      </div>

      {/* 4. Colophon & Back-to-Top Bar */}
      <div className="aw-footer-bottom">
        <div className="aw-footer-bottom-left">
          <span>&copy; 2026 NISARG DARJI. ALL RIGHTS RESERVED.</span>
          <span>DESIGNED &amp; CODED WITH PRECISION</span>
        </div>

        <button
          type="button"
          className="aw-back-top-btn"
          onClick={() => onScrollToSection('#home')}
        >
          <span>BACK TO TOP</span>
          <span aria-hidden="true">&uarr;</span>
        </button>
      </div>
    </footer>
  )
}
