import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Check, Heart, Minus, Plus, ShieldCheck, Truck } from 'lucide-react'
import { useState } from 'react'
import {
  categoryMap,
  formatPrice,
  getProduct,
  productsByCategory,
} from '../data/products'
import FixtureArt from '../components/FixtureArt'
import ProductMedia from '../components/ProductMedia'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { useStore } from '../store/StoreContext'
import NotFound from './NotFound'

const ease = [0.16, 1, 0.3, 1] as const

export default function ProductPage() {
  const { id } = useParams()
  const product = id ? getProduct(id) : undefined
  const { addToCart, toggleWish, inWishlist } = useStore()
  const [qty, setQty] = useState(1)

  if (!product) return <NotFound />

  const category = categoryMap[product.category]
  const wished = inWishlist(product.id)
  const related = productsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 3)

  const addQty = () => addToCart(product.id, qty)

  return (
    <>
      <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-32">
        <Link
          to={`/collection?c=${product.category}`}
          className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          Back to {category.name}
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Artwork */}
          <motion.div
            className="lg:sticky lg:top-28 lg:self-start"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease }}
          >
            <div className="overflow-hidden rounded-[3px] shadow-2xl">
              <div className="aspect-[4/5]">
                <ProductMedia
                  product={product}
                  seed={`detail-${product.id}`}
                  position="center"
                  eager
                  className="h-full w-full"
                />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4">
              {product.image
                ? (['top', 'center', 'bottom'] as const).map((pos) => (
                    <button
                      key={pos}
                      type="button"
                      aria-label={`${product.name} — ${pos} view`}
                      className="aspect-square cursor-pointer overflow-hidden rounded-[2px] opacity-90 ring-1 ring-stone/15 transition-opacity hover:opacity-100"
                    >
                      <ProductMedia
                        product={product}
                        seed={`thumb-${product.id}-${pos}`}
                        position={pos}
                        className="h-full w-full"
                      />
                    </button>
                  ))
                : [product.palette[0], '#0c0a09', product.palette[1]].map(
                    (tone, i) => (
                      <div
                        key={i}
                        className="aspect-square overflow-hidden rounded-[2px] opacity-80"
                      >
                        <FixtureArt
                          category={product.category}
                          palette={[tone, '#0c0a09']}
                          seed={`thumb-${product.id}-${i}`}
                          className="h-full w-full"
                        />
                      </div>
                    ),
                  )}
            </div>
          </motion.div>

          {/* Detail */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
          >
            <p className="kicker text-brass">
              {category.index} — {product.collection}
            </p>
            <h1 className="display mt-3 text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02] text-ink">
              {product.name}
            </h1>
            <p className="mt-5 max-w-md text-lg italic leading-relaxed text-stone">
              {product.blurb}
            </p>

            <div className="mt-7 flex items-center gap-4">
              <span className="display text-3xl text-ink">
                {formatPrice(product.price)}
              </span>
              {product.badge && (
                <span className="rounded-full border border-brass px-3 py-1 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-brass">
                  {product.badge}
                </span>
              )}
            </div>

            <div className="mt-7 rounded-[3px] border border-stone/15 bg-ivory/60 p-5">
              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <Spec label="Finish" value={product.finish} />
                <Spec label="Material" value={product.material} />
                {product.specs.map((s) => (
                  <Spec key={s.label} label={s.label} value={s.value} />
                ))}
              </div>
            </div>

            {/* Quantity + actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center rounded-full border border-stone/25">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="grid h-12 w-12 cursor-pointer place-items-center text-ink transition-colors hover:text-brass"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <span className="w-8 text-center tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="grid h-12 w-12 cursor-pointer place-items-center text-ink transition-colors hover:text-brass"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <button
                type="button"
                onClick={addQty}
                className="flex-1 cursor-pointer rounded-full bg-ink px-8 py-4 text-sm tracking-wide text-ivory transition-colors hover:bg-ink-soft"
              >
                Add to enquiry
              </button>

              <button
                type="button"
                onClick={() => toggleWish(product.id)}
                aria-pressed={wished}
                aria-label={wished ? 'Remove from saved' : 'Save piece'}
                className="grid h-14 w-14 cursor-pointer place-items-center rounded-full border border-stone/25 text-ink transition-colors hover:border-ink"
              >
                <Heart
                  className={`h-5 w-5 ${
                    wished ? 'fill-current text-crimson-deep' : ''
                  }`}
                  strokeWidth={1.5}
                />
              </button>
            </div>

            {/* Assurances */}
            <ul className="mt-8 flex flex-col gap-3 border-t border-stone/15 pt-6">
              {[
                [ShieldCheck, `${product.specs.find((s) => s.label === 'Warranty')?.value ?? 'Lifetime'} guarantee, transferable`],
                [Truck, 'Insured white-glove delivery & installation'],
                [Check, 'Hand-finished and tested by a single maker'],
              ].map(([Icon, text], i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-stone">
                  <Icon className="h-4 w-4 text-brass" strokeWidth={1.5} />
                  {text as string}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:py-28">
          <Reveal>
            <p className="kicker text-brass">More from {category.name}</p>
            <h2 className="display mt-3 text-4xl text-ink sm:text-5xl">
              Compose the family
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </>
  )
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="kicker text-mist">{label}</dt>
      <dd className="mt-1 text-sm text-ink">{value}</dd>
    </div>
  )
}
