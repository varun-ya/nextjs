import '../styles/globals.css'
import '../styles/navbar.css'
import '../styles/theme.css'
import Navbar from '../components/Navbar'
import { useEffect, useState } from 'react'

export default function App({ Component, pageProps }) {
  const [mode, setMode] = useState('light')

  useEffect(() => {
    const saved = localStorage.getItem('theme')
    if (saved) {
      setMode(saved)
      document.documentElement.setAttribute('data-theme', saved)
    }
  }, [])

  const toggle = () => {
    const next = mode === 'light' ? 'dark' : 'light'
    setMode(next)
    document.documentElement.setAttribute('data-theme', next)
    localStorage.setItem('theme', next)
  }

  return (
    <>
      <Navbar toggle={toggle} mode={mode} />
      <Component {...pageProps} />
    </>
  )
}
