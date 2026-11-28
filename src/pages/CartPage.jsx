import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { formatPrice } from "../utils/formatPrice";
import OrderSummary from "../components/cart/OrderSummary";

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart } = useCart();
  const { isAr } = useLanguage();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <section className="max-w-2xl mx-auto px-4 py-28 text-center space-y-4">
        <ShoppingBag className="w-12 h-12 text-[#D3954E] mx-auto" />
        <h1 className="text-2xl sm:text-3xl font-serif font-light leading-[1.3] text-[#404B2C] dark:text-[#F8F3E9]">
          {isAr ? "سلة الحرير فارغة" : "Your Silk Bag is Empty"}
        </h1>
        <Link
          to="/shop"
          className="inline-block px-7 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-bold bg-[#404B2C] text-[#EDDEC2] dark:bg-[#D3954E] dark:text-[#1B2214]"
        >
          {isAr ? "تصفح المنتجات" : "Explore Shop"}
        </Link>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-light leading-[1.3] mb-10 text-[#404B2C] dark:text-[#F8F3E9]">
        {isAr ? "سلة التسوق" : "Your Silk Bag"}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 p-4 rounded-2xl bg-[#EDDEC2]/30 dark:bg-[#141A0F] border border-[#D0B98E]/40"
            >
              <img
                src={item.image}
                alt={isAr ? item.nameAr : item.nameEn}
                className="w-20 h-24 object-cover rounded-xl"
              />
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between gap-2">
                  <h3 className="text-lg font-serif">
                    {isAr ? item.nameAr : item.nameEn}
                  </h3>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="opacity-60 hover:text-red-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#D3954E]">
                    {formatPrice(item.price, isAr ? "ar" : "en")}
                  </span>
                  <div className="flex items-center gap-3 border border-[#D0B98E]/50 rounded-full px-3 py-1">
                    <button type="button" onClick={() => updateQuantity(item.id, -1)}>
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-semibold">{item.quantity}</span>
                    <button type="button" onClick={() => updateQuantity(item.id, 1)}>
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-4">
          <OrderSummary
            actionButton={
              <button
                type="button"
                onClick={() => navigate("/checkout")}
                className="w-full mt-2 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-bold bg-[#404B2C] text-[#EDDEC2] hover:bg-[#D3954E] hover:text-[#1B2214] dark:bg-[#D3954E] dark:text-[#1B2214] transition-colors"
              >
                {isAr ? "إتمام الطلب" : "Proceed to Checkout"}
              </button>
            }
          />
        </div>
      </div>
    </section>
  );
}