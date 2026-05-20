import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { categories } from '../data/products'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setDone(true)
    setEmail('')
  }

  return (
    <footer className="grain relative overflow-hidden bg-ink text-ivory">
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:py-28">
        {/* Newsletter */}
        <div className="grid gap-12 border-b border-ivory/10 pb-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="kicker text-brass-pale">The Atelier Letter</p>
            <h2 className="display mt-4 text-4xl leading-[1.02] sm:text-5xl">
              Private viewings,
              <br />
              <span className="italic text-brass-pale">before anyone else.</span>
            </h2>
          </div>
          <div className="flex flex-col justify-end">
            <p className="max-w-md text-sm leading-relaxed text-ivory/70">
              New collections are released in small numbers. Join the letter for
              first sight, restoration notes and atelier invitations.
            </p>
            {done ? (
              <p className="mt-6 text-sm text-brass-pale">
                Thank you — your invitation is on its way.
              </p>
            ) : (
              <form
                onSubmit={submit}
                className="mt-6 flex items-center gap-3 border-b border-ivory/30 pb-3 focus-within:border-brass-pale"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@residence.com"
                  className="flex-1 bg-transparent text-base text-ivory placeholder:text-ivory/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-brass text-ink transition-colors hover:bg-brass-pale"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Link columns */}
        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex flex-col leading-none">
              <span className="display text-3xl">Sang&rsquo;s</span>
              <span className="kicker mt-1 text-brass-pale">Atelier</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/60">
              A house of fixtures for the considered home. Composed, hand-finished
              and built to be inherited.
            </p>
          </div>

          <FooterCol title="The Collection">
            {categories.map((c) => (
              <Link
                key={c.id}
                to={`/collection?c=${c.id}`}
                className="block py-1 text-sm text-ivory/70 transition-colors hover:text-brass-pale"
              >
                {c.name}
              </Link>
            ))}
          </FooterCol>

          <FooterCol title="The House">
            <FooterLink to="/atelier">Our Atelier</FooterLink>
            <FooterLink to="/atelier">Craft & Materials</FooterLink>
            <FooterLink to="/atelier">Trade & Specification</FooterLink>
            <FooterLink to="/collection">Lookbook</FooterLink>
          </FooterCol>

          <FooterCol title="Service">
            <FooterLink to="/atelier">White-glove Delivery</FooterLink>
            <FooterLink to="/atelier">Warranty & Care</FooterLink>
            <FooterLink to="/atelier">Private Commissions</FooterLink>
            <FooterLink to="/atelier">Contact</FooterLink>
          </FooterCol>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/40 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Sang&rsquo;s Atelier. Composed in fine detail.</p>
          <div className="flex gap-6">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div>
      <p className="kicker mb-4 text-ivory/50">{title}</p>
      <nav className="flex flex-col">{children}</nav>
    </div>
  )
}

function FooterLink({
  to,
  children,
}: {
  to: string
  children: React.ReactNode
}) {
  return (
    <Link
      to={to}
      className="block py-1 text-sm text-ivory/70 transition-colors hover:text-brass-pale"
    >
      {children}
    </Link>
  )
}
