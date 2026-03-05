import Image from "next/image"

export interface Product {
  id: string
  name: string
  category: string
  image: string
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
          {product.category}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-card-foreground">{product.name}</h3>
      </div>
    </div>
  )
}
