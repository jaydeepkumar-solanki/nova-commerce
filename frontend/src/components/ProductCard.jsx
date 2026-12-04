import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";

function ProductCard({ product }) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);

  return (
    <article className="group">
      {/* Product Image */}
      <div className="relative mb-4 aspect-[3/4] overflow-hidden bg-secondary">
        <Link to={`/product/${product.id}`} className="block h-full">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Wishlist Button - Outside Link */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white transition hover:bg-primary"
        >
          <Heart
            size={18}
            fill={isWishlisted ? "currentColor" : "none"}
            className={isWishlisted ? "text-red-500" : ""}
          />
        </button>

        {product.badge && (
          <span className="pointer-events-none absolute left-4 top-4 bg-white px-3 py-2 text-xs uppercase tracking-wider">
            {product.badge}
          </span>
        )}
      </div>

      {/* Product Details */}
      <Link to={`/product/${product.id}`} className="block">
        <div>
          <p className="mb-2 text-xs uppercase tracking-widest text-muted">
            {product.category}
          </p>

          <h3 className="mb-2 font-serif text-lg">{product.name}</h3>

          <p className="text-sm font-medium">
            ₹{product.price.toLocaleString("en-IN")}
          </p>
        </div>
      </Link>
    </article>
  );
}

export default ProductCard;
