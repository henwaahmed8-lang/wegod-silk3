import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Plus, Minus, ShoppingBag, Check } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useCart } from "../context/CartContext";
import { PRODUCTS } from "../data/products";
import { formatPrice } from "../utils/formatPrice";
import ProductCard from "../components/common/ProductCard";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { isAr } = useLanguage();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const title = isAr ? product.nameAr : product.nameEn;
  const description = isAr ? product.descriptionAr : product.descriptionEn;
  const benefits = isAr ? product.benefitsAr || [] : product.benefitsEn || [];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#737F51] dark:text-[#D3954E] hover:opacity-80 mb-8"
      >
        <ArrowLeft className={`w-4 h-4 ${isAr ? "rotate-180" : ""}`} />
        <span>{isAr ? "العودة للمتجر" : "Back to Collection"}</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Product Image */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[420px] aspect-[4/4.6] rounded-t-[13rem] rounded-b-3xl overflow-hidden border border-[#D0B98E]/50 dark:border-[#D3954E]/30 shadow-xl">
            <img
              src={product.image}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:col-span-7 space-y-6">
          <p className="text-xs uppercase tracking-[0.28em] font-bold text-[#D3954E]">
            {isAr ? "وجود · حرير طبيعي 100%" : "WEGOD · 100% Natural Silk"}
          </p>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-light leading-[1.3] text-[#404B2C] dark:text-[#F8F3E9]">
            {title}
          </h1>

          <p className="text-2xl font-bold text-[#D3954E]">
            {formatPrice(product.price, isAr ? "ar" : "en")}
          </p>

          <p className="text-base text-[#404B2C]/80 dark:text-[#EDDEC2]/80 leading-relaxed max-w-2xl">
            {description}
          </p>

          {benefits.length > 0 && (
            <div className="space-y-2.5 pt-2">
              <h3 className="text-xs uppercase tracking-[0.24em] font-bold text-[#737F51] dark:text-[#D3954E]">
                {isAr ? "أهم الفوائد" : "Key Benefits"}
              </h3>
              <ul className="space-y-2">
                {benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm">
                    <Check className="w-4 h-4 text-[#D3954E] mt-0.5 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Quantity + Add to Cart */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <div className="flex items-center gap-4 border border-[#D0B98E]/60 dark:border-[#D3954E]/40 rounded-full px-4 py-2.5">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-6 text-center font-bold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={(e) => addToCart(product, e, qty)}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-bold bg-[#404B2C] text-[#EDDEC2] hover:bg-[#D3954E] hover:text-[#1B2214] dark:bg-[#D3954E] dark:text-[#1B2214] transition-colors shadow-md"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{isAr ? "أضف إلى السلة" : "Add to Cart"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-24 pt-14 border-t border-[#D0B98E]/30">
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-serif font-light mb-10 text-center text-[#404B2C] dark:text-[#F8F3E9]">
          {isAr ? "منتجات قد تعجبك" : "You May Also Love"}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </section>
  );
}