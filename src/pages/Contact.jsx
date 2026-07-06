import { useState } from 'react'

// Purpose: Collects contact messages with basic form validation.
// Props: None.
// Logic: Tracks form values, validates required fields, and displays a success notice.
function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const validate = () => {
    const nextErrors = {}
    if (!formData.name.trim()) nextErrors.name = 'Name is required.'
    if (!formData.email.trim()) nextErrors.email = 'Email is required.'
    if (!formData.subject.trim()) nextErrors.subject = 'Subject is required.'
    if (!formData.message.trim()) nextErrors.message = 'Message is required.'
    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }
  }

  return (
    <main className="container page-shell contact-page">
      <div className="section-heading">
        <p className="eyebrow">Get in touch</p>
        <h1>Let&apos;s talk food, stories, and collaboration.</h1>
      </div>

      <div className="contact-grid">
        <div className="info-card">
          <h2>Visit the journal</h2>
          <p>Share a recipe idea, ask about a feature, or tell us what you would love to read next.</p>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <label>
            Name
            <input name="name" value={formData.name} onChange={handleChange} />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </label>
          <label>
            Email
            <input type="email" name="email" value={formData.email} onChange={handleChange} />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </label>
          <label>
            Subject
            <input name="subject" value={formData.subject} onChange={handleChange} />
            {errors.subject && <span className="error-text">{errors.subject}</span>}
          </label>
          <label>
            Message
            <textarea name="message" value={formData.message} onChange={handleChange} rows="5" />
            {errors.message && <span className="error-text">{errors.message}</span>}
          </label>
          <button type="submit" className="btn btn-primary">Send message</button>
          {submitted && <p className="success-text">Thanks for reaching out. We&apos;ll be in touch soon.</p>}
        </form>
      </div>
    </main>
  )
}

export default Contact
