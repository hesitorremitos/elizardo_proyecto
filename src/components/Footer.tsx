import { useTranslation } from 'react-i18next'
import { Facebook, Instagram, Twitter } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  const { t } = useTranslation()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>ROCKBROS</h3>
            <p>{t('footer.company')}</p>
          </div>

          <div className="footer-section">
            <h4>{t('nav.home')}</h4>
            <ul>
              <li>{t('footer.address')}</li>
              <li>{t('footer.phone')}</li>
              <li>{t('footer.email')}</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Redes Sociales</h4>
            <div className="social-links">
              <a href="#" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {currentYear} ROCKBROS. {t('footer.company')}.
          </p>
        </div>
      </div>
    </footer>
  )
}
