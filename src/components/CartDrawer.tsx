import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Check, Minus, Plus, X } from 'lucide-react'
import { formatPrice } from '../data/products'
import { useStore } from '../store/StoreContext'
import ProductMedia from './ProductMedia'

export default function CartDrawer() {
  const {
    drawerOpen,
    setDrawerOpen,
    cartProducts,
    cartTotal,
    cartCount,
    setQty,
    removeFromCart,
    clearCart,
  } = useStore()
  const [submitted, setSubmitted] = useState(false)

  // Body scroll-lock is handled centrally in the store provider.
  useEffect(() => {
    if (!drawerOpen) setSubmitted(false)
  }, [drawerOpen])

  const submit = () => {
    setSubmitted(true)
    clearCart()
  }

  return (
    <AnimatePresence>
      {drawerOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-ivory shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="Enquiry list"
          >
            <header className="flex items-center justify-between border-b border-stone/15 px-6 py-5">
              <div>
                <p className="kicker text-brass">Your Enquiry</p>
                <h2 className="display text-2xl text-ink">
                  {cartCount} {cartCount === 1 ? 'piece' : 'pieces'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full text-ink transition-colors hover:bg-linen"
                aria-label="Close"
              >
                <X strokeWidth={1.5} />
              </button>
            </header>

            {submitted ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-emerald-deep text-brass-pale">
                  <Check strokeWidth={1.5} />
                </div>
                <h3 className="display mt-6 text-3xl text-ink">
                  Enquiry received
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist">
                  A Sang&rsquo;s advisor will prepare your specification and reply
                  within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="mt-8 cursor-pointer rounded-full bg-ink px-7 py-3 text-sm text-ivory transition-colors hover:bg-ink-soft"
                >
                  Continue browsing
                </button>
              </div>
            ) : cartProducts.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <p className="display text-3xl text-ink">Nothing saved yet</p>
                <p className="mt-3 max-w-xs text-sm text-mist">
                  Add pieces to build a specification and request a private
                  quotation.
                </p>
                <Link
                  to="/collection"
                  onClick={() => setDrawerOpen(false)}
                  className="mt-8 cursor-pointer rounded-full border border-ink px-7 py-3 text-sm text-ink transition-colors hover:bg-ink hover:text-ivory"
                >
                  Explore the collection
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4">
                  <ul className="flex flex-col divide-y divide-stone/12">
                    {cartProducts.map(({ product, qty }) => (
                      <li key={product.id} className="flex gap-4 py-4">
                        <Link
                          to={`/piece/${product.id}`}
                          onClick={() => setDrawerOpen(false)}
                          className="h-24 w-20 shrink-0 overflow-hidden rounded-[2px]"
                        >
                          <ProductMedia
                            product={product}
                            seed={`cart-${product.id}`}
                            className="h-full w-full"
                          />
                        </Link>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="display text-base leading-tight text-ink">
                              {product.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => removeFromCart(product.id)}
                              className="cursor-pointer text-mist transition-colors hover:text-ink"
                              aria-label={`Remove ${product.name}`}
                            >
                              <X className="h-4 w-4" strokeWidth={1.5} />
                            </button>
                          </div>
                          <p className="text-xs text-mist">{product.finish}</p>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center rounded-full border border-stone/25">
                              <button
                                type="button"
                                onClick={() => setQty(product.id, qty - 1)}
                                className="grid h-8 w-8 cursor-pointer place-items-center text-ink transition-colors hover:text-brass"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                              </button>
                              <span className="w-6 text-center text-sm tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQty(product.id, qty + 1)}
                                className="grid h-8 w-8 cursor-pointer place-items-center text-ink transition-colors hover:text-brass"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                              </button>
                            </div>
                            <span className="display text-sm text-ink">
                              {formatPrice(product.price * qty)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <footer className="border-t border-stone/15 px-6 py-5">
                  <div className="flex items-baseline justify-between">
                    <span className="kicker text-mist">Estimated total</span>
                    <span className="display text-2xl text-ink">
                      {formatPrice(cartTotal)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-mist">
                    Final pricing includes white-glove delivery and is confirmed
                    by your advisor.
                  </p>
                  <button
                    type="button"
                    onClick={submit}
                    className="mt-4 w-full cursor-pointer rounded-full bg-ink py-4 text-sm tracking-wide text-ivory transition-colors hover:bg-ink-soft"
                  >
                    Request private quotation
                  </button>
                </footer>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
