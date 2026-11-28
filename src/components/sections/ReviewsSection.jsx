import React from "react";
import { useLanguage } from "../../context/LanguageContext";

const REVIEWS = [
  {
    id: 1,
    image: "/review-1.jpg.jpeg",
    altAr: "رأي عميلة حول منتجات وجود للحرير الطبيعي",
    altEn: "Customer review for WEGOD natural silk care",
  },
  {
    id: 2,
    image: "/review-2.jpg.jpeg",
    altAr: "تجربة عميلة مع روتين الحرير من وجود",
    altEn: "Customer experience with WEGOD silk ritual",
  },
  {
    id: 3,
    image: "/review-3.jpg.jpeg",
    altAr: "تقييم عميلة لمنتجات العناية بالحرير من وجود",
    altEn: "Customer feedback on WEGOD silk products",
  },
];

export default function ReviewsSection() {
  const { isAr } = useLanguage();

  return (
    <section
      id="reviews"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#EFE6D5]/65 dark:bg-[#191F12]/75 border-t border-[#404B2C]/12 dark:border-[#EDDEC2]/15 transition-colors duration-500"
    >
      <div className="max-w-6xl mx-auto">
        {/* عنوان السكشن */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C98E4B] dark:text-[#D3954E] font-semibold">
            {isAr ? "تجارب حقيقية" : "REAL EXPERIENCES"}
          </p>

          <h2 className="text-3xl sm:text-4xl font-editorial font-light text-[#2D351E] dark:text-[#F3EAD8] leading-tight">
            {isAr ? (
              <>
                آراء عملائنا بعد{" "}
                <span className="text-[#D3954E]">تجربة وجود</span>
              </>
            ) : (
              <>
                Words From Our{" "}
                <span className="italic text-[#D3954E]">WEGOD</span> Community
              </>
            )}
          </h2>

          <p className="text-sm text-[#586342] dark:text-[#D0B98E]/85 leading-relaxed">
            {isAr
              ? "مقتطفات من تجارب حقيقية مع منتجات العناية بالبشرة والشعر المصنوعة من الحرير الطبيعي."
              : "Authentic impressions from customers incorporating natural silk care into their daily routines."}
          </p>
        </div>

        {/* شبكة الـ 3 صور بمقاس 1080x1350 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {REVIEWS.map((item) => (
            <article
              key={item.id}
              className="group w-full max-w-[360px] mx-auto rounded-3xl overflow-hidden bg-[#F8F3E9] dark:bg-[#11150C] border border-[#D0B98E]/50 dark:border-[#D3954E]/25 shadow-lg shadow-[#404B2C]/5 dark:shadow-black/35 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[1080/1350] w-full overflow-hidden bg-[#ECE6DC] dark:bg-[#191F12]">
                <img
                  src={item.image}
                  alt={isAr ? item.altAr : item.altEn}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}