import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import './Contact.css'

interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
}

export default function Contact() {
  const { t } = useTranslation()
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const [submittedData, setSubmittedData] = useState<ContactFormData | null>(null)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.message) {
      alert('Por favor completa todos los campos requeridos')
      return
    }

    setSubmittedData(formData)
    setIsSubmitted(true)
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
    })

    setTimeout(() => {
      alert('Formulario enviado correctamente')
    }, 500)
  }

  return (
    <div className="contact-page">
      <div className="page-header">
        <h1>{t('contact.title')}</h1>
      </div>

      <div className="container">
        <div className="contact-layout">
          <div className="contact-form-section">
            <h2>Formulario de Contacto</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">{t('contact.form.name')} *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder={t('contact.form.namePlaceholder')}
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">{t('contact.form.email')} *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder={t('contact.form.emailPlaceholder')}
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">{t('contact.form.phone')}</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder={t('contact.form.phonePlaceholder')}
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">{t('contact.form.message')} *</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder={t('contact.form.messagePlaceholder')}
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <button type="submit" className="btn-primary btn-submit">
                {t('contact.form.submit')}
              </button>
            </form>
          </div>

          <div className="contact-info-section">
            <h2>{t('contactData.title')}</h2>

            {!isSubmitted ? (
              <div className="no-data">
                <p>{t('contactData.noData')}</p>
              </div>
            ) : submittedData ? (
              <div className="submitted-data">
                <div className="data-item">
                  <label>Nombre:</label>
                  <p>{submittedData.name}</p>
                </div>
                <div className="data-item">
                  <label>Email:</label>
                  <p>{submittedData.email}</p>
                </div>
                {submittedData.phone && (
                  <div className="data-item">
                    <label>Teléfono:</label>
                    <p>{submittedData.phone}</p>
                  </div>
                )}
                <div className="data-item">
                  <label>Mensaje:</label>
                  <p>{submittedData.message}</p>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
