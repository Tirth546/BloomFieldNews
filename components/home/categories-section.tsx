import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const categories = [
  {
    title: "Groceries",
    description: "Fresh produce, bakery, dairy, and everyday essentials.",
    image: "/images/groceries-category.jpg",
    href: "/groceries",
  },
  {
    title: "Cold Drinks",
    description: "Refreshing soft drinks, juices, water, and energy drinks.",
    image: "/images/cold-drinks-category.jpg",
    href: "/cold-drinks",
  },
  {
    title: "Tobacco",
    description: "A wide range of cigarettes, rolling tobacco, and accessories.",
    image: "/images/tobacco-category.jpg",
    href: "/tobacco",
  },
  {
    title: "Lottery",
    description: "Try your luck with scratch cards and lottery tickets.",
    image: "/images/lottery-category.jpg",
    href: "/lottery",
  },
]

export function CategoriesSection() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Browse Our Range
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Shop Categories
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Explore our carefully curated collection of products to find exactly
            what you need for your day.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-foreground/0 transition-colors duration-300 group-hover:bg-foreground/10" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-card-foreground">
                  {cat.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {cat.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors group-hover:text-primary/80">
                  Browse
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
