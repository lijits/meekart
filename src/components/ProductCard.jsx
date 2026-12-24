import { Star, ShoppingBag } from "lucide-react";

export default function ProductCard({ product, onAddToCart }) {
  const hasDiscount =
    typeof product.originalPrice === "number" &&
    product.originalPrice > product.price &&
    product.originalPrice > 0;

  const discount = hasDiscount
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  const ratingValue = Number(product.rating ?? 0);
  const reviewCount = Number(product.reviews ?? 0);

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      {/* Product Image */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-2.5 top-2.5 rounded-md bg-[#9F2089] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-xs">
            {product.badge}
          </span>
        )}
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between gap-2.5 p-3.5">
        <div className="space-y-1">
          {product.category && (
            <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
              {product.category}
            </p>
          )}
          <h3
            className="line-clamp-1 text-sm font-semibold text-gray-800"
            title={product.title}
          >
            {product.title}
          </h3>
        </div>

        <div className="space-y-2">
          {/* Price Row */}
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="text-lg font-extrabold text-gray-900">
              ₹{product.price}
            </span>
            {hasDiscount && (
              <>
                <span className="text-xs text-gray-400 line-through">
                  ₹{product.originalPrice}
                </span>
                <span className="text-xs font-bold text-[#038D63]">
                  {discount}% off
                </span>
              </>
            )}
          </div>

          {/* Free Delivery Tag */}
          {product.freeDelivery && (
            <span className="inline-block w-fit rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-semibold text-gray-700">
              Free Delivery
            </span>
          )}

          {/* Rating + Add to Cart */}
          <div className="mt-1 flex items-center justify-between gap-2 border-t border-gray-100 pt-2">
            <div className="flex min-w-0 items-center gap-1.5">
              {ratingValue > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#23BB75] px-2 py-0.5 text-xs font-bold text-white">
                  {ratingValue.toFixed(1)}
                  <Star className="h-3 w-3 fill-white" />
                </span>
              )}
              {reviewCount > 0 && (
                <span className="truncate text-xs text-gray-400">
                  ({reviewCount.toLocaleString()})
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#9F2089] px-2.5 py-1.5 text-xs font-semibold text-[#9F2089] transition hover:bg-[#9F2089] hover:text-white cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Add
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}