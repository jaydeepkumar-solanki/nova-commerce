import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartSubtotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-24 text-center">
        <h1 className="font-serif text-4xl">Your Cart Is Empty</h1>
        <p className="mt-4 text-muted">
          Discover something beautiful for your wardrobe.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-block bg-primary px-8 py-4 text-sm text-olive-900"
        >
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="mb-10 font-serif text-4xl">Shopping Cart</h1>

      <div className="grid gap-12 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {cartItems.map((item) => (
            <div
              key={`${item.id}-${item.selectedSize}`}
              className="flex gap-5 border-b border-[#d8c8b5] pb-6"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-36 w-28 object-cover"
              />

              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <h2 className="font-serif text-xl">{item.name}</h2>
                  <p className="mt-2 text-sm text-muted">
                    {item.selectedSize
                      ? `Size: ${item.selectedSize}`
                      : "Standard size"}
                  </p>
                  <p className="mt-2 font-medium">
                    ₹{item.price.toLocaleString("en-IN")}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 border border-[#d8c8b5] px-3 py-2">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.selectedSize,
                          item.quantity - 1,
                        )
                      }
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.selectedSize,
                          item.quantity + 1,
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id, item.selectedSize)}
                    aria-label={`Remove ${item.name}`}
                    className="text-muted hover:text-red-600"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="h-fit border border-[#d8c8b5] p-6">
          <h2 className="font-serif text-2xl">Order Summary</h2>

          <div className="mt-6 flex justify-between">
            <span>Subtotal</span>
            <span>₹{cartSubtotal.toLocaleString("en-IN")}</span>
          </div>

          <p className="mt-3 text-xs text-muted">
            Shipping and taxes will be calculated at checkout.
          </p>

          <button
            disabled
            className="mt-8 w-full cursor-not-allowed bg-primary px-6 py-4 text-sm uppercase tracking-widest text-white opacity-60"
          >
            Checkout — Coming Soon
          </button>

          <Link to="/shop" className="mt-5 block text-center text-sm underline">
            Continue Shopping
          </Link>
        </aside>
      </div>
    </main>
  );
}

export default Cart;
