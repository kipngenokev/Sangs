import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  categories,
  products,
  type CategoryId,
} from '../data/products'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { useStore } from '../store/StoreContext'

type SortKey = 'curated' | 'price-asc' | 'price-desc'

export default function Collection() {
  const [params, setParams] = useSearchParams()
  const { wishlist } = useStore()

  const active = (params.get('c') as CategoryId | null) ?? 'all'
  const savedOnly = params.get('saved') === '1'
  const sort = (params.get('sort') as SortKey | null) ?? 'curated'

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params)
    if (value === null) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const list = useMemo(() => {
    let l = products.slice()
    if (savedOnly) l = l.filter((p) => wishlist.includes(p.id))
    else if (active !== 'all') l = l.filter((p) => p.category === active)
    if (sort === 'price-asc') l.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') l.sort((a, b) => b.price - a.price)
    return l
  }, [active, savedOnly, sort, wishlist])

  const activeCat = categories.find((c) => c.id === active)

  return (
    <>
      {/* Page header */}
      <header className="border-b border-stone/15 pb-12 pt-32 sm:pt-40">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <motion.p
            className="kicker text-brass"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {savedOnly
              ? 'Your saved pieces'
              : activeCat
                ? `${activeCat.index} — ${activeCat.name}`
                : 'The Complete Collection'}
          </motion.p>
          <motion.h1
            className="display mt-4 text-[clamp(2.5rem,7vw,5rem)] text-ink"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            {savedOnly
              ? 'Kept for later'
              : activeCat
                ? activeCat.tagline
                : 'Every fixture, in one hand.'}
          </motion.h1>
          {(activeCat || !savedOnly) && (
            <p className="mt-4 max-w-xl text-base leading-relaxed text-stone">
              {activeCat
                ? activeCat.description
                : 'Five families of fixtures, finished in the same quiet language. Filter to compose your room.'}
            </p>
          )}
        </div>
      </header>

      {/* Controls */}
      <div className="sticky top-[68px] z-30 border-b border-stone/15 bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <Chip
              label="All"
              active={active === 'all' && !savedOnly}
              onClick={() => {
                setParam('saved', null)
                setParam('c', null)
              }}
            />
            {categories.map((c) => (
              <Chip
                key={c.id}
                label={c.name}
                active={active === c.id && !savedOnly}
                onClick={() => {
                  setParam('saved', null)
                  setParam('c', c.id)
                }}
              />
            ))}
            <Chip
              label={`Saved · ${wishlist.length}`}
              active={savedOnly}
              onClick={() => {
                setParam('c', null)
                setParam('saved', savedOnly ? null : '1')
              }}
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-mist">
            <span className="hidden sm:inline">Sort</span>
            <select
              value={sort}
              onChange={(e) => setParam('sort', e.target.value)}
              className="cursor-pointer rounded-full border border-stone/25 bg-transparent py-2 pl-3 pr-8 text-sm text-ink transition-colors hover:border-stone focus:outline-none focus:ring-2 focus:ring-brass-bright"
            >
              <option value="curated">Curated</option>
              <option value="price-asc">Price · low to high</option>
              <option value="price-desc">Price · high to low</option>
            </select>
          </label>
        </div>
      </div>

      {/* Grid */}
      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:py-20">
        {list.length === 0 ? (
          <div className="py-24 text-center">
            <p className="display text-3xl text-ink">
              {savedOnly ? 'No saved pieces yet' : 'Nothing here yet'}
            </p>
            <p className="mt-3 text-mist">
              {savedOnly
                ? 'Tap the heart on any piece to keep it here.'
                : 'Try another family.'}
            </p>
          </div>
        ) : (
          <>
            <p className="mb-8 text-sm text-mist">
              {list.length} {list.length === 1 ? 'piece' : 'pieces'}
            </p>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 lg:grid-cols-3">
              {list.map((p, i) => (
                <Reveal key={p.id} delay={(i % 3) * 0.06}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  )
}

function Chip({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors duration-200 ${
        active
          ? 'border-ink bg-ink text-ivory'
          : 'border-stone/25 text-ink hover:border-ink'
      }`}
    >
      {label}
    </button>
  )
}
