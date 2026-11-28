import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, Plus, Minus, Trash2, ShoppingBag, Truck } from "lucide-react";
import { useCart, FREE_SHIPPING_THRESHOLD } from "../../context/CartContext";
import { useLanguage } from "../../context/LanguageContext";
import { formatPrice } from "../../utils/formatPrice";

function CartItemImage({ item, alt }) {
  const initialSrc =
    item.image || item.img || item.thumbnail || item.images?.[0] || "/logo.png";
  const [imgSrc, setImgSrc] = useState(initialSrc);
  const [fallbackStep, setFallbackStep] = useState(0);

  const handleError = () => {
    const cleanBase = initialSrc
      .replace(/\.(jpg\.jpeg|jpeg|jpg|png|webp)$/i, "")
      .replace(/%20/g, " ");

    const candidates = [
      encodeURI(`${cleanBase}.jpg.jpeg`),
      encodeURI(`${cleanBase}.jpg`),
      encodeURI(`${cleanBase}.jpeg`),
      encodeURI(`${cleanBase}.png`),
      "/logo.png",
    ];

    if (fallbackStep < candidates.length) {
      setImgSrc(candidates[fallbackStep]);
      setFallbackStep((prev) => prev + 1);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      onError={handleError}
      className="w-16 h-20 object-cover rounded-xl"
    />
  );
}

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    remainingForFreeShipping,
  } = useCart();
  const { isAr } = useLanguage();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const progress = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const goTo = (path) => {
    setIsCartOpen(false);
    navigate(path);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-black/50 backdrop-blur-xs"
      />

      {/* Drawer Panel */}
      <aside className="relative w-full max-w-md h-full bg-[#F8F3E9] dark:bg-[#12170D] text-[#404B2C] dark:text-[#F8F3E9] shadow-2xl flex flex-col border-s border-[#D0B98E]/40 dark:border-[#D3954E]/25">
        {/* Header */}
        <div className="p-5 border-b border-[#D0B98E]/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#D3954E]" />
            <h2 className="text-xl font-serif">
              {isAr ? "سلة الحرير" : "Your Silk Bag"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 rounded-full hover:bg-[#D0B98E]/20"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="px-5 py-3 bg-[#EDDEC2]/40 dark:bg-[#1A2113] border-b border-[#D0B98E]/25">
          <div className="flex items-center gap-2 text-xs mb-1.5">
            <Truck className="w-4 h-4 text-[#D3954E]" />
            <span>
              {remainingForFreeShipping === 0
                ? isAr
                  ? "مبروك! حصلت على شحن مجاني"
                  : "You unlocked Free Shipping!"
                : isAr
                ? `متبقي ${formatPrice(remainingForFreeShipping, "ar")} للشحن المجاني`
                : `Add ${formatPrice(remainingForFreeShipping, "en")} for Free Shipping`}
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[#D0B98E]/30 overflow-hidden">
            <div
              className="h-full bg-[#D3954E] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-70 space-y-3">
              <ShoppingBag className="w-10 h-10 text-[#D3954E]" />
              <p className="font-serif text-lg">
                {isAr ? "السلة فارغة حالياً" : "Your bag is currently empty"}
              </p>
              <button
                type="button"
                onClick={() => goTo("/shop")}
                className="px-5 py-2 rounded-full text-xs uppercase tracking-widest bg-[#404B2C] text-[#EDDEC2] dark:bg-[#D3954E] dark:text-[#1B2214]"
              >
                {isAr ? "تصفح المنتجات" : "Explore Shop"}
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 p-3 rounded-2xl bg-white/60 dark:bg-[#1A2113] border border-[#D0B98E]/30"
              >
                <CartItemImage
                  item={item}
                  alt={isAr ? item.nameAr : item.nameEn}
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-serif text-base leading-snug">
                      {isAr ? item.nameAr : item.nameEn}
                    </h4>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="text-[#404B2C]/50 dark:text-[#EDDEC2]/50 hover:text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs font-bold text-[#D3954E]">
                      {formatPrice(item.price, isAr ? "ar" : "en")}
                    </span>
                    <div className="flex items-center gap-2 border border-[#D0B98E]/40 rounded-full px-2 py-0.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-0.5"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-semibold w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-0.5"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-[#D0B98E]/30 space-y-3 bg-[#F8F3E9] dark:bg-[#12170D]">
            <div className="flex items-center justify-between text-sm">
              <span className="opacity-75">{isAr ? "الإجمالي" : "Subtotal"}</span>
              <span className="text-lg font-bold text-[#D3954E]">
                {formatPrice(cartSubtotal, isAr ? "ar" : "en")}
              </span>
            </div>
            <button
              type="button"
              onClick={() => goTo("/checkout")}
              className="w-full py-3 rounded-full text-xs uppercase tracking-[0.2em] font-bold bg-[#404B2C] text-[#EDDEC2] hover:bg-[#D3954E] hover:text-[#1B2214] dark:bg-[#D3954E] dark:text-[#1B2214] transition-colors"
            >
              {isAr ? "إتمام الطلب" : "Proceed to Checkout"}
            </button>
            <button
              type="button"
              onClick={() => goTo("/cart")}
              className="w-full py-2 text-xs uppercase tracking-[0.18em] opacity-75 hover:opacity-100"
            >
              {isAr ? "عرض السلة بالكامل" : "View Full Cart"}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}