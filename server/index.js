const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const nodemailer = require('nodemailer')
const path = require('path')

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const clientPublicPath = path.join(__dirname, '..', 'client', 'public')
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}[char]))

app.use(cors({
    origin: [/^http:\/\/localhost:\d+$/, /^http:\/\/127\.0\.0\.1:\d+$/],
    credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.get('/favicon.ico', (_req, res) => {
    res.type('image/svg+xml').sendFile(path.join(clientPublicPath, 'favicon.ico'))
})
app.use('/favicon.svg', express.static(path.join(clientPublicPath, 'favicon.svg')))

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Portfolio API is running 🚀' })
})

app.post('/api/contact', async (req, res) => {
    const { name, email, subject, message } = req.body

    if (!name || !email || !subject || !message) {
        return res.status(400).json({
            success: false,
            message: 'All fields are required.'
        })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid email address.'
        })
    }

    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD || !process.env.CONTACT_RECEIVER_EMAIL) {
        console.warn('Contact form received, but Gmail SMTP env vars are missing.')
        return res.status(500).json({
            success: false,
            message: 'Email service is not configured yet.'
        })
    }

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_APP_PASSWORD
        }
    })

    await transporter.sendMail({
        from: `"${name}" <${process.env.GMAIL_USER}>`,
        to: process.env.CONTACT_RECEIVER_EMAIL,
        replyTo: email,
        subject: `Portfolio contact: ${subject}`,
        text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Subject: ${subject}`,
            '',
            message
        ].join('\n'),
        html: `
            <h2>New portfolio contact message</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
            <p><strong>Message:</strong></p>
            <p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>
        `
    })

    return res.status(200).json({
        success: true,
        message: 'Message sent successfully.'
    })
})

app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Route not found.' })
})

app.use((err, req, res, _next) => {
    console.error('Server Error:', err)
    res.status(500).json({ success: false, message: 'Internal server error.' })
})

app.listen(PORT, () => {
    console.log(`\n🚀 Portfolio API running on http://localhost:${PORT}`)
    console.log(`   Health check: http://localhost:${PORT}/api/health\n`)
})
