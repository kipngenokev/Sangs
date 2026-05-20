import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from 'react'
import { getProduct, type Product } from '../data/products'

export interface CartLine {
  id: string
  qty: number
}

interface State {
  cart: CartLine[]
  wishlist: string[]
}

type Action =
  | { type: 'add'; id: string }
  | { type: 'remove'; id: string }
  | { type: 'qty'; id: string; qty: number }
  | { type: 'toggleWish'; id: string }
  | { type: 'clear' }
  | { type: 'hydrate'; state: State }

const STORAGE_KEY = 'sangs.atelier.v1'

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'add': {
      const existing = state.cart.find((l) => l.id === action.id)
      const cart = existing
        ? state.cart.map((l) =>
            l.id === action.id ? { ...l, qty: l.qty + 1 } : l,
          )
        : [...state.cart, { id: action.id, qty: 1 }]
      return { ...state, cart }
    }
    case 'remove':
      return { ...state, cart: state.cart.filter((l) => l.id !== action.id) }
    case 'qty':
      return {
        ...state,
        cart: state.cart
          .map((l) => (l.id === action.id ? { ...l, qty: action.qty } : l))
          .filter((l) => l.qty > 0),
      }
    case 'toggleWish': {
      const has = state.wishlist.includes(action.id)
      return {
        ...state,
        wishlist: has
          ? state.wishlist.filter((w) => w !== action.id)
          : [...state.wishlist, action.id],
      }
    }
    case 'clear':
      return { ...state, cart: [] }
    case 'hydrate':
      return action.state
    default:
      return state
  }
}

interface StoreValue {
  cart: CartLine[]
  wishlist: string[]
  cartCount: number
  cartTotal: number
  cartProducts: { product: Product; qty: number }[]
  drawerOpen: boolean
  setDrawerOpen: (open: boolean) => void
  addToCart: (id: string, qty?: number) => void
  removeFromCart: (id: string) => void
  setQty: (id: string, qty: number) => void
  clearCart: () => void
  toggleWish: (id: string) => void
  inWishlist: (id: string) => boolean
  /** Quick-view modal: the product id currently previewed, or null */
  quickViewId: string | null
  openQuickView: (id: string) => void
  closeQuickView: () => void
}

const StoreContext = createContext<StoreValue | null>(null)

const initialState: State = { cart: [], wishlist: [] }

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [quickViewId, setQuickViewId] = useState<string | null>(null)

  // Hydrate from localStorage once on mount.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) dispatch({ type: 'hydrate', state: JSON.parse(raw) as State })
    } catch {
      /* ignore corrupt storage */
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* storage may be unavailable */
    }
  }, [state])

  // Single source of truth for body scroll-lock so the drawer and quick-view
  // modal never fight each other when one closes as the other opens.
  useEffect(() => {
    document.body.style.overflow = drawerOpen || quickViewId ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [drawerOpen, quickViewId])

  const value = useMemo<StoreValue>(() => {
    const cartProducts = state.cart
      .map((line) => {
        const product = getProduct(line.id)
        return product ? { product, qty: line.qty } : null
      })
      .filter((x): x is { product: Product; qty: number } => x !== null)

    const cartCount = state.cart.reduce((n, l) => n + l.qty, 0)
    const cartTotal = cartProducts.reduce(
      (sum, { product, qty }) => sum + product.price * qty,
      0,
    )

    return {
      cart: state.cart,
      wishlist: state.wishlist,
      cartCount,
      cartTotal,
      cartProducts,
      drawerOpen,
      setDrawerOpen,
      addToCart: (id, qty = 1) => {
        for (let i = 0; i < qty; i++) dispatch({ type: 'add', id })
        setQuickViewId(null)
        setDrawerOpen(true)
      },
      removeFromCart: (id) => dispatch({ type: 'remove', id }),
      setQty: (id, qty) => dispatch({ type: 'qty', id, qty }),
      clearCart: () => dispatch({ type: 'clear' }),
      toggleWish: (id) => dispatch({ type: 'toggleWish', id }),
      inWishlist: (id) => state.wishlist.includes(id),
      quickViewId,
      openQuickView: (id) => setQuickViewId(id),
      closeQuickView: () => setQuickViewId(null),
    }
  }, [state, drawerOpen, quickViewId])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
