import type { Product } from '../data/products'
import FixtureArt from './FixtureArt'

interface ProductMediaProps {
  product: Product
  /** unique seed so generated-art gradients don't collide on a page */
  seed: string
  className?: string
  /** object-position for the photo crop, e.g. 'center', 'top', 'bottom' */
  position?: string
  eager?: boolean
}

/**
 * Renders brand-graded product photography when a piece has one, and falls
 * back to the bespoke generated artwork otherwise — so the catalogue stays
 * visually consistent whether or not a photo exists.
 */
export default function ProductMedia({
  product,
  seed,
  className = '',
  position = 'center',
  eager = false,
}: ProductMediaProps) {
  if (product.image) {
    return (
      <img
        src={product.image}
        alt={`${product.name} — ${product.finish}`}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`${className} object-cover`}
        style={{ objectPosition: position }}
      />
    )
  }
  return (
    <FixtureArt
      category={product.category}
      palette={product.palette}
      seed={seed}
      className={className}
    />
  )
}
