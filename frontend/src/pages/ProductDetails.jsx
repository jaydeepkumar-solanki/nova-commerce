import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { getProductById } from "../services/productService";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setProduct(null);
        setSelectedSize("");
        setQuantity(1);

        const response = await getProductById(id);

        // Support the API response envelope.
        const productData =
          response.data?.product ??
          response.data ??
          response.product ??
          response;

        if (!productData || !productData._id) {
          throw new Error("Product data is unavailable.");
        }

        // Normalize MongoDB fields for the existing frontend components.
        const normalizedProduct = {
          ...productData,
          id: productData._id,
          image: productData.images?.[0] || "",
          sizes: productData.sizes || [],
        };

        if (isMounted) {
          setProduct(normalizedProduct);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load product.",
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleAddToCart = () => {
    if (product.sizes.length > 0 && !selectedSize) {
      alert("Please select a size.");
      return;
    }

    if (product.stock <= 0) {
      alert("This product is currently out of stock.");
      return;
    }

    addToCart(product, selectedSize, quantity);
    alert("Product added to cart successfully!");
  };

  if (loading) {
    return (
      <div className="py-24 text-center">
        <p className="text-muted">Loading product...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="py-24 text-center">
        <h1 className="font-serif text-3xl">Product Not Found</h1>
        <p className="mt-3 text-sm text-muted">
          {error || "The requested product could not be found."}
        </p>
      </div>
    );
  }

  return (
    <main className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2">
      <div className="h-[550px] overflow-hidden bg-secondary">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted">
            No image available
          </div>
        )}
      </div>

      <div className="flex flex-col justify-center">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted">
          {product.category}
        </p>

        <h1 className="font-serif text-4xl">{product.name}</h1>

        <p className="mt-5 text-2xl font-medium">
          ₹{product.price.toLocaleString("en-IN")}
        </p>

        <p className="mt-6 leading-7 text-muted">{product.description}</p>

        {product.sizes.length > 0 && (
          <div className="mt-8">
            <h3 className="mb-4 text-sm font-medium">Select Size</h3>

            <div className="flex gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`h-11 w-11 border text-sm ${
                    selectedSize === size
                      ? "border-primary bg-primary text-white"
                      : "border-[#d8c8b5]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8">
          <h3 className="mb-3 text-sm font-medium">Quantity</h3>

          <div className="flex w-32 items-center justify-between border border-[#d8c8b5] px-4 py-3">
            <button
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              disabled={quantity <= 1}
            >
              -
            </button>

            <span>{quantity}</span>

            <button
              onClick={() =>
                setQuantity((prev) => Math.min(product.stock, prev + 1))
              }
              disabled={quantity >= product.stock}
            >
              +
            </button>
          </div>
        </div>

        {product.stock > 0 ? (
          <p className="mt-3 text-sm text-muted">
            {product.stock} items available
          </p>
        ) : (
          <p className="mt-3 text-sm text-red-700">Out of stock</p>
        )}

        <button
          onClick={handleAddToCart}
          disabled={product.stock <= 0}
          className="mt-8 flex items-center justify-center gap-3 bg-olive-950 px-8 py-4 text-sm uppercase tracking-widest text-white transition hover:bg-[#51483f] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ShoppingBag size={18} />
          Add to Cart
        </button>
      </div>
    </main>
  );
}

export default ProductDetails;
