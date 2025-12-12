import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X, Sun, Moon, Search, User } from 'lucide-react'
import './Header.css'

interface HeaderProps {
  isDarkTheme: boolean
  onThemeToggle: () => void
  onLanguageChange: (lang: string) => void
  currentLanguage: string
}

export default function Header({
  isDarkTheme,
  onThemeToggle,
  onLanguageChange,
  currentLanguage,
}: HeaderProps) {
  const { t } = useTranslation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="header-top">
        <div className="header-top-container">
          <Link to="/" className="logo" onClick={closeMenu}>
            <div className="logo-icon">RB</div>
            <span>ROCKBROS</span>
          </Link>

          <div className="search-bar">
            <input
              type="text"
              placeholder="Buscar..."
              className="search-input"
              disabled
            />
            <Search size={20} className="search-icon" />
          </div>

          <button
            className="user-icon-btn"
            aria-label="User account"
          >
            <User size={24} />
          </button>
        </div>
      </div>

      <div className="header-bottom">
        <div className="header-nav-container">
          <button
            className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>

          <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
            <Link to="/" onClick={closeMenu}>
              {t('nav.home')}
            </Link>
            <Link to="/motorcycles" onClick={closeMenu}>
              {t('nav.motorcycles')}
            </Link>
            <Link to="/bicycles" onClick={closeMenu}>
              {t('nav.bicycles')}
            </Link>
            <Link to="/contact" onClick={closeMenu}>
              {t('nav.contact')}
            </Link>
          </nav>

          <div className="header-controls">
            <div className="language-selector">
              <select
                value={currentLanguage}
                onChange={(e) => onLanguageChange(e.target.value)}
                className="select-control"
              >
                <option value="es">ES</option>
                <option value="en">EN</option>
              </select>
            </div>

            <button
              className="theme-toggle"
              onClick={onThemeToggle}
              aria-label="Toggle theme"
              title={isDarkTheme ? 'Light theme' : 'Dark theme'}
            >
              {isDarkTheme ? (
                <Sun size={20} />
              ) : (
                <Moon size={20} />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
