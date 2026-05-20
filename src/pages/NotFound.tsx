import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-5 py-32 text-center">
      <p className="kicker text-brass">404</p>
      <h1 className="display mt-4 text-[clamp(2.5rem,8vw,5rem)] leading-none text-ink">
        This piece has
        <br />
        <span className="italic text-brass">left the room.</span>
      </h1>
      <p className="mt-6 max-w-sm text-base leading-relaxed text-stone">
        The page you were looking for isn't here. Let us walk you back to the
        collection.
      </p>
      <Link
        to="/"
        className="group mt-9 inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm text-ivory transition-colors hover:bg-ink-soft"
      >
        Return home
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          strokeWidth={1.5}
        />
      </Link>
    </section>
  )
}
