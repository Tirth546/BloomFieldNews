import { PageHeader } from "@/components/page-header"
import { ProductCard } from "@/components/product-card"
import { lotteryProducts } from "@/lib/products"

export default function LotteryPage() {
  return (
    <>
      <PageHeader
        title="Lottery"
        description="Feeling lucky? Try your hand at our range of scratch cards and lottery tickets. You could be the next big winner!"
      />
      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {lotteryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
