import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/background.jpeg"
          alt="Bloomfield News convenience store interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/60" />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-4 py-28 sm:px-6 sm:py-36 lg:px-8 lg:py-44">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-secondary px-4 py-1.5 text-sm font-semibold text-secondary-foreground">
            Open 7 Days a Week
          </span>
          <h1 className="mt-6 font-serif text-4xl font-bold leading-tight text-background sm:text-5xl lg:text-6xl text-balance">
            Your Local Convenience Store in the UK
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-background/80 sm:text-xl">
            Everything you need, right on your doorstep. Fresh groceries, cold
            drinks, tobacco, lottery tickets, and so much more at Bloomfield News.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/groceries"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Shop Now
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-lg border border-background/30 bg-background/10 px-6 py-3 text-sm font-semibold text-background backdrop-blur-sm transition-colors hover:bg-background/20"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
