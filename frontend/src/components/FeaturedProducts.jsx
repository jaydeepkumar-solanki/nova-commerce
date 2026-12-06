import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { getProducts } from "../services/productService";

function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getProducts({
          limit: 50,
          sort: "newest",
        });

        const allProducts = response.data.products;

        const featuredProducts = allProducts
          .filter((product) => product.isFeatured)
          .slice(0, 4)
          .map((product) => ({
            ...product,
            id: product._id,
            image: product.images?.[0] || "",
          }));

        if (isMounted) {
          setProducts(featuredProducts);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message || "Unable to load featured products.",
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchFeaturedProducts();

    return () => {
      isMounted = false;
    };
  }, []);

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

      {/* Loading State */}
      {loading && (
        <p className="py-12 text-center text-sm text-muted">
          Loading featured products...
        </p>
      )}

      {/* Error State */}
      {!loading && error && (
        <p className="py-12 text-center text-sm text-red-700">{error}</p>
      )}

      {/* Product Grid */}
      {!loading && !error && products.length > 0 && (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && products.length === 0 && (
        <p className="py-12 text-center text-sm text-muted">
          No featured products available right now.
        </p>
      )}
    </section>
  );
}

export default FeaturedProducts;
