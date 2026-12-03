import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App'
import './styles.css'

// AdSense: only loads once VITE_ADSENSE_CLIENT is set (after approval or for the site-verification step).
const client = import.meta.env.VITE_ADSENSE_CLIENT
if (client && !location.pathname.startsWith('/admin')) {
  const m = document.createElement('meta'); m.name = 'google-adsense-account'; m.content = client; document.head.appendChild(m)
  const s = document.createElement('script'); s.async = true; s.crossOrigin = 'anonymous'
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`
  document.head.appendChild(s)
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode><HelmetProvider><BrowserRouter><App /></BrowserRouter></HelmetProvider></React.StrictMode>
)
