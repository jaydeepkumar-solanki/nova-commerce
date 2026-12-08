import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useWishlist } from "../context/WishlistContext";

function Wishlist() {
  const { wishlistItems } = useWishlist();

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-10">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted">
          Your Favorites
        </p>

        <h1 className="font-serif text-4xl">My Wishlist</h1>

        <p className="mt-3 text-sm text-muted">
          {wishlistItems.length} saved products
        </p>
      </div>

      {wishlistItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {wishlistItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <h2 className="font-serif text-2xl">Your wishlist is empty</h2>

          <p className="mt-3 text-sm text-muted">
            Save your favourite products and find them here.
          </p>

          <Link
            to="/shop"
            className="mt-8 inline-block bg-olive-900 px-8 py-4 text-sm uppercase tracking-widest text-white"
          >
            Explore Products
          </Link>
        </div>
      )}
    </main>
  );
}

export default Wishlist;
