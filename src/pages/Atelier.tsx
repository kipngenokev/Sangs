import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import FixtureArt from '../components/FixtureArt'
import Reveal from '../components/Reveal'

const ease = [0.16, 1, 0.3, 1] as const

export default function Atelier() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-[1100px] px-5 pt-32 text-center sm:px-8 sm:pt-44">
        <motion.p
          className="kicker text-brass"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          The House of Sang&rsquo;s
        </motion.p>
        <motion.h1
          className="display mt-5 text-[clamp(2.6rem,7vw,5.5rem)] leading-[1.0] text-ink"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.06, ease }}
        >
          We make fixtures
          <br />
          <span className="italic text-brass">to be inherited.</span>
        </motion.h1>
        <motion.p
          className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-stone"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16, ease }}
        >
          Sang&rsquo;s Atelier began with a simple refusal: that the most-touched
          objects in a home should never be the most overlooked. We make them
          slowly, in small numbers, by hand.
        </motion.p>
      </section>

      {/* Wide artwork band */}
      <Reveal className="mx-auto mt-16 max-w-[1400px] px-5 sm:px-8">
        <div className="overflow-hidden rounded-[3px] shadow-2xl">
          <div className="aspect-[16/9]">
            <FixtureArt
              category="chandeliers"
              palette={['#173b3f', '#0c0a09']}
              seed="atelier-band"
              className="h-full w-full"
            />
          </div>
        </div>
      </Reveal>

      {/* Pillars */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
          {[
            {
              n: '01',
              t: 'Composed, not assembled',
              d: 'Every family shares one palette of finishes and proportions, so a room reads as a single thought — not a shopping list.',
            },
            {
              n: '02',
              t: 'Materials that age well',
              d: 'Solid brass, honed stone and fired porcelain. Living surfaces that take on patina rather than wear.',
            },
            {
              n: '03',
              t: 'Made to be repaired',
              d: 'Serviceable cartridges, replaceable glass, transferable guarantees. We build for decades, not seasons.',
            },
          ].map((p, i) => (
            <Reveal key={p.n} delay={i * 0.1}>
              <div className="border-t border-ink/20 pt-6">
                <span className="display text-brass">{p.n}</span>
                <h3 className="display mt-3 text-2xl text-ink">{p.t}</h3>
                <p className="mt-3 text-base leading-relaxed text-stone">
                  {p.d}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Numbers band */}
      <section className="grain relative overflow-hidden bg-ink py-20 text-ivory lg:py-28">
        <div className="relative mx-auto grid max-w-[1400px] grid-cols-2 gap-10 px-5 sm:px-8 lg:grid-cols-4">
          {[
            ['12', 'Years of the house'],
            ['5', 'Fixture families'],
            ['400+', 'Pieces hand-finished a year'],
            ['15 yr', 'Maximum guarantee'],
          ].map(([big, small]) => (
            <Reveal key={small}>
              <p className="display text-5xl text-brass-pale sm:text-6xl">
                {big}
              </p>
              <p className="kicker mt-2 text-ivory/60">{small}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Enquiry form */}
      <Contact />
    </>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }))

  return (
    <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="kicker text-brass">Private Commissions</p>
          <h2 className="display mt-4 text-4xl leading-[1.04] text-ink sm:text-5xl">
            Tell us about
            <br />
            <span className="italic text-brass">the room.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-stone">
            Share a single space or an entire residence. An advisor will return a
            curated specification, lead times and a private quotation — usually
            within one business day.
          </p>
          <dl className="mt-8 flex flex-col gap-4 text-sm">
            <div className="flex justify-between border-t border-stone/15 pt-4">
              <dt className="text-mist">Trade & specification</dt>
              <dd className="text-ink">trade@sangs.atelier</dd>
            </div>
            <div className="flex justify-between border-t border-stone/15 pt-4">
              <dt className="text-mist">Private clients</dt>
              <dd className="text-ink">studio@sangs.atelier</dd>
            </div>
            <div className="flex justify-between border-t border-stone/15 pt-4">
              <dt className="text-mist">Showroom</dt>
              <dd className="text-ink">By appointment</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[3px] border border-stone/15 bg-ivory p-7 sm:p-9">
            {sent ? (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                <h3 className="display text-3xl text-ink">Thank you</h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist">
                  Your enquiry has reached the studio. An advisor will be in
                  touch shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false)
                    setForm({ name: '', email: '', message: '' })
                  }}
                  className="mt-7 cursor-pointer text-sm text-brass underline-offset-4 hover:underline"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-5">
                <Field label="Name">
                  <input
                    required
                    value={form.name}
                    onChange={update('name')}
                    className="field"
                    placeholder="Your name"
                  />
                </Field>
                <Field label="Email">
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    className="field"
                    placeholder="you@residence.com"
                  />
                </Field>
                <Field label="The project">
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={update('message')}
                    className="field resize-none"
                    placeholder="One ensuite, a whole floor, a hotel…"
                  />
                </Field>
                <button
                  type="submit"
                  className="group mt-2 inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-ink px-8 py-4 text-sm text-ivory transition-colors hover:bg-ink-soft"
                >
                  Send enquiry
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-16">
        <div className="rule" />
        <div className="mt-10 flex flex-col items-center text-center">
          <p className="display text-2xl text-ink">
            Or simply start browsing.
          </p>
          <Link
            to="/collection"
            className="group mt-5 inline-flex items-center gap-2.5 rounded-full border border-ink px-7 py-3.5 text-sm text-ink transition-colors hover:bg-ink hover:text-ivory"
          >
            Open the collection
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </Link>
        </div>
      </Reveal>
    </section>
  )
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="kicker text-mist">{label}</span>
      {children}
    </label>
  )
}
