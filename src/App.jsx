import { useEffect, useState } from 'react'
import {
  Search, MapPin, Droplets, Wind, Sunrise, Sunset, Thermometer,
  CloudSun, RefreshCw, AlertCircle, LoaderCircle
} from 'lucide-react'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const DEFAULT_CITY = 'Kolkata'

function formatLocalTime(unixTime, timezoneOffset) {
  // OpenWeatherMap gives UTC Unix time and the city's offset from UTC in seconds.
  return new Date((unixTime + timezoneOffset) * 1000)
    .toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })
}

function getErrorMessage(error) {
  if (!API_KEY) {
    return 'API key not found. Add VITE_OPENWEATHER_API_KEY to your .env file and restart the dev server.'
  }
  if (error.message === 'Failed to fetch') {
    return 'Unable to connect. Check your internet connection and try again.'
  }
  return error.message || 'Something went wrong. Please try again.'
}

export default function App() {
  const [city, setCity] = useState(DEFAULT_CITY)
  const [searchInput, setSearchInput] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchWeather = async (cityName) => {
    if (!API_KEY) {
      setWeather(null)
      setError('API key not found. Add VITE_OPENWEATHER_API_KEY to your .env file and restart the dev server.')
      return
    }

    setLoading(true)
    setError('')
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric`
      const response = await fetch(url)
      const data = await response.json()

      if (!response.ok) {
        if (response.status === 404) throw new Error('City not found. Check the spelling and try again.')
        if (response.status === 401) throw new Error('Invalid API key. Check your OpenWeatherMap key.')
        if (response.status === 429) throw new Error('API request limit reached. Please wait and try again.')
        throw new Error(data.message || 'Could not load weather data.')
      }

      setWeather(data)
      setCity(data.name)
      setSearchInput('')
    } catch (err) {
      setWeather(null)
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWeather(DEFAULT_CITY)
    // Initial load only; searches call fetchWeather from the form.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedCity = searchInput.trim()
    if (!trimmedCity) {
      setError('Please enter a city name.')
      return
    }
    fetchWeather(trimmedCity)
  }

  const iconUrl = weather
    ? `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`
    : ''

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#" aria-label="SkyCast home">
          <span className="brand-icon"><CloudSun size={23} /></span>
          <span>skycast<span className="brand-dot">.</span></span>
        </a>
        <span className="live-label"><span className="live-dot" /> LIVE WEATHER</span>
      </header>

      <section className="hero">
        <p className="eyebrow">YOUR PERSONAL WEATHER STATION</p>
        <h1>Weather, at a <span>glance.</span></h1>
        <p className="subtitle">Find the forecast for wherever you are.</p>

        <form className="search-form" onSubmit={handleSubmit}>
          <MapPin className="search-pin" size={19} />
          <input
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search a city… (e.g. London, IN)"
            aria-label="Search city"
          />
          <button type="submit" disabled={loading}>
            <Search size={18} />
            <span>Search</span>
          </button>
        </form>

        {loading && (
          <div className="status-message loading-message" role="status">
            <LoaderCircle className="spin" size={19} /> Fetching weather data…
          </div>
        )}
        {error && !loading && (
          <div className="error-message" role="alert">
            <AlertCircle size={19} />
            <span>{error}</span>
            <button className="retry-button" onClick={() => fetchWeather(city || DEFAULT_CITY)} type="button">
              <RefreshCw size={15} /> Retry
            </button>
          </div>
        )}
      </section>

      {weather && !loading && (
        <section className="weather-content" aria-live="polite">
          <div className="location-line">
            <div>
              <p className="section-kicker">CURRENT WEATHER</p>
              <h2>{weather.name}<span className="country">, {weather.sys.country}</span></h2>
            </div>
            <span className="updated-pill"><span className="live-dot" /> Right now</span>
          </div>

          <div className="main-card">
            <div className="main-weather">
              <div className="temperature-block">
                <p className="weather-description">{weather.weather[0].description}</p>
                <div className="temperature">{Math.round(weather.main.temp)}<span>°</span></div>
                <p className="feels-like">Feels like {Math.round(weather.main.feels_like)}°C</p>
              </div>
              <img className="weather-icon" src={iconUrl} alt={weather.weather[0].description} />
            </div>
            <div className="main-card-footer">
              <span><Thermometer size={16} /> Min {Math.round(weather.main.temp_min)}°C</span>
              <span className="footer-divider" />
              <span>Max {Math.round(weather.main.temp_max)}°C</span>
            </div>
          </div>

          <div className="details-grid">
            <article className="detail-card">
              <div className="detail-icon humidity"><Droplets size={20} /></div>
              <div><p>HUMIDITY</p><strong>{weather.main.humidity}<small>%</small></strong></div>
              <span className="detail-note">Moisture in air</span>
            </article>
            <article className="detail-card">
              <div className="detail-icon wind"><Wind size={20} /></div>
              <div><p>WIND SPEED</p><strong>{weather.wind.speed}<small> m/s</small></strong></div>
              <span className="detail-note">Current wind</span>
            </article>
            <article className="detail-card">
              <div className="detail-icon sunrise"><Sunrise size={20} /></div>
              <div><p>SUNRISE</p><strong className="time-value">{formatLocalTime(weather.sys.sunrise, weather.timezone)}</strong></div>
              <span className="detail-note">Local city time</span>
            </article>
            <article className="detail-card">
              <div className="detail-icon sunset"><Sunset size={20} /></div>
              <div><p>SUNSET</p><strong className="time-value">{formatLocalTime(weather.sys.sunset, weather.timezone)}</strong></div>
              <span className="detail-note">Local city time</span>
            </article>
          </div>
          <p className="source-note">Weather data provided by OpenWeatherMap · Temperature in Celsius</p>
        </section>
      )}

      {!weather && !loading && !error && (
        <div className="empty-state"><CloudSun size={42} /><p>Search for a city to see its weather.</p></div>
      )}

      <footer className="footer">
        <span>© {new Date().getFullYear()} SkyCast</span>
        <span>Made with <span className="heart">♥</span> & React</span>
      </footer>
    </main>
  )
}