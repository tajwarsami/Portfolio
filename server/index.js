const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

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

    console.log('\n📬 New Contact Form Submission:')
    console.log('--------------------------------')
    console.log(`  Name:    ${name}`)
    console.log(`  Email:   ${email}`)
    console.log(`  Subject: ${subject}`)
    console.log(`  Message: ${message}`)
    console.log('--------------------------------\n')

    return res.status(200).json({
        success: true,
        message: 'Message received! I will get back to you soon.'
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
