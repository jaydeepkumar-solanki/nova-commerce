import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import ProductCard from "../components/ProductCard";

const products = [
  {
    id: 1,
    name: "Classic Linen Shirt",
    category: "Men",
    price: 2499,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600",
  },
  {
    id: 2,
    name: "Minimal Summer Dress",
    category: "Women",
    price: 3299,
    badge: "New Arrival",
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600",
  },
  {
    id: 3,
    name: "Casual Jacket",
    category: "Men",
    price: 4199,
    badge: "",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600",
  },
  {
    id: 4,
    name: "Elegant Everyday Outfit",
    category: "Women",
    price: 2899,
    badge: "",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
  },
  {
    id: 5,
    name: "Classic White Shirt",
    category: "Men",
    price: 1999,
    badge: "",
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600",
  },
  {
    id: 6,
    name: "Floral Summer Dress",
    category: "Women",
    price: 3599,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600",
  },
  {
    id: 7,
    name: "Casual Sneakers",
    category: "Accessories",
    price: 2999,
    badge: "",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
  {
    id: 8,
    name: "Leather Handbag",
    category: "Accessories",
    price: 4999,
    badge: "New Arrival",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
  },
];

function Shop() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  // filter products by search , category and price
  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLocaleLowerCase()
        .includes(search.toLocaleLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "low-high") return a.price - b.price;
      if (sort === "high-low") return b.price - a.price;
      return 0;
    });

  // Product per page
  const productsPerPage = 4;

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;

  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage,
  );

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, category, sort]);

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
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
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
            onClick={() => setCategory(item)}
            className={`border px-5 py-2 text-sm transition ${
              category === item
                ? "border-primary bg-primary text-white"
                : "border-[#d8c8b5] hover:border-primary"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Product Count */}
      <p className="mb-6 text-sm text-muted">
        Showing {filteredProducts.length} products
      </p>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {currentProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <h2 className="font-serif text-2xl">No products found</h2>
          <p className="mt-2 text-sm text-muted">
            Try changing your search or category.
          </p>
        </div>
      )}

      {totalPages > 1 && (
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
                  ? "bg-primary text-white"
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
