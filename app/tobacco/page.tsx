import { PageHeader } from "@/components/page-header"
import { ProductCard } from "@/components/product-card"
import { tobaccoProducts } from "@/lib/products"

export default function TobaccoPage() {
  return (
    <>
      <PageHeader
        title="Tobacco"
        description="Find a wide selection of cigarettes, rolling tobacco, and accessories. All products are for customers aged 18 and above."
      />
      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 rounded-lg border border-secondary/50 bg-secondary/10 p-4">
            <p className="text-sm font-medium text-secondary-foreground">
              You must be 18 or older to purchase tobacco products. Smoking is harmful to health.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {tobaccoProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
