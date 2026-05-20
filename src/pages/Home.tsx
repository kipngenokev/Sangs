import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import {
  categories,
  products,
  representativeProducts,
  type CategoryId,
} from '../data/products'
import FixtureArt from '../components/FixtureArt'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { useState } from 'react'

const ease = [0.16, 1, 0.3, 1] as const

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <CategoryIndex />
      <EveryType />
      <CraftStory />
      <ClosingCta />
    </>
  )
}

/* -------------------------------------------------------------------------- */
function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-40">
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <motion.p
            className="kicker text-brass"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
          >
            Fixtures for the considered home
          </motion.p>

          <h1 className="display mt-5 text-[clamp(2.8rem,8vw,6.2rem)] text-ink">
            <Line delay={0.05}>The bath,</Line>
            <Line delay={0.13}>
              <span className="italic text-brass">composed</span>
            </Line>
            <Line delay={0.21}>like an exhibition.</Line>
          </h1>

          <motion.p
            className="mt-7 max-w-md text-base leading-relaxed text-stone"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease }}
          >
            Showers, basins, seats, chandeliers and taps — hand-finished in small
            numbers and presented as a single, deliberate collection.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.44, ease }}
          >
            <Link
              to="/collection"
              className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm text-ivory transition-colors hover:bg-ink-soft"
            >
              Explore the collection
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
            <Link
              to="/atelier"
              className="inline-flex items-center gap-2 text-sm text-ink underline-offset-4 transition-colors hover:text-brass hover:underline"
            >
              Inside the atelier
            </Link>
          </motion.div>

          <motion.dl
            className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-stone/15 pt-7"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {[
              ['15 yr', 'Guarantee'],
              ['Hand', 'Finished'],
              ['White', 'Glove'],
            ].map(([big, small]) => (
              <div key={small}>
                <dd className="display text-2xl text-ink">{big}</dd>
                <dt className="kicker mt-1 text-mist">{small}</dt>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Hero artwork stack */}
        <motion.div
          className="relative mx-auto aspect-[4/5] w-full max-w-md"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease }}
        >
          <div className="absolute inset-0 overflow-hidden rounded-[3px] shadow-2xl">
            <FixtureArt
              category="chandeliers"
              palette={['#b58a3a', '#3d1620']}
              seed="hero-main"
              className="h-full w-full"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 hidden w-40 overflow-hidden rounded-[3px] shadow-xl ring-8 ring-canvas sm:block">
            <div className="aspect-[3/4]">
              <FixtureArt
                category="taps"
                palette={['#c79a44', '#6f4f1e']}
                seed="hero-tap"
                className="h-full w-full"
              />
            </div>
          </div>
          <div className="absolute -right-6 -top-6 hidden w-36 overflow-hidden rounded-[3px] shadow-xl ring-8 ring-canvas md:block">
            <div className="aspect-square">
              <FixtureArt
                category="basins"
                palette={['#caa86f', '#7a5f33']}
                seed="hero-basin"
                className="h-full w-full"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Line({
  children,
  delay,
}: {
  children: React.ReactNode
  delay: number
}) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/* -------------------------------------------------------------------------- */
function Marquee() {
  const words = [
    'Showers',
    'Sinks & Basins',
    'Seats',
    'Chandeliers',
    'Taps',
    'Hand-finished',
    'Built to inherit',
  ]
  const row = [...words, ...words]
  return (
    <div className="marquee-pause grain relative flex overflow-hidden border-y border-stone/15 bg-ink py-5 text-ivory">
      <div className="animate-marquee flex shrink-0 items-center whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center">
            <span className="display px-8 text-2xl sm:text-3xl">{w}</span>
            <span className="text-brass">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
function CategoryIndex() {
  const [active, setActive] = useState<CategoryId>(categories[0].id)
  const activeCat = categories.find((c) => c.id === active)!
  const previewImage = products.find(
    (p) => p.category === active && p.image,
  )?.image

  return (
    <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:py-32">
      <Reveal>
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="kicker text-brass">The Collection</p>
            <h2 className="display mt-3 text-4xl text-ink sm:text-5xl">
              Five families,
              <br />
              one quiet language.
            </h2>
          </div>
          <Link
            to="/collection"
            className="hidden shrink-0 items-center gap-2 text-sm text-ink underline-offset-4 transition-colors hover:text-brass hover:underline sm:inline-flex"
          >
            View all <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
        {/* Editorial list */}
        <ul className="flex flex-col">
          {categories.map((c) => (
            <li key={c.id}>
              <Link
                to={`/collection?c=${c.id}`}
                onMouseEnter={() => setActive(c.id)}
                onFocus={() => setActive(c.id)}
                className="group flex items-center gap-5 border-b border-stone/15 py-6 transition-colors"
              >
                <span
                  className={`kicker w-8 shrink-0 transition-colors ${
                    active === c.id ? 'text-brass' : 'text-mist'
                  }`}
                >
                  {c.index}
                </span>
                <span className="flex-1">
                  <span
                    className={`display block text-3xl transition-colors duration-300 sm:text-4xl ${
                      active === c.id ? 'text-ink' : 'text-stone/55'
                    }`}
                  >
                    {c.name}
                  </span>
                  <span className="mt-1 block text-sm text-mist">
                    {c.tagline}
                  </span>
                </span>
                <ArrowUpRight
                  className={`h-5 w-5 shrink-0 transition-all duration-300 ${
                    active === c.id
                      ? 'translate-x-0 text-brass opacity-100'
                      : '-translate-x-2 opacity-0'
                  }`}
                  strokeWidth={1.5}
                />
              </Link>
            </li>
          ))}
        </ul>

        {/* Live preview */}
        <Link
          to={`/collection?c=${activeCat.id}`}
          className="relative hidden overflow-hidden rounded-[3px] shadow-xl lg:block"
        >
          <div className="aspect-[4/5]">
            {previewImage ? (
              <img
                key={activeCat.id}
                src={previewImage}
                alt={`${activeCat.name} fixtures`}
                className="h-full w-full animate-[fadeIn_0.6s_ease] object-cover"
              />
            ) : (
              <FixtureArt
                key={activeCat.id}
                category={activeCat.id}
                palette={[activeCat.tone, '#0c0a09']}
                seed={`index-${activeCat.id}`}
                className="h-full w-full animate-[fadeIn_0.6s_ease]"
              />
            )}
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-7 text-ivory">
            <p className="kicker text-brass-pale">{activeCat.index} — {activeCat.name}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-ivory/85">
              {activeCat.description}
            </p>
          </div>
        </Link>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
function EveryType() {
  const items = representativeProducts()
  return (
    <section className="bg-ivory py-14 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="kicker text-brass">Across the House</p>
              <h2 className="display mt-3 text-4xl text-ink sm:text-5xl">
                A piece from each family
              </h2>
            </div>
            <Link
              to="/collection"
              className="hidden shrink-0 items-center gap-2 text-sm text-ink underline-offset-4 transition-colors hover:text-brass hover:underline sm:inline-flex"
            >
              All pieces <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-5">
          {items.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.06}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <Link
            to="/collection"
            className="mt-10 flex items-center justify-center gap-2 rounded-full border border-ink py-4 text-sm text-ink transition-colors hover:bg-ink hover:text-ivory sm:hidden"
          >
            View all 37 pieces
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
function CraftStory() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <div className="relative overflow-hidden rounded-[3px] shadow-xl">
            <div className="aspect-[5/6]">
              <FixtureArt
                category="basins"
                palette={['#1f4d52', '#0c2528']}
                seed="craft-story"
                className="h-full w-full"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2">
          <p className="kicker text-brass">The Atelier</p>
          <h2 className="display mt-4 text-4xl leading-[1.04] text-ink sm:text-5xl">
            Nothing leaves the bench
            <br />
            <span className="italic text-brass">until it is quiet.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-stone">
            Each fixture is assembled by a single maker and tested by hand —
            the weight of a lever, the close of a lid, the fall of water.
            We finish in small numbers so the detail never slips.
          </p>
          <ul className="mt-8 flex flex-col gap-4">
            {[
              ['Single-maker assembly', 'One pair of hands, beginning to end.'],
              ['Living finishes', 'Brass and stone that age with the room.'],
              ['Inherited guarantee', 'Up to fifteen years, transferable.'],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-4 border-t border-stone/15 pt-4">
                <span className="display text-brass">—</span>
                <div>
                  <p className="text-sm font-medium text-ink">{t}</p>
                  <p className="text-sm text-mist">{d}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link
            to="/atelier"
            className="group mt-9 inline-flex items-center gap-2.5 rounded-full border border-ink px-7 py-3.5 text-sm text-ink transition-colors hover:bg-ink hover:text-ivory"
          >
            Read the house story
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
function ClosingCta() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-24 text-center sm:px-8 lg:py-36">
      <Reveal>
        <p className="kicker text-brass">Begin a Specification</p>
        <h2 className="display mx-auto mt-5 max-w-3xl text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] text-ink">
          Let us compose your rooms,
          <span className="italic text-brass"> fixture by fixture.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-stone">
          Share a moodboard or a single room — an advisor will return a curated
          specification and private quotation within a day.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/collection"
            className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-8 py-4 text-sm text-ivory transition-colors hover:bg-ink-soft"
          >
            Browse the collection
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </Link>
          <Link
            to="/atelier"
            className="inline-flex items-center gap-2 rounded-full border border-ink px-8 py-4 text-sm text-ink transition-colors hover:bg-ink hover:text-ivory"
          >
            Speak to an advisor
          </Link>
        </div>
      </Reveal>
    </section>
  )
}
