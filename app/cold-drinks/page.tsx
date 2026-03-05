import { PageHeader } from "@/components/page-header"
import { ProductCard } from "@/components/product-card"
import { coldDrinkProducts } from "@/lib/products"

export default function ColdDrinksPage() {
  return (
    <>
      <PageHeader
        title="Cold Drinks"
        description="Quench your thirst with our selection of refreshing cold drinks, from fizzy favourites and juices to water and energy drinks."
      />
      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {coldDrinkProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
