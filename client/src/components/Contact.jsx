import { useState } from 'react'
import { FiMail, FiGithub, FiLinkedin, FiSend, FiPhone, FiMapPin } from 'react-icons/fi'

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
    const [sending, setSending] = useState(false)
    const [sent, setSent] = useState(false)
    const [statusMessage, setStatusMessage] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()
        setSending(true)
        setSent(false)
        setStatusMessage('')

        try {
            const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000'
            const response = await fetch(`${apiUrl}/api/contact`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })
            const data = await response.json()

            if (!response.ok || !data.success) {
                throw new Error(data.message || 'Could not send message.')
            }

            setSent(true)
            setStatusMessage(data.message || 'Message sent successfully.')
            setFormData({ name: '', email: '', subject: '', message: '' })
        } catch (error) {
            setStatusMessage(error.message || 'Could not send message. Please email me directly.')
        } finally {
            setSending(false)
        }
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
        if (sent) setSent(false)
    }

    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <p className="mono" style={{ color: 'var(--accent)', marginBottom: '1rem' }} data-aos="fade-up">06. Get In Touch</p>
                <h2 className="section-title" data-aos="fade-up">Let&apos;s <span>Connect</span></h2>

                <div className="contact-layout">
                    <div className="contact-info" data-aos="fade-up">
                        <h3 className="contact-heading">Collaboration Or Just A Friendly Hello.</h3>
                        <p className="contact-sub">
                            I&apos;m open to software engineering opportunities, internships, and collaboration. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
                        </p>

                        <div className="contact-links">
                            <a href="mailto:tajwarhossain2808@gmail.com" className="contact-card">
                                <div className="contact-icon"><FiMail /></div>
                                <div>
                                    <div className="mono" style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>Email</div>
                                    <div className="contact-value">tajwarhossain2808@gmail.com</div>
                                </div>
                            </a>
                            <a href="tel:+8801571102974" className="contact-card">
                                <div className="contact-icon"><FiPhone /></div>
                                <div>
                                    <div className="mono" style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>Phone</div>
                                    <div className="contact-value">+880 1571102974</div>
                                </div>
                            </a>
                            <div className="contact-card">
                                <div className="contact-icon"><FiMapPin /></div>
                                <div>
                                    <div className="mono" style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>Location</div>
                                    <div className="contact-value">Demra, Dhaka</div>
                                </div>
                            </div>
                            <a href="https://github.com/tajwarsami" target="_blank" rel="noreferrer" className="contact-card">
                                <div className="contact-icon"><FiGithub /></div>
                                <div>
                                    <div className="mono" style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>GitHub</div>
                                    <div className="contact-value">github.com/tajwarsami</div>
                                </div>
                            </a>
                            <a href="https://www.linkedin.com/in/tajwar-hossain-3b567428b/" target="_blank" rel="noreferrer" className="contact-card">
                                <div className="contact-icon"><FiLinkedin /></div>
                                <div>
                                    <div className="mono" style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>LinkedIn</div>
                                    <div className="contact-value">Tajwar Hossain</div>
                                </div>
                            </a>
                        </div>
                    </div>

                    <div className="contact-form-side" data-aos="fade-up">
                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="name" className="mono">Full Name</label>
                                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Your Name" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email" className="mono">Email Address</label>
                                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="your@email.com" />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="subject" className="mono">Subject</label>
                                <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required placeholder="How can I help?" />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message" className="mono">Message</label>
                                <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows="5" placeholder="Your message here..." />
                            </div>

                            <button type="submit" className="btn btn-primary" disabled={sending || sent} style={{ width: '100%', justifyContent: 'center' }}>
                                {sending ? 'Sending...' : sent ? 'Message Sent!' : (
                                    <>Send Message <FiSend /></>
                                )}
                            </button>
                            {statusMessage && (
                                <p className={`form-status mono ${sent ? 'success' : 'error'}`}>{statusMessage}</p>
                            )}
                        </form>
                    </div>
                </div>
            </div>

            <style>{`
        .contact-section {
          background: var(--ink);
          border-top: 1px solid var(--border-muted);
          padding-bottom: 8rem;
        }

        .contact-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: start;
        }

        .contact-heading {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 2.5rem;
          line-height: 1;
          color: var(--paper);
          margin-bottom: 1.5rem;
        }

        .contact-sub {
          color: var(--muted);
          margin-bottom: 3rem;
          max-width: 450px;
          line-height: 1.7;
        }

        .contact-links {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .contact-card {
          padding: 1.5rem;
          background: rgba(245, 240, 232, 0.02);
          border: 1px solid var(--border-muted);
          display: flex;
          align-items: center;
          gap: 1.5rem;
          text-decoration: none;
          transition: var(--transition);
        }

        .contact-card:hover {
          border-color: var(--accent);
          background: rgba(245, 240, 232, 0.03);
          transform: translateX(10px);
        }

        .contact-icon {
          font-size: 1.5rem;
          color: var(--accent);
        }

        .contact-value {
          color: var(--paper);
          font-family: 'DM Mono', monospace;
          font-size: 0.9rem;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group label {
          color: var(--muted);
          font-size: 0.65rem;
        }

        .form-group input, .form-group textarea {
          background: rgba(245, 240, 232, 0.03);
          border: 1px solid var(--border-muted);
          padding: 1rem;
          color: var(--paper);
          font-family: 'DM Sans', sans-serif;
          transition: var(--transition);
        }

        .form-group input:focus, .form-group textarea:focus {
          outline: none;
          border-color: var(--accent);
          background: rgba(245, 240, 232, 0.05);
        }

        .form-status {
          font-size: 0.72rem;
          line-height: 1.5;
        }

        .form-status.success {
          color: #4ade80;
        }

        .form-status.error {
          color: var(--accent);
        }

        @media (max-width: 900px) {
          .contact-layout {
            grid-template-columns: 1fr;
            gap: 4rem;
          }
        }

        @media (max-width: 500px) {
          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </section>
    )
}
