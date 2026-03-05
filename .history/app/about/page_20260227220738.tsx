import Image from "next/image"
import { PageHeader } from "@/components/page-header"
import { Heart, ShieldCheck, Users, Star } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Community First",
    description:
      "We believe in putting our community at the heart of everything we do. Our customers are our neighbours.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Products",
    description:
      "We stock only trusted brands and quality products, ensuring you always get the best value for your money.",
  },
  {
    icon: Users,
    title: "Friendly Service",
    description:
      "Our staff are warm, welcoming, and always happy to help. We treat every visitor like family.",
  },
  {
    icon: Star,
    title: "Always Improving",
    description:
      "We constantly listen to our customers and evolve to better serve the needs of the neighbourhood.",
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        description="Learn about the story behind Bloomfield News and the people who make it your favourite neighbourhood store."
      />

      {/* Story Section */}
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/store-image.jpeg"
                alt="The exterior of Bloomfield News convenience store"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                Our Story
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-foreground sm:text-4xl">
                A Local Favourite Since 2015
              </h2>
              <div className="mt-6 flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  Bloomfield News was founded in 2015 by the Patel family with a
                  simple mission: to provide the local community with a clean,
                  friendly, and well-stocked convenience store that feels like
                  home.
                </p>
                <p>
                  What started as a small corner shop has grown into a beloved
                  neighbourhood fixture. Over the years, we have expanded our
                  range to include fresh groceries, a wide selection of cold
                  drinks, tobacco products, lottery tickets, and much more.
                </p>
                <p>
                  Today, Bloomfield News serves hundreds of customers each day,
                  and we continue to invest in our store, our products, and most
                  importantly, our relationship with the community that we are
                  proud to call home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-card py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Our Mission
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-foreground sm:text-4xl text-balance">
              Serving Our Community with Pride
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Our mission is to be the most trusted and convenient local store in
              the neighbourhood. We strive to offer an exceptional shopping
              experience with quality products, competitive prices, and the
              warmest service you will find anywhere.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-xl border border-border bg-background p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-accent">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
