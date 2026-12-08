import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAdminProducts } from "../../services/adminProductService";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await getAdminProducts({
        page: 1,
        limit: 50,
        sort: "newest",
      });

      setProducts(response.data.products);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to load products. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-12">
      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted">
            NOVA Administration
          </p>

          <h1 className="font-serif text-4xl">Products</h1>

          <p className="mt-2 text-sm text-muted">
            Manage your store inventory and product information.
          </p>
        </div>

        <Link
          to="/admin/products/create"
          className="bg-primary px-6 py-3 text-center text-sm uppercase tracking-widest text-white transition hover:bg-[#51483f]"
        >
          Add Product
        </Link>
      </div>

      {loading && (
        <p className="py-12 text-center text-sm text-muted">
          Loading products...
        </p>
      )}

      {error && (
        <div className="border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
          <button onClick={fetchProducts} className="ml-3 underline">
            Retry
          </button>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="border border-[#d8c8b5] px-6 py-16 text-center">
          <h2 className="font-serif text-2xl">No products found</h2>
          <p className="mt-3 text-sm text-muted">
            Start by adding your first product.
          </p>
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="overflow-x-auto border border-[#d8c8b5]">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-[#eee8de] uppercase tracking-wider">
              <tr>
                <th className="px-5 py-4">Product</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Price</th>
                <th className="px-5 py-4">Stock</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product._id} className="border-t border-[#d8c8b5]">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={
                          product.images?.[0] ||
                          "https://placehold.co/60x75?text=NOVA"
                        }
                        alt={product.name}
                        className="h-16 w-12 bg-[#eee8de] object-cover"
                      />

                      <span className="font-medium">{product.name}</span>
                    </div>
                  </td>

                  <td className="px-5 py-4">{product.category}</td>

                  <td className="px-5 py-4">
                    ₹{Number(product.price).toLocaleString("en-IN")}
                  </td>

                  <td className="px-5 py-4">{product.stock}</td>

                  <td className="px-5 py-4">
                    <span
                      className={
                        product.isActive ? "text-green-700" : "text-red-700"
                      }
                    >
                      {product.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

export default AdminProducts;
