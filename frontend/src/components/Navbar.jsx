import { Search, Heart, ShoppingBag, Menu } from "lucide-react";

function Navbar() {
  return (
    <header className="w-full border-b border-[#d8c8b5]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        {/* Logo */}
        <a href="/" className="font-serif text-2xl font-bold tracking-widest">
          NOVA
        </a>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          <a href="/">Home</a>
          <a href="/shop">Shop</a>
          <a href="/collections">Collections</a>
          <a href="/about">About</a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-5">
          <button aria-label="Search">
            <Search size={20} />
          </button>

          <button aria-label="Wishlist">
            <Heart size={20} />
          </button>

          <button aria-label="Shopping cart">
            <ShoppingBag size={20} />
          </button>

          <button className="md:hidden" aria-label="Open menu">
            <Menu size={22} />
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
