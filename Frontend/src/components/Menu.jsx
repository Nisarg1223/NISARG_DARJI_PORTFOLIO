import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import socialImage1 from '../assets/social_image_1.jpeg'
import socialImage2 from '../assets/social_image_2.png'
import socialImage3 from '../assets/social_image_3.jpeg'
import socialImage4 from '../assets/social_image_4.jpeg'
import './Menu.css'

const Menu = ({ isOpen, onClose, onNavigate }) => {
  const overlayRef = useRef(null)
  const cardsRef = useRef([])
  const footerRef = useRef(null)
  const [activeLink, setActiveLink] = useState('HOME')
  const [hoveredLink, setHoveredLink] = useState(null)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'

      gsap.fromTo(
        overlayRef.current,
        { y: '-100%', autoAlpha: 1 },
        { y: '0%', duration: 0.55, ease: 'power4.out' }
      )

      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 48, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.08, ease: 'back.out(1.3)', delay: 0.18 }
      )

      gsap.fromTo(
        footerRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', delay: 0.4 }
      )
    } else {
      document.body.style.overflow = ''

      gsap.to(overlayRef.current, {
        y: '-100%',
        duration: 0.45,
        ease: 'power3.inOut',
        onComplete: () => {
          gsap.set(overlayRef.current, { autoAlpha: 0 })
        },
      })
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const handleLinkClick = (e, item) => {
    if (e) e.preventDefault()
    setActiveLink(item.label)
    onClose()

    if (item.isExternal) {
      window.open(item.href, '_blank', 'noopener,noreferrer')
      return
    }

    if (onNavigate) {
      setTimeout(() => {
        onNavigate(item.href)
      }, 150)
    } else {
      setTimeout(() => {
        const el = document.querySelector(item.href)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      }, 150)
    }
  }

  const menuCards = [
    {
      num: '01',
      label: 'HOME',
      desc: 'Main stage, hero & story',
      href: '#home',
      isExternal: false,
      image: socialImage1,
      artBg: '#2340C8',
      tilt: '-2.2deg',
    },
    {
      num: '02',
      label: 'LIVE PROJECTS',
      desc: 'Shipped builds & experiments',
      href: 'https://github.com/Nisarg1223/my-live-projects',
      isExternal: true,
      image: socialImage2,
      artBg: '#DF5431',
      tilt: '1.6deg',
    },
    {
      num: '03',
      label: 'INTEREST',
      desc: 'Space, geopolitics & coding',
      href: '/interest',
      isExternal: false,
      image: socialImage3,
      artBg: '#F2B738',
      tilt: '-1.5deg',
    },
    {
      num: '04',
      label: 'CONTACT',
      desc: "Let's build something great",
      href: '#contact',
      isExternal: false,
      image: socialImage4,
      artBg: '#5698CF',
      tilt: '2.1deg',
    },
  ]

  return (
    <div ref={overlayRef} className="menu-overlay menu-deck-overlay">
      <div className="menu-deck-grain" aria-hidden="true"></div>

      {/* Top Header */}
      <header className="menu-deck-header">
        <div className="menu-deck-brand">
          {/* Tactile Mug Emblem */}
          <svg className="menu-deck-mug" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="8" y="10" width="26" height="30" rx="5" fill="#F6F1E6" stroke="#D5CBB8" strokeWidth="1.5" />
            <path d="M34 16H39C41.7614 16 44 18.2386 44 21V26C44 28.7614 41.7614 31 39 31H34" stroke="#F6F1E6" strokeWidth="4" strokeLinecap="round" />
            <path d="M14 25C16.5 21.5 25.5 21.5 28 25C25.5 28.5 16.5 28.5 14 25Z" stroke="#6E6557" strokeWidth="1.5" fill="none" />
            <circle cx="21" cy="25" r="2.2" fill="#6E6557" />
          </svg>

          <div className="menu-deck-brand-text">
            <span>NISARG.md</span>
            <span className="menu-deck-dot" aria-hidden="true"></span>
            <span className="menu-deck-sub">— index</span>
          </div>
        </div>

        <button
          type="button"
          className="menu-deck-close-pill"
          onClick={onClose}
          title="Close Menu"
        >
          <span>index</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </header>

      {/* Center Stage: 4 Big Cards */}
      <main className="menu-deck-stage">
        <div className="menu-deck-grid">
          {menuCards.map((item, index) => {
            const isSelected = activeLink === item.label
            const isDimmed = hoveredLink !== null && hoveredLink !== item.label

            return (
              <button
                key={item.label}
                type="button"
                ref={(el) => (cardsRef.current[index] = el)}
                className={`menu-deck-card ${isSelected ? 'is-active' : ''}`}
                style={{
                  '--card-tilt': item.tilt,
                  opacity: isDimmed ? 0.65 : 1,
                }}
                onMouseEnter={() => setHoveredLink(item.label)}
                onMouseLeave={() => setHoveredLink(null)}
                onClick={(e) => handleLinkClick(e, item)}
              >
                <div className="menu-deck-card-art" style={{ '--art-bg': item.artBg }}>
                  <img src={item.image} alt={item.label} />
                </div>

                <div className="menu-deck-card-body">
                  <span className="menu-deck-card-num">{item.num}</span>
                  <h2 className="menu-deck-card-title">{item.label}</h2>
                  <p className="menu-deck-card-desc">{item.desc}</p>
                </div>
              </button>
            )
          })}
        </div>
      </main>

      {/* Minimal Footer */}
      <footer ref={footerRef} className="menu-deck-footer">
        <div className="menu-deck-footer-left">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=darjinisarg49@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="menu-deck-footer-link"
          >
            BUSINESS ENQUIRIES
          </a>
          <a
            href="https://store.landonorris.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="menu-deck-footer-link"
          >
            RESUME
          </a>
        </div>

        <div className="menu-deck-socials">
          <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">TIKTOK</a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">INSTAGRAM</a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">YOUTUBE</a>
          <a href="https://twitch.tv" target="_blank" rel="noopener noreferrer">TWITCH</a>
        </div>
      </footer>
    </div>
  )
}

export default Menu
