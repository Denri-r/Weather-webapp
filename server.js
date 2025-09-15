const express = require('express')
const nodemailer = require('nodemailer')
const bodyParser = require('body-parser')
const cors = require('cors')
const https = require('https')
require('dotenv').config()

const app = express()
app.use(cors())
app.use(bodyParser.json())

// Configuration (with safe defaults provided by user request)
const SENDER_EMAIL = process.env.EMAIL || 'jemssalas57@gmail.com'
const RAW_APP_PASSWORD = process.env.EMAIL_PASS || 'ftrw tvke xhvo adtx'
const RECEIVER_EMAIL =
    process.env.RECIPIENT_EMAIL || 'denreytanduyanresane@gmail.com'
const CITY = process.env.CITY || 'Manila'
let currentCity = CITY
const OWM_API_KEY =
    process.env.OWM_API_KEY || '1f8f6d8df6cbb41433cd7adc09bc1307'

// Normalize app password by removing spaces
const APP_PASSWORD = (RAW_APP_PASSWORD || '').replace(/\s+/g, '')

// Note: If .env is not provided, defaults above are used and no warning is printed

// Gmail transporter using App Password from environment variables
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: SENDER_EMAIL,
        pass: APP_PASSWORD,
    },
})

// --- Helper: minimal https JSON fetch ---
function getJson(url) {
    return new Promise((resolve, reject) => {
        https
            .get(url, (res) => {
                let data = ''
                res.on('data', (chunk) => (data += chunk))
                res.on('end', () => {
                    try {
                        resolve(JSON.parse(data))
                    } catch (err) {
                        reject(err)
                    }
                })
            })
            .on('error', reject)
    })
}

async function fetchCurrentWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
    )}&appid=${OWM_API_KEY}&units=metric`
    return getJson(url)
}

function buildEmailFromWeather(city, data) {
    const temp = Math.round(data?.main?.temp)
    const feels = Math.round(data?.main?.feels_like)
    const desc = (data?.weather?.[0]?.description || '').replace(/\b\w/g, (c) =>
        c.toUpperCase()
    )
    const humidity = data?.main?.humidity
    const windKmh = Math.round((data?.wind?.speed || 0) * 3.6)

    const subject = `Weather Update for ${city}`
    const text = `City: ${city}\nTemperature: ${temp}°C (feels ${feels}°C)\nCondition: ${desc}\nHumidity: ${humidity}%\nWind: ${windKmh} km/h\n\nUpdate interval: every 3 hours.`
    return { subject, text }
}

// Route to send email
app.post('/send-email', async (req, res) => {
    const { subject, text, to } = req.body

    if (!SENDER_EMAIL || !APP_PASSWORD) {
        return res.status(500).json({
            success: false,
            error: 'Server email credentials are not configured.',
        })
    }

    if (!subject || !text) {
        return res
            .status(400)
            .json({ success: false, error: 'Subject and text are required.' })
    }

    try {
        const info = await transporter.sendMail({
            from: `Weather Bot <${SENDER_EMAIL}>`,
            to: to || RECEIVER_EMAIL || SENDER_EMAIL,
            subject,
            text,
        })

        res.json({ success: true, message: 'Email sent!', id: info.messageId })
    } catch (err) {
        console.error('Email send failed:', err)
        res.status(500).json({ success: false, error: err.message })
    }
})

app.listen(3000, () => {
    console.log('📧 Email server running on http://localhost:3000')
})

// --- Scheduled weather email every 3 hours ---
async function sendScheduledWeather() {
    try {
        const data = await fetchCurrentWeather(currentCity)
        if (!data || data.cod !== 200) {
            console.error(
                'Failed to fetch weather:',
                data?.message || 'unknown error'
            )
            return
        }
        const { subject, text } = buildEmailFromWeather(currentCity, data)
        const info = await transporter.sendMail({
            from: `Weather Bot <${SENDER_EMAIL}>`,
            to: RECEIVER_EMAIL || SENDER_EMAIL,
            subject,
            text,
        })
        console.log('✅ Scheduled email sent:', info.messageId)
    } catch (err) {
        console.error('❌ Scheduled email failed:', err.message || err)
    }
}

// Kick off immediately, then every 3 hours
sendScheduledWeather()
setInterval(sendScheduledWeather, 3 * 60 * 60 * 1000)

// Allow UI to set the city used for scheduled emails
app.post('/set-city', (req, res) => {
    const { city } = req.body || {}
    if (!city || typeof city !== 'string' || !city.trim()) {
        return res
            .status(400)
            .json({ success: false, error: 'city is required' })
    }
    currentCity = city.trim()
    console.log('🌆 City updated to:', currentCity)
    // fire one immediately after change
    sendScheduledWeather()
    return res.json({ success: true, city: currentCity })
})
