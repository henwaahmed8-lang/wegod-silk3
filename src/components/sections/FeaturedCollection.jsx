import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { PRODUCTS } from "../../data/products";
import ProductCard from "../common/ProductCard";

export default function FeaturedCollection() {
  const { isAr } = useLanguage();
  const featured = PRODUCTS.slice(0, 4);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-8 py-20 sm:py-28">
      {/* Editorial Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16 sm:mb-20">
        <div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-editorial font-light mt-2 text-[#2D351E] dark:text-[#F3EAD8] leading-[1.3]">
            {isAr ? "صُنع من الحرير الحي" : "Crafted From Living Silk"}
          </h2>
        </div>

        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-semibold text-[#404B2C] dark:text-[#D3954E] hover:text-[#D3954E] transition-colors pb-1"
        >
          <span>
            {isAr
              ? `عرض كل المنتجات (${PRODUCTS.length})`
              : `VIEW ALL ${PRODUCTS.length} PRODUCTS`}
          </span>
          <ArrowRight className={`w-3.5 h-3.5 ${isAr ? "rotate-180" : ""}`} />
        </Link>
      </div>

      {/* Staggered 2-Column Editorial Grid matching Video */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 lg:gap-x-24 gap-y-16 items-start">
        {featured.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            offsetClass={index % 2 === 1 ? "md:mt-20" : ""}
          />
        ))}
      </div>
    </section>
  );
}