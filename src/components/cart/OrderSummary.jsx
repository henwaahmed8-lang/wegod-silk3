import React from "react";
import { useCart, FREE_SHIPPING_THRESHOLD } from "../../context/CartContext";
import { useLanguage } from "../../context/LanguageContext";
import { formatPrice } from "../../utils/formatPrice";

export default function OrderSummary({ actionButton }) {
  const { cartItems, cartSubtotal } = useCart();
  const { isAr } = useLanguage();

  const shipping = cartSubtotal >= FREE_SHIPPING_THRESHOLD || cartSubtotal === 0 ? 0 : 60;
  const total = cartSubtotal + shipping;

  return (
    <div className="p-6 rounded-3xl bg-[#EDDEC2]/35 dark:bg-[#161C10] border border-[#D0B98E]/40 dark:border-[#D3954E]/25 space-y-4">
      <h3 className="text-xl font-serif">
        {isAr ? "ملخص الطلب" : "Order Summary"}
      </h3>

      <div className="space-y-2.5 text-sm border-b border-[#D0B98E]/30 pb-4">
        {cartItems.map((item) => (
          <div key={item.id} className="flex justify-between gap-2">
            <span className="opacity-80">
              {isAr ? item.nameAr : item.nameEn} × {item.quantity}
            </span>
            <span className="font-medium">
              {formatPrice(item.price * item.quantity, isAr ? "ar" : "en")}
            </span>
          </div>
        ))}
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="opacity-75">{isAr ? "المجموع الفرعي" : "Subtotal"}</span>
          <span>{formatPrice(cartSubtotal, isAr ? "ar" : "en")}</span>
        </div>
        <div className="flex justify-between">
          <span className="opacity-75">{isAr ? "الشحن" : "Shipping"}</span>
          <span className={shipping === 0 ? "text-[#737F51] dark:text-[#D3954E] font-semibold" : ""}>
            {shipping === 0
              ? isAr ? "مجاني" : "Free"
              : formatPrice(shipping, isAr ? "ar" : "en")}
          </span>
        </div>
        <div className="flex justify-between text-base font-bold pt-2 border-t border-[#D0B98E]/30">
          <span>{isAr ? "الإجمالي" : "Total"}</span>
          <span className="text-[#D3954E]">{formatPrice(total, isAr ? "ar" : "en")}</span>
        </div>
      </div>

      {actionButton}
    </div>
  );
}