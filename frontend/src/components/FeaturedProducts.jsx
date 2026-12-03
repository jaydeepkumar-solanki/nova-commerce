import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    name: "Classic Linen Shirt",
    category: "Men",
    price: 2499,
    badge: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600",
  },
  {
    id: 2,
    name: "Minimal Summer Dress",
    category: "Women",
    price: 3299,
    badge: "New Arrival",
    image:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600",
  },
  {
    id: 3,
    name: "Everyday Casual Jacket",
    category: "Men",
    price: 4199,
    badge: "",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600",
  },
  {
    id: 4,
    name: "Elegant Everyday Outfit",
    category: "Women",
    price: 2899,
    badge: "",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
  },
];

function FeaturedProducts() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      {/* Section Heading */}
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted">
            Curated For You
          </p>

          <h2 className="font-serif text-3xl md:text-4xl">
            Featured Collection
          </h2>
        </div>

        <a
          href="/shop"
          className="text-sm underline underline-offset-4 transition hover:text-muted"
        >
          View All Products
        </a>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;