import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemove,
  onClearCart,
}) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const totalMrp = cart.reduce(
    (sum, item) => sum + item.originalPrice * item.qty,
    0
  );
  const totalSelling = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const totalDiscount = totalMrp - totalSelling;

  const handleCheckout = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      onClearCart();
      setOrderPlaced(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#9F2089]" />
            <h2 className="font-bold text-lg text-gray-900">
              Your MeeKart Cart ({cart.reduce((a, b) => a + b.qty, 0)})
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-100 cursor-pointer"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Cart Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {orderPlaced ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
              <CheckCircle2 className="w-16 h-16 text-[#23BB75]" />
              <h3 className="text-xl font-bold text-gray-900">
                Order Placed Successfully!
              </h3>
              <p className="text-sm text-gray-500">
                Thank you for shopping with MeeKart. Your items will be delivered soon!
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
              <ShoppingBag className="w-14 h-14 text-gray-300" />
              <p className="font-semibold text-gray-700">Your cart is empty</p>
              <p className="text-xs text-gray-400">
                Add items from MeeKart deals to get started!
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 border border-gray-200 rounded-xl p-3"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-24 object-cover rounded-lg shrink-0"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-gray-800 line-clamp-1">
                      {item.title}
                    </h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-bold text-gray-900">
                        ₹{item.price}
                      </span>
                      <span className="text-xs text-gray-400 line-through">
                        ₹{item.originalPrice}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button
                        onClick={() => onUpdateQty(item.id, item.qty - 1)}
                        className="p-1.5 hover:bg-gray-100 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold">{item.qty}</span>
                      <button
                        onClick={() => onUpdateQty(item.id, item.qty + 1)}
                        className="p-1.5 hover:bg-gray-100 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemove(item.id)}
                      className="text-gray-400 hover:text-red-500 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Price Summary */}
        {cart.length > 0 && !orderPlaced && (
          <div className="p-5 border-t border-gray-200 bg-gray-50 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Total Product Price</span>
                <span>₹{totalMrp}</span>
              </div>
              <div className="flex justify-between text-[#038D63] font-medium">
                <span>Total Discounts</span>
                <span>- ₹{totalDiscount}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Charges</span>
                <span className="text-[#038D63] font-semibold">FREE</span>
              </div>
              <div className="flex justify-between font-bold text-base text-gray-900 pt-2 border-t border-gray-200">
                <span>Order Total</span>
                <span>₹{totalSelling}</span>
              </div>
            </div>

            <div className="bg-emerald-50 text-[#038D63] text-xs font-semibold py-2 px-3 rounded-lg text-center">
              Yay! You saved ₹{totalDiscount} on this order
            </div>

            <button
              onClick={handleCheckout}
              className="w-full bg-[#9F2089] hover:bg-[#831870] text-white font-bold py-3 rounded-lg transition cursor-pointer"
            >
              Continue to Checkout (COD Available)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}