import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <article className="group">
      <Link to={`/product/${product.id}`} className="block">
        {/* Product Image */}
        <div className="relative mb-4 aspect-[3/4] overflow-hidden bg-secondary">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          
          {/* Wishlist Button */}
          <button
            aria-label={`Add ${product.name} to wishlist`}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white transition hover:bg-primary hover:text-white"
          >
            <Heart size={18} />
          </button>

          {product.badge && (
            <span className="absolute left-4 top-4 bg-white px-3 py-2 text-xs uppercase tracking-wider">
              {product.badge}
            </span>
          )}
        </div>
        {/* Product Details */}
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
