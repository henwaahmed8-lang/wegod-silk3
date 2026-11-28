import React from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../utils/formatPrice";

export default function ProductCard({ product, offsetClass = "" }) {
  const { isAr } = useLanguage();
  const { addToCart } = useCart();

  const getText = (objVal, enVal, arVal) => {
    if (objVal && typeof objVal === "object") {
      return isAr ? objVal.ar || objVal.en : objVal.en || objVal.ar;
    }
    return isAr ? arVal || objVal : enVal || objVal;
  };

  const title = getText(product.name, product.nameEn, product.nameAr);
  const subtitle = getText(product.subtitle, product.subtitleEn, product.subtitleAr);
  const badgeText = getText(product.badge, product.badge, product.badgeAr);

  return (
    <article className={`group w-full max-w-[320px] mx-auto flex flex-col ${offsetClass}`}>
      {/* Refined Cocoon-Arched Image Frame */}
      <Link
        to={`/product/${product.id}`}
        className="relative block w-full aspect-[4/5] rounded-t-[10rem] rounded-b-[1.75rem] overflow-hidden bg-[#ECE6DC] dark:bg-[#191F12] border border-[#D0B98E]/35 dark:border-[#D3954E]/25 shadow-sm transition-transform duration-500 group-hover:-translate-y-1.5"
      >
        <img
          src={product.image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />

        {/* Frosted Top-Center Pill Badge */}
        {badgeText && (
          <span className="absolute top-4 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold whitespace-nowrap bg-[#F8F3E9]/90 dark:bg-[#191F12]/90 text-[#404B2C] dark:text-[#D0B98E] border border-[#404B2C]/15 dark:border-[#D3954E]/30 backdrop-blur-md shadow-sm">
            {badgeText}
          </span>
        )}
      </Link>

      {/* Info Row: Title, Subtitle & Price (Start) + Circular Arrow Button (End) */}
      <div className="mt-4 px-1 flex items-start justify-between gap-3 text-start">
        <div className="space-y-1">
          <Link to={`/product/${product.id}`}>
            <h3 className="text-xl sm:text-[1.35rem] font-editorial font-normal leading-snug text-[#2D351E] dark:text-[#F3EAD8] group-hover:text-[#C98E4B] transition-colors">
              {title}
            </h3>
          </Link>

          {subtitle && (
            <p className="text-xs text-[#7C8467] dark:text-[#9BA581] line-clamp-1">
              {subtitle}
            </p>
          )}

          <p className="pt-0.5 text-xs font-semibold tracking-wide text-[#C98E4B] dark:text-[#D3954E]">
            {formatPrice(product.price, isAr ? "ar" : "en")}
          </p>
        </div>

        {/* Circular Arrow Link to Product Details */}
        <Link
          to={`/product/${product.id}`}
          aria-label={title}
          className="shrink-0 mt-1 w-9 h-9 rounded-full border border-[#404B2C]/15 dark:border-[#EDDEC2]/20 flex items-center justify-center text-[#404B2C] dark:text-[#EDDEC2] hover:bg-[#404B2C] hover:text-[#F8F3E9] dark:hover:bg-[#D3954E] dark:hover:text-[#11150C] transition-all duration-300"
        >
          <ArrowUpRight className={`w-4 h-4 ${isAr ? "-rotate-90" : ""}`} />
        </Link>
      </div>

      {/* Full-Width Dark Olive Add to Cart Pill Button */}
      <button
        type="button"
        onClick={(e) => addToCart(product, e)}
        className="mt-4 w-full py-3 px-5 rounded-full inline-flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold bg-[#3A4426] hover:bg-[#2D351E] text-[#F8F3E9] dark:bg-[#D3954E] dark:text-[#11150C] dark:hover:bg-[#EDDEC2] transition-all duration-300 shadow-sm active:scale-[0.98]"
      >
        <ShoppingBag className="w-3.5 h-3.5" />
        <span>{isAr ? "أضف إلى السلة" : "ADD TO CART"}</span>
      </button>
    </article>
  );
}