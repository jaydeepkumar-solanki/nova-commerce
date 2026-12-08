import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import FeaturedProducts from "./components/FeaturedProducts";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Account from "./pages/Account";
import AdminDashboard from "./pages/AdminDashboard";
import AdminProducts from "./pages/Admin/AdminProducts";

function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
        {/* Hero Content */}
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-muted">
            Discover Your Style
          </p>

          <h1 className="mb-6 font-serif text-5xl leading-tight md:text-7xl">
            Elegance in Every Detail.
          </h1>

          <p className="mb-8 max-w-md leading-7 text-muted">
            Discover timeless fashion pieces designed to make every moment feel
            special.
          </p>

          <button className="bg-olive-900 px-8 py-4 text-sm uppercase tracking-widest text-white transition hover:bg-[#51483f]">
            Explore Collection
          </button>
        </div>

        {/* Hero Image */}
        <div className="h-[450px] overflow-hidden bg-secondary">
          <img
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900"
            alt="Premium fashion collection"
            className="h-full w-full object-cover"
          />
        </div>
      </section>
      <FeaturedProducts />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <BrowserRouter>
            <Navbar />

            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/account" element={<Account />} />
              </Route>
              <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/products" element={<AdminProducts />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
