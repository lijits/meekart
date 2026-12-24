import { Truck, Banknote, RotateCcw, Sparkles } from "lucide-react";

export default function HeroBanner({ onShopNow }) {
  const handleImageError = (e, fallbackSrc) => {
    if (e.currentTarget.dataset.fallbackApplied) return;
    e.currentTarget.dataset.fallbackApplied = "true";
    e.currentTarget.src = fallbackSrc;
  };

  return (
    <section className="max-w-7xl mx-auto px-4 pt-6">
      <div className="bg-gradient-to-r from-[#FDEEF8] via-[#FCE7F5] to-[#F8D8EE] rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 border border-pink-100">
        {/* Left Content */}
        <div className="max-w-xl space-y-5">
          <span className="inline-flex items-center gap-1.5 bg-white text-[#9F2089] text-xs font-bold px-3 py-1 rounded-full shadow-xs">
            <Sparkles className="w-3.5 h-3.5" /> Maha Indian Savings Sale
          </span>

          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Lowest Prices <br />
            <span className="text-[#9F2089]">Best Quality</span> Shopping
          </h1>

          {/* Trust Badges Strip */}
          <div className="bg-white rounded-xl p-3.5 grid grid-cols-3 divide-x divide-gray-200 shadow-xs">
            <div className="flex items-center gap-2 pr-2">
              <Truck className="w-5 h-5 text-[#9F2089] shrink-0" />
              <span className="text-xs font-semibold text-gray-800">
                Free Delivery
              </span>
            </div>
            <div className="flex items-center gap-2 px-3">
              <Banknote className="w-5 h-5 text-[#9F2089] shrink-0" />
              <span className="text-xs font-semibold text-gray-800">
                Cash on Delivery
              </span>
            </div>
            <div className="flex items-center gap-2 pl-3">
              <RotateCcw className="w-5 h-5 text-[#9F2089] shrink-0" />
              <span className="text-xs font-semibold text-gray-800">
                7-Day Easy Returns
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onShopNow}
            className="bg-[#9F2089] hover:bg-[#831870] text-white font-semibold px-7 py-3.5 rounded-lg shadow-sm transition cursor-pointer"
          >
            Explore Deals Starting ₹179
          </button>
        </div>

        {/* Right Image Collage */}
        <div className="grid grid-cols-2 gap-4 w-full max-w-sm items-center">
          <div className="overflow-hidden rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-black/5">
            <img
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=400&q=80"
              alt="Women ethnic wear"
              onError={(e) => handleImageError(e, "/images/ethnic-banner.jpg")}
              className="h-56 w-full rounded-xl object-cover object-top"
            />
          </div>
          <div className="overflow-hidden rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-black/5">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80"
              alt="Women western wear"
              onError={(e) => handleImageError(e, "/images/western-banner.jpg")}
              className="h-56 w-full rounded-xl object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}