import { PageHeader } from "@/components/page-header"
import { ProductCard } from "@/components/product-card"
import { groceryProducts } from "@/lib/products"

export default function GroceriesPage() {
  return (
    <>
      <PageHeader
        title="Groceries"
        description="Browse our range of fresh produce, bakery items, dairy, and everyday pantry essentials. Quality products at great prices."
      />
      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {groceryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
