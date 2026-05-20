import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Heart, Menu, ShoppingBag, X } from 'lucide-react'
import { categories } from '../data/products'
import { useStore } from '../store/StoreContext'

const links = [
  { to: '/collection', label: 'The Collection' },
  { to: '/atelier', label: 'Atelier' },
]

export default function Navbar() {
  const { cartCount, wishlist, setDrawerOpen } = useStore()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-canvas/85 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:py-5">
        {/* Left: nav links (desktop) */}
        <div className="hidden flex-1 items-center gap-8 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `kicker text-ink/70 transition-colors hover:text-ink ${
                  isActive ? 'text-ink' : ''
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="flex h-10 w-10 cursor-pointer items-center justify-center text-ink lg:hidden"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
        </button>

        {/* Center: wordmark */}
        <Link
          to="/"
          className="flex flex-col items-center leading-none"
          aria-label="Sang's Atelier — home"
        >
          <span className="display text-2xl tracking-tight text-ink sm:text-[1.7rem]">
            Sang&rsquo;s
          </span>
          <span className="kicker mt-0.5 text-[0.55rem] text-brass">
            Atelier
          </span>
        </Link>

        {/* Right: actions */}
        <div className="flex flex-1 items-center justify-end gap-1 sm:gap-2">
          <Link
            to="/collection?saved=1"
            className="relative flex h-10 w-10 cursor-pointer items-center justify-center text-ink transition-colors hover:text-brass"
            aria-label="Saved pieces"
          >
            <Heart className="h-5 w-5" strokeWidth={1.5} />
            {wishlist.length > 0 && (
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-crimson-deep" />
            )}
          </Link>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="relative flex h-10 w-10 cursor-pointer items-center justify-center text-ink transition-colors hover:text-brass"
            aria-label={`Open enquiry — ${cartCount} pieces`}
          >
            <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-ink px-1 text-[0.6rem] font-medium text-ivory">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile drawer menu */}
      <div
        className={`overflow-hidden border-t border-stone/15 bg-canvas shadow-[0_12px_24px_rgba(12,10,9,0.08)] transition-[max-height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          menuOpen ? 'max-h-[460px]' : 'max-h-0'
        }`}
      >
        <div className="px-6 py-5">
          <p className="kicker mb-3 text-mist">Browse</p>
          <div className="flex flex-col">
            {categories.map((c) => (
              <Link
                key={c.id}
                to={`/collection?c=${c.id}`}
                className="flex items-baseline justify-between border-b border-stone/10 py-3"
              >
                <span className="display text-2xl text-ink">{c.name}</span>
                <span className="kicker text-brass">{c.index}</span>
              </Link>
            ))}
          </div>
          <div className="mt-5 flex flex-col gap-3">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="kicker text-ink/70">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
