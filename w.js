// ===== Configuration =====
const API_KEY = '1f8f6d8df6cbb41433cd7adc09bc1307'

// --- Environment checks ---
const IS_SECURE_ORIGIN =
    location.protocol === 'https:' ||
    location.hostname === 'localhost' ||
    location.hostname === '127.0.0.1'

// ===== Element refs =====
const cityInput = document.getElementById('city')
const searchBtn = document.getElementById('searchBtn')
const iconImg = document.getElementById('weather-icon')
const tempDiv = document.getElementById('temp-div')
const infoDiv = document.getElementById('weather-info')
const hourlyDiv = document.getElementById('hourly-forecast')
const hourlyHeading = document.getElementById('hourly-heading')

// Press Enter to search
cityInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') getWeather()
})

function setLoading(isLoading) {
    searchBtn.disabled = isLoading
    searchBtn.textContent = isLoading ? 'Loading…' : 'Search'
}

function clearUI() {
    tempDiv.textContent = ''
    infoDiv.innerHTML = ''
    iconImg.style.display = 'none'
    iconImg.removeAttribute('src')
    hourlyDiv.innerHTML = ''
    hourlyHeading.style.display = 'none'
}

function titleCase(str) {
    return str.replace(/\w\S*/g, (t) => t.charAt(0).toUpperCase() + t.slice(1))
}

// Expose globally for inline onclick
async function getWeather() {
    const city = cityInput.value.trim()
    if (!city) {
        showCustomAlert('⚠️ Please enter a city name.')
        cityInput.focus()
        return
    }

    clearUI()
    setLoading(true)

    const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
    )}&appid=${API_KEY}&units=metric`
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(
        city
    )}&appid=${API_KEY}&units=metric`

    try {
        const [curRes, fcRes] = await Promise.all([
            fetch(currentUrl),
            fetch(forecastUrl),
        ])

        if (!curRes.ok) throw new Error('Failed to fetch current weather.')
        if (!fcRes.ok) throw new Error('Failed to fetch forecast.')

        const current = await curRes.json()
        const forecast = await fcRes.json()

        renderCurrent(current)
        renderHourly(forecast.list, forecast.city?.timezone ?? 0)

        // 🌤 Workflow Automation: Schedule reminder every 1 min
        scheduleMinuteReminder(city)

        // Notify backend to update scheduled email city
        try {
            await fetch('http://localhost:3000/set-city', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ city }),
            })
        } catch (e) {
            console.warn('Failed to set city on server:', e)
        }
    } catch (err) {
        infoDiv.innerHTML = `<div class="err">⚠️ ${err.message}</div>`
        console.error(err)
    } finally {
        setLoading(false)
    }
}
window.getWeather = getWeather

function renderCurrent(data) {
    const name = [data.name, data.sys?.country].filter(Boolean).join(', ')
    const temp = Math.round(data.main.temp)
    const feels = Math.round(data.main.feels_like)
    const desc = titleCase(data.weather?.[0]?.description || '')
    const icon = data.weather?.[0]?.icon
    const windKmh = Math.round(data.wind.speed * 3.6)

    tempDiv.textContent = `${temp}°C`
    infoDiv.innerHTML = `
    <p style="margin:4px 0 0; font-weight:600">${name}</p>
    <p style="margin:2px 0 0">${desc} · Feels like ${feels}°C</p>
    <p style="margin:2px 0 0">Humidity ${data.main.humidity}% · Wind ${windKmh} km/h</p>
  `

    if (icon) {
        iconImg.src = `https://openweathermap.org/img/wn/${icon}@2x.png`
        iconImg.alt = desc || 'Weather icon'
        iconImg.style.display = 'block'
    }

    // 🌩 Severe Weather Alert
    checkSevereWeather(desc)
}

function renderHourly(list, timezoneOffsetSec) {
    if (!Array.isArray(list) || list.length === 0) return
    const next8 = list.slice(0, 8)
    hourlyDiv.innerHTML = ''

    next8.forEach((item) => {
        const icon = item.weather?.[0]?.icon
        const desc = titleCase(item.weather?.[0]?.description || '')
        const t = Math.round(item.main?.temp)

        const local = new Date((item.dt + (timezoneOffsetSec || 0)) * 1000)
        const hh = String(local.getUTCHours()).padStart(2, '0')
        const label = `${hh}:00`

        const card = document.createElement('div')
        card.className = 'hourly-item'
        card.innerHTML = `
      <div class="time">${label}</div>
      <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${desc}">
      <div class="t">${t}°C</div>
    `
        hourlyDiv.appendChild(card)
    })

    hourlyHeading.style.display = 'block'
}

//
// ====== AUTOMATION FEATURES ======
//

// --- Custom Themed Alert ---
function showCustomAlert(message) {
    const alertBox = document.createElement('div')
    alertBox.className = 'custom-alert'
    alertBox.innerHTML = `<p>${message}</p>`

    document.body.appendChild(alertBox)

    setTimeout(() => {
        alertBox.classList.add('hide')
        setTimeout(() => alertBox.remove(), 500)
    }, 4000) // Auto close in 4s
}

// --- Weather Tip ---
function getWeatherTip(desc) {
    const d = desc.toLowerCase()
    if (d.includes('rain')) return '☔ Bring an umbrella.'
    if (d.includes('cloud')) return '☁️ Might be gloomy, carry a jacket.'
    if (d.includes('clear')) return '😎 Wear sunglasses and stay hydrated.'
    if (d.includes('snow'))
        return '🧣 Dress warmly and be careful on the roads.'
    if (d.includes('storm') || d.includes('thunder'))
        return '⚡ Stay indoors if possible.'
    if (d.includes('heat')) return '🥤 Drink plenty of water.'
    return '🌍 Have a nice day!'
}

// --- Reminder (every 1 min for testing) ---
let reminderTimer = null

function scheduleMinuteReminder(city) {
    // Clear old timer if any
    if (reminderTimer) clearInterval(reminderTimer)

    // Immediately show once
    pushCurrentWeatherAlert(city)

    // Repeat every 1 minute
    reminderTimer = setInterval(() => {
        pushCurrentWeatherAlert(city)
    }, 60 * 1000)
}

async function pushCurrentWeatherAlert(city) {
    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
            city
        )}&appid=${API_KEY}&units=metric`
        const res = await fetch(url)
        const data = await res.json()

        if (data.cod !== 200) {
            showCustomAlert('❌ City not found')
            return
        }

        const temp = Math.round(data.main.temp)
        const desc = titleCase(data.weather?.[0]?.description || '')
        const tip = getWeatherTip(desc)

        showCustomAlert(
            `🌤 Weather Update for ${city}: ${temp}°C · ${desc}<br><b>${tip}</b>`
        )
    } catch (err) {
        console.error(err)

        sendWeatherEmail(
            `Weather Update for ${city}`,
            `Temperature: ${temp}°C\nCondition: ${desc}\nTip: ${tip}`
        )
    }
}

// --- Severe Weather Checker ---
function checkSevereWeather(desc) {
    if (!desc) return
    const severe = [
        'storm',
        'thunderstorm',
        'tornado',
        'hurricane',
        'snow',
        'heat',
    ]
    if (severe.some((word) => desc.toLowerCase().includes(word))) {
        showCustomAlert('⚠️ Severe weather alert: ' + desc)
    }
}

// --- Send Weather via Email ---
async function sendWeatherEmail(subject, text) {
    try {
        await fetch('http://localhost:3000/send-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ subject, text }),
        })
        console.log('📧 Weather email sent!')
    } catch (err) {
        console.error('Failed to send email:', err)
    }
}
