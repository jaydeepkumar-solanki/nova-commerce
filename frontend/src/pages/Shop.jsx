import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productService";

function Shop() {
  // Filter states
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  // API data states
  const [products, setProducts] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const productsPerPage = 4;

  // Fetch products whenever filters or page change
  useEffect(() => {
    let isActive = true;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        // Convert frontend sort values into backend sort values
        const sortOptions = {
          default: "newest",
          "low-high": "price_low",
          "high-low": "price_high",
        };

        const params = {
          page: currentPage,
          limit: productsPerPage,
          sort: sortOptions[sort],
        };

        if (search.trim()) {
          params.search = search.trim();
        }

        if (category !== "All") {
          params.category = category;
        }

        const response = await getProducts(params);

        if (!isActive) return;

        // Convert backend product structure into ProductCard format
        const formattedProducts = response.data.products.map((product) => ({
          id: product._id,
          name: product.name,
          category: product.category,
          price: product.price,
          image:
            product.images?.[0] ||
            "https://placehold.co/600x800?text=NOVA+Commerce",
          badge: product.isFeatured ? "Featured" : "",
        }));

        setProducts(formattedProducts);
        setTotalProducts(response.data.pagination.totalProducts);
        setTotalPages(response.data.pagination.totalPages);
      } catch (error) {
        if (!isActive) return;

        console.error("Failed to fetch products:", error);

        setError(
          error.response?.data?.message ||
            "Unable to load products. Please try again.",
        );
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      isActive = false;
    };
  }, [search, category, sort, currentPage]);

  // Search handler
  const handleSearch = (event) => {
    setSearch(event.target.value);
    setCurrentPage(1);
  };

  // Category handler
  const handleCategoryChange = (item) => {
    setCategory(item);
    setCurrentPage(1);
  };

  // Sort handler
  const handleSortChange = (event) => {
    setSort(event.target.value);
    setCurrentPage(1);
  };

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-10">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted">
          Explore NOVA
        </p>
        <h1 className="font-serif text-4xl md:text-5xl">All Products</h1>
        <p className="mt-3 text-muted">
          Discover timeless pieces for every occasion.
        </p>
      </div>

      {/* Search and Sort */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 border-b border-[#d8c8b5] py-2 sm:w-80">
          <Search size={18} />
          <input
            type="search"
            value={search}
            onChange={handleSearch}
            placeholder="Search products..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <select
          value={sort}
          onChange={handleSortChange}
          className="border border-[#d8c8b5] bg-transparent px-4 py-3 text-sm outline-none"
        >
          <option value="default">Sort: Featured</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </div>

      {/* Category Filters */}
      <div className="mb-8 flex flex-wrap gap-3">
        {["All", "Men", "Women", "Accessories"].map((item) => (
          <button
            key={item}
            onClick={() => handleCategoryChange(item)}
            className={`border px-5 py-2 text-sm transition ${
              category === item
                ? "border-primary bg-primary text-olive-900"
                : "border-[#d8c8b5] hover:border-primary"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Product Count */}
      <p className="mb-6 text-sm text-muted">
        Showing {products.length} of {totalProducts} products
      </p>

      {/* Loading State */}
      {loading && (
        <div className="py-20 text-center">
          <p className="text-sm text-muted">Loading products...</p>
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="py-20 text-center">
          <h2 className="font-serif text-2xl">Something went wrong</h2>
          <p className="mt-2 text-sm text-muted">{error}</p>
        </div>
      )}

      {/* Products Grid */}
      {!loading && !error && products.length > 0 && (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && products.length === 0 && (
        <div className="py-20 text-center">
          <h2 className="font-serif text-2xl">No products found</h2>
          <p className="mt-2 text-sm text-muted">
            Try changing your search or category.
          </p>
        </div>
      )}

      {/* Pagination */}
      {!loading && !error && totalPages > 1 && (
        <div className="mt-12 flex items-center justify-center gap-3">
          <button
            onClick={() => setCurrentPage((prev) => prev - 1)}
            disabled={currentPage === 1}
            className="border border-[#d8c8b5] px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index + 1)}
              className={`h-10 w-10 text-sm ${
                currentPage === index + 1
                  ? "bg-primary text-olive-900"
                  : "border border-[#d8c8b5]"
              }`}
            >
              {index + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((prev) => prev + 1)}
            disabled={currentPage === totalPages}
            className="border border-[#d8c8b5] px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </main>
  );
}

export default Shop;
