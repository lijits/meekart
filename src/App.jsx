import { useState, useMemo, useRef } from "react";
import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import { products, categories } from "./data/products";
import { SlidersHorizontal } from "lucide-react";

const normalize = (str = "") =>
  str
    .toLowerCase()
    .replace(/kurthi/g, "kurti")
    .replace(/\s+/g, " ")
    .trim();

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("relevance");
  const [maxPrice, setMaxPrice] = useState(1500);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const productsRef = useRef(null);

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    if (value.trim() && selectedCategory !== "All") {
      setSelectedCategory("All");
    }
  };

  const filteredProducts = useMemo(() => {
    const q = normalize(searchQuery);
    const cat = normalize(selectedCategory);

    return products
      .filter((item) => {
        const matchesCat =
          q || cat === "all" || normalize(item.category) === cat;

        const haystack = normalize(
          [item.title, item.category, item.description, ...(item.tags || [])].join(" ")
        );
        const matchesSearch = !q || haystack.includes(q);
        const matchesPrice = item.price <= maxPrice;

        return matchesCat && matchesSearch && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === "price-low") return a.price - b.price;
        if (sortBy === "price-high") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        return 0;
      });
  }, [searchQuery, selectedCategory, sortBy, maxPrice]);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (id, newQty) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id));
    } else {
      setCart((prev) =>
        prev.map((i) => (i.id === id ? { ...i, qty: newQty } : i))
      );
    }
  };

  const handleRemove = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const resetFilters = () => {
    setSelectedCategory("All");
    setMaxPrice(1500);
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-[#F8F8FF] flex flex-col">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={handleSearchChange}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        cartCount={cart.reduce((sum, item) => sum + item.qty, 0)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <HeroBanner onShopNow={scrollToProducts} />

      {/* Main Catalog Section */}
      <main
        ref={productsRef}
        className="max-w-7xl w-full mx-auto px-4 py-8 flex-1"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Products For You
            <span className="text-sm font-normal text-gray-500 ml-2">
              ({filteredProducts.length} items)
            </span>
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Filter Sidebar */}
          <aside className="w-full lg:w-64 shrink-0 space-y-4">
            {/* Sort Box */}
            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-2">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-[#9F2089]"
              >
                <option value="relevance">Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Customer Ratings</option>
              </select>
            </div>

            {/* Filters Box */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-5">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <span className="font-bold text-sm text-gray-800 flex items-center gap-1.5">
                  <SlidersHorizontal className="w-4 h-4 text-[#9F2089]" />
                  FILTERS
                </span>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-[#9F2089] hover:underline cursor-pointer"
                >
                  Reset All
                </button>
              </div>

              {/* Category Filter */}
              <div>
                <h4 className="text-xs font-bold uppercase text-gray-500 mb-2.5">
                  Category
                </h4>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label
                      key={cat}
                      className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === cat}
                        onChange={() => setSelectedCategory(cat)}
                        className="accent-[#9F2089]"
                      />
                      <span>{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Slider */}
              <div className="pt-3 border-t border-gray-100">
                <div className="flex justify-between text-xs font-bold text-gray-600 mb-2">
                  <span>MAX PRICE</span>
                  <span className="text-[#9F2089]">₹{maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="150"
                  max="1500"
                  step="50"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#9F2089]"
                />
                <div className="flex justify-between text-[11px] text-gray-400 mt-1">
                  <span>₹150</span>
                  <span>₹1500</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <section className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
                <p className="text-gray-600 font-medium">
                  {searchQuery
                    ? `No products found for "${searchQuery}".`
                    : "No products found matching your filters."}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 rounded-lg bg-[#9F2089] px-4 py-2 text-sm font-medium text-white cursor-pointer"
                >
                  Show All Products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-2">
          <p className="font-bold text-base text-[#9F2089]">
            meekart <span className="font-normal text-xs text-gray-400">Shop Non-Stop</span>
          </p>
          <p>Designed & Developed by Liji.T.S</p>
        </div>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}