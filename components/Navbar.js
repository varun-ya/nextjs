import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/router'

export default function Nav({ toggle, mode }) {
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState(false)
  const router = useRouter()

  return (
    <nav className="nav">
      <div className="logo">NextApp</div>
      <div className="menu-icon" onClick={() => setOpen(!open)}>☰</div>
      <ul className={open ? 'nav-links open' : 'nav-links'}>
        <li className={router.pathname === '/' ? 'active' : ''}><Link href="/">Home</Link></li>
        <li className={router.pathname === '/about' ? 'active' : ''}><Link href="/about">About</Link></li>
        <li className={router.pathname.includes('/services') ? 'active dropdown' : 'dropdown'}>
          <span onClick={() => setDrop(!drop)}>Services ▾</span>
          <ul className={drop ? 'submenu show' : 'submenu'}>
            <li><Link href="/services/seo">SEO</Link></li>
            <li><Link href="/services/consulting">Consulting</Link></li>
            <li className="dropdown">
              <span>Web Dev ▸</span>
              <ul className="submenu right">
                <li><Link href="/services/web-development/mern">MERN</Link></li>
                <li><Link href="/services/web-development/mean">MEAN</Link></li>
                <li><Link href="/services/web-development/dotnet">.NET</Link></li>
              </ul>
            </li>
          </ul>
        </li>
        <li className={router.pathname === '/contact' ? 'active' : ''}><Link href="/contact">Contact</Link></li>
        <li><button onClick={toggle} className="theme-btn">{mode === 'light' ? '🌙' : '☀️'}</button></li>
      </ul>
    </nav>
  )
}
