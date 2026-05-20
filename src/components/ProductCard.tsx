import { Link } from 'react-router-dom'
import { Heart, Plus } from 'lucide-react'
import { formatPrice, type Product } from '../data/products'
import { useStore } from '../store/StoreContext'
import ProductMedia from './ProductMedia'

export default function ProductCard({ product }: { product: Product }) {
  const { toggleWish, inWishlist, openQuickView, addToCart } = useStore()
  const wished = inWishlist(product.id)

  return (
    <article className="group relative">
      {/* Tapping the image opens a quick view where the piece can be added */}
      <button
        type="button"
        onClick={() => openQuickView(product.id)}
        className="block w-full cursor-pointer overflow-hidden rounded-[2px] bg-linen text-left"
        aria-label={`Quick view — ${product.name}`}
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <ProductMedia
            product={product}
            seed={product.id}
            className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
          />

          {product.badge && (
            <span className="absolute left-4 top-4 z-10 rounded-full bg-ivory/95 px-3 py-1 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-ink shadow-sm">
              {product.badge}
            </span>
          )}

          {/* Reveal bar — always visible on touch via the tappable image */}
          <div className="absolute inset-x-0 bottom-0 z-10 flex translate-y-full items-center justify-between bg-ink/90 px-4 py-3 text-ivory backdrop-blur-sm transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
            <span className="kicker text-brass-pale">Quick view</span>
            <Plus className="h-4 w-4" strokeWidth={1.5} />
          </div>
        </div>
      </button>

      {/* Floating actions: save + one-tap add */}
      <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => toggleWish(product.id)}
          aria-pressed={wished}
          aria-label={wished ? 'Remove from saved' : 'Save piece'}
          className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-ivory/90 text-ink shadow-sm transition-colors duration-200 hover:bg-ivory"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              wished ? 'fill-current text-crimson-deep' : ''
            }`}
            strokeWidth={1.5}
          />
        </button>
        <button
          type="button"
          onClick={() => addToCart(product.id)}
          aria-label={`Add ${product.name} to enquiry`}
          className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-ink text-ivory shadow-sm transition-colors duration-200 hover:bg-ink-soft"
        >
          <Plus className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="kicker text-mist">{product.collection}</p>
          <h3 className="display mt-1 text-lg leading-tight text-ink">
            <Link
              to={`/piece/${product.id}`}
              className="transition-colors hover:text-brass"
            >
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-mist">{product.finish}</p>
        </div>
        <p className="display whitespace-nowrap pt-5 text-base text-ink">
          {formatPrice(product.price)}
        </p>
      </div>
    </article>
  )
}
