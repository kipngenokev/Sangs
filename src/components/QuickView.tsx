import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Heart, Minus, Plus, X } from 'lucide-react'
import { categoryMap, formatPrice, getProduct } from '../data/products'
import { useStore } from '../store/StoreContext'
import ProductMedia from './ProductMedia'

const ease = [0.16, 1, 0.3, 1] as const

export default function QuickView() {
  const {
    quickViewId,
    closeQuickView,
    addToCart,
    toggleWish,
    inWishlist,
  } = useStore()
  const product = quickViewId ? getProduct(quickViewId) : undefined
  const [qty, setQty] = useState(1)

  // Reset quantity each time a new product is opened.
  useEffect(() => {
    setQty(1)
  }, [quickViewId])

  // Close on Escape while open. (Body scroll-lock is centralised in the store.)
  useEffect(() => {
    if (!product) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [product, closeQuickView])

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            className="absolute inset-0 bg-ink/55 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuickView}
          />

          <motion.div
            className="relative grid max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-[4px] bg-ivory shadow-2xl md:grid-cols-2"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.45, ease }}
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} quick view`}
          >
            {/* Image — shown in full at its native 4:5 */}
            <div className="relative bg-linen">
              <div className="aspect-[4/5] h-full w-full">
                <ProductMedia
                  product={product}
                  seed={`quick-${product.id}`}
                  eager
                  className="h-full w-full"
                />
              </div>
              {product.badge && (
                <span className="absolute left-4 top-4 rounded-full bg-ivory/95 px-3 py-1 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-ink shadow-sm">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Details */}
            <div className="flex flex-col overflow-y-auto p-7 sm:p-9">
              <p className="kicker text-brass">
                {categoryMap[product.category].index} — {product.collection}
              </p>
              <h2 className="display mt-2 text-3xl leading-tight text-ink sm:text-4xl">
                {product.name}
              </h2>
              <p className="mt-4 text-base italic leading-relaxed text-stone">
                {product.blurb}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-stone/15 pt-5">
                <div>
                  <dt className="kicker text-mist">Finish</dt>
                  <dd className="mt-1 text-sm text-ink">{product.finish}</dd>
                </div>
                <div>
                  <dt className="kicker text-mist">Material</dt>
                  <dd className="mt-1 text-sm text-ink">{product.material}</dd>
                </div>
              </dl>

              <p className="display mt-6 text-3xl text-ink">
                {formatPrice(product.price)}
              </p>

              {/* Quantity + add */}
              <div className="mt-5 flex items-center gap-4">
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
                  onClick={() => addToCart(product.id, qty)}
                  className="flex-1 cursor-pointer rounded-full bg-ink px-6 py-4 text-sm tracking-wide text-ivory transition-colors hover:bg-ink-soft"
                >
                  Add to enquiry
                </button>

                <button
                  type="button"
                  onClick={() => toggleWish(product.id)}
                  aria-pressed={inWishlist(product.id)}
                  aria-label={
                    inWishlist(product.id) ? 'Remove from saved' : 'Save piece'
                  }
                  className="grid h-14 w-14 shrink-0 cursor-pointer place-items-center rounded-full border border-stone/25 text-ink transition-colors hover:border-ink"
                >
                  <Heart
                    className={`h-5 w-5 ${
                      inWishlist(product.id)
                        ? 'fill-current text-crimson-deep'
                        : ''
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
              </div>

              <Link
                to={`/piece/${product.id}`}
                onClick={closeQuickView}
                className="group mt-6 inline-flex items-center gap-2 text-sm text-ink underline-offset-4 transition-colors hover:text-brass hover:underline"
              >
                View full details
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>
            </div>

            <button
              type="button"
              onClick={closeQuickView}
              className="absolute right-3 top-3 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-ivory/90 text-ink shadow-sm transition-colors hover:bg-ivory"
              aria-label="Close quick view"
            >
              <X strokeWidth={1.5} />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
