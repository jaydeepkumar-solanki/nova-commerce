import { useParams } from "react-router-dom";
import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

const products = [
  {
    id: 1,
    name: "Classic Linen Shirt",
    category: "Men",
    price: 2499,
    description:
      "A timeless linen shirt designed for everyday comfort and effortless style.",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=900",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 2,
    name: "Minimal Summer Dress",
    category: "Women",
    price: 3299,
    description:
      "An elegant summer dress with a clean silhouette and comfortable fit.",
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=900",
    sizes: ["S", "M", "L"],
  },
  {
    id: 3,
    name: "Casual Jacket",
    category: "Men",
    price: 4199,
    description:
      "A versatile jacket that adds a refined touch to casual outfits.",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900",
    sizes: ["M", "L", "XL"],
  },
  {
    id: 4,
    name: "Elegant Everyday Outfit",
    category: "Women",
    price: 2899,
    description:
      "A versatile everyday outfit with a sophisticated, minimal look.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
    sizes: ["S", "M", "L"],
  },
  {
    id: 5,
    name: "Classic White Shirt",
    category: "Men",
    price: 1999,
    description: "A wardrobe essential with a timeless design.",
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=900",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 6,
    name: "Floral Summer Dress",
    category: "Women",
    price: 3599,
    description: "A fresh floral style for warm-weather occasions.",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=900",
    sizes: ["S", "M", "L"],
  },
  {
    id: 7,
    name: "Casual Sneakers",
    category: "Accessories",
    price: 2999,
    description: "Everyday sneakers designed for comfort and casual styling.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
    sizes: ["7", "8", "9", "10"],
  },
  {
    id: 8,
    name: "Leather Handbag",
    category: "Accessories",
    price: 4999,
    description: "A minimal handbag that complements everyday outfits.",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900",
    sizes: [],
  },
];

function ProductDetails() {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCart();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="py-24 text-center">
        <h1 className="font-serif text-3xl">Product Not Found</h1>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (product.sizes.length > 0 && !selectedSize) {
      alert("Please select a size.");
      return;
    }
    addToCart(product, selectedSize, quantity);
    alert("Product added to cart successfully!");
  };

  return (
    <main className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2">
      <div className="h-[550px] overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
        />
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
            >
              -
            </button>

            <span>{quantity}</span>

            <button onClick={() => setQuantity((prev) => prev + 1)}>+</button>
          </div>
        </div>

        <button
          onClick={handleAddToCart}
          className="mt-8 flex items-center justify-center gap-3 bg-olive-950 px-8 py-4 text-sm uppercase tracking-widest text-white transition hover:bg-[#51483f]"
        >
          <ShoppingBag size={18} />
          Add to Cart
        </button>
      </div>
    </main>
  );
}

export default ProductDetails;
