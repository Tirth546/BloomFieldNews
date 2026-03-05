import { Clock, Heart, MapPin, Truck } from "lucide-react"

const features = [
  {
    icon: Clock,
    title: "Open Every Day",
    description:
      "Conveniently open early morning to late evening, 7 days a week, so you never miss what you need.",
  },
  {
    icon: Heart,
    title: "Family Owned & Run",
    description:
      "A family-run business that cares about the community and treats every customer like a neighbour.",
  },
  {
    icon: MapPin,
    title: "Right on Your Doorstep",
    description:
      "Located in the heart of Bloomfield, we are just a short walk away for all your daily essentials.",
  },
  {
    icon: Truck,
    title: "Fresh Stock Daily",
    description:
      "We receive fresh deliveries every day to make sure our shelves are always stocked with quality products.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-card py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Why Us
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Why Choose Bloomfield News?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            We take pride in offering a premium shopping experience with the
            warmth and care of a local family store.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border bg-background p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-accent transition-colors group-hover:bg-primary">
                <feature.icon className="h-6 w-6 text-primary transition-colors group-hover:text-primary-foreground" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
