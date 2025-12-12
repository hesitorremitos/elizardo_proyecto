import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import './i18n/config'
import './styles/globals.css'
import './App.css'

import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Motorcycles from './pages/Motorcycles'
import Bicycles from './pages/Bicycles'
import Contact from './pages/Contact'

function App() {
  const { i18n } = useTranslation()
  const [isDarkTheme, setIsDarkTheme] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'dark') {
      setIsDarkTheme(true)
      document.body.classList.add('dark-theme')
    }
  }, [])

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language')
    if (savedLanguage) {
      i18n.changeLanguage(savedLanguage)
    }
  }, [i18n])

  const handleThemeToggle = () => {
    const newTheme = !isDarkTheme
    setIsDarkTheme(newTheme)

    if (newTheme) {
      document.body.classList.add('dark-theme')
      localStorage.setItem('theme', 'dark')
    } else {
      document.body.classList.remove('dark-theme')
      localStorage.setItem('theme', 'light')
    }
  }

  const handleLanguageChange = (language: string) => {
    i18n.changeLanguage(language)
    localStorage.setItem('language', language)
  }

  return (
    <Router>
      <div className="app">
        <Header
          isDarkTheme={isDarkTheme}
          onThemeToggle={handleThemeToggle}
          onLanguageChange={handleLanguageChange}
          currentLanguage={i18n.language}
        />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/motorcycles" element={<Motorcycles />} />
            <Route path="/bicycles" element={<Bicycles />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  )
}

export default App
