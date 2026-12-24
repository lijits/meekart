import { Search, ShoppingBag, User, X } from "lucide-react";
import { categories } from "../data/products";

export default function Navbar({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  cartCount,
  onOpenCart,
}) {
  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleCategoryClick("All")}
          className="shrink-0 text-2xl font-extrabold tracking-tight text-[#9F2089] cursor-pointer"
        >
          meekart
        </button>

        {/* Search */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="relative flex flex-1 max-w-xl items-center"
        >
          <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-gray-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Try Saree, Kurti, Jhumka or Search by Product..."
            className="w-full rounded-full border border-gray-300 bg-gray-50 py-2 pl-10 pr-9 text-sm text-gray-800 placeholder:text-gray-400 focus:border-[#9F2089] focus:bg-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3 text-gray-400 hover:text-gray-700 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </form>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-5 text-sm font-medium text-gray-700">
          <button
            type="button"
            className="hidden sm:flex items-center gap-1.5 hover:text-[#9F2089] cursor-pointer"
          >
            <User className="h-4 w-4" />
            <span>Profile</span>
          </button>
          <button
            type="button"
            onClick={onOpenCart}
            className="flex items-center gap-1.5 rounded-full bg-[#FDF2FB] px-3.5 py-1.5 text-[#9F2089] hover:bg-[#f7dff3] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Cart ({cartCount})</span>
          </button>
        </div>
      </div>

      {/* Categories */}
      <nav className="mx-auto flex max-w-7xl gap-6 overflow-x-auto border-t border-gray-100 px-4 py-2 text-sm">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryClick(cat)}
              className={`whitespace-nowrap pb-1 border-b-2 transition cursor-pointer ${
                active
                  ? "border-[#9F2089] font-semibold text-[#9F2089]"
                  : "border-transparent text-gray-600 hover:text-[#9F2089]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </nav>
    </header>
  );
}