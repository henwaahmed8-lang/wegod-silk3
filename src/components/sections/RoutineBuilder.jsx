import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Sun, Moon, Sparkles, ShoppingBag, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useCart } from "../../context/CartContext";
import { PRODUCTS } from "../../data/products";
import { formatPrice } from "../../utils/formatPrice";

const ROUTINE_GOALS = [
  {
    id: "glow-brightening",
    labelAr: "نضارة وتوحيد اللون",
    labelEn: "Glow & Even Tone",
    descAr: "تنقية البشرة، تقليل التصبغات، ومنحها إشراقة حريرية يومية.",
    descEn: "Gentle cleansing, dark-spot support, and daily silk radiance.",
    amIds: ["silk-soap-brightening", "silk-skin-serum", "silk-lip-balm"],
    pmIds: ["natural-silk-cocoons", "silk-soap-brightening", "silk-skin-serum"],
  },
  {
    id: "hydration-smoothness",
    labelAr: "ترطيب وتنعيم البشرة",
    labelEn: "Hydration & Smoothness",
    descAr: "ترطيب عميق وتقشير لطيف بدون جفاف للحفاظ على نعومة البشرة.",
    descEn: "Deep moisture and gentle polishing to keep skin soft and supple.",
    amIds: ["silk-soap", "silk-skin-serum", "silk-lip-balm"],
    pmIds: ["silk-soap", "silk-loofah", "silk-skin-serum"],
  },
  {
    id: "hair-care",
    labelAr: "عناية وترميم الشعر",
    labelEn: "Silk Hair Repair",
    descAr: "تغذية عميقة وإعادة بناء ألياف الشعر وتقليل الهيشان والتقصف.",
    descEn: "Deep fiber nourishment to restore bounce, softness, and shine.",
    amIds: ["silk-skin-serum", "silk-lip-balm"],
    pmIds: ["silk-hair-mask"],
  },
];

export default function RoutineBuilder() {
  const { isAr } = useLanguage();
  const { addToCart } = useCart();
  const [selectedGoalId, setSelectedGoalId] = useState(ROUTINE_GOALS[0].id);
  const [activePeriod, setActivePeriod] = useState("all"); // "all" | "am" | "pm"

  const productsById = useMemo(() => {
    return PRODUCTS.reduce((acc, item) => {
      acc[item.id] = item;
      return acc;
    }, {});
  }, []);

  const currentGoal =
    ROUTINE_GOALS.find((g) => g.id === selectedGoalId) || ROUTINE_GOALS[0];

  const amProducts = useMemo(
    () => currentGoal.amIds.map((id) => productsById[id]).filter(Boolean),
    [currentGoal, productsById]
  );

  const pmProducts = useMemo(
    () => currentGoal.pmIds.map((id) => productsById[id]).filter(Boolean),
    [currentGoal, productsById]
  );

  const uniqueBundleProducts = useMemo(() => {
    const combined =
      activePeriod === "am"
        ? amProducts
        : activePeriod === "pm"
        ? pmProducts
        : [...amProducts, ...pmProducts];

    const seen = new Set();
    return combined.filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  }, [activePeriod, amProducts, pmProducts]);

  const totalPrice = useMemo(
    () => uniqueBundleProducts.reduce((sum, item) => sum + (item.price || 0), 0),
    [uniqueBundleProducts]
  );

  const handleAddRoutineToCart = (e) => {
    uniqueBundleProducts.forEach((product) => {
      addToCart(product, e, 1);
    });
  };

  const renderStepList = (items, periodType) => {
    const isAm = periodType === "am";
    return (
      <div className="rounded-3xl p-5 sm:p-6 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/45 dark:border-[#D3954E]/25 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-[#404B2C]/12 dark:border-[#EDDEC2]/15 pb-3.5">
          <div className="flex items-center gap-2.5">
            {isAm ? (
              <span className="w-9 h-9 rounded-full bg-[#D3954E]/20 text-[#C98E4B] dark:text-[#D3954E] flex items-center justify-center">
                <Sun className="w-4 h-4" />
              </span>
            ) : (
              <span className="w-9 h-9 rounded-full bg-[#404B2C]/15 dark:bg-[#D3954E]/15 text-[#404B2C] dark:text-[#EDDEC2] flex items-center justify-center">
                <Moon className="w-4 h-4" />
              </span>
            )}
            <div>
              <h3 className="text-lg font-editorial font-medium text-[#2D351E] dark:text-[#F3EAD8]">
                {isAm
                  ? isAr
                    ? "الروتين الصباحي (AM)"
                    : "Morning Routine (AM)"
                  : isAr
                  ? "الروتين المسائي (PM)"
                  : "Evening Routine (PM)"}
              </h3>
              <p className="text-xs text-[#7C8467] dark:text-[#9BA581]">
                {isAm
                  ? isAr
                    ? "حماية، ترطيب خفيف، وإشراقة بداية اليوم"
                    : "Light hydration, freshness, and daytime radiance"
                  : isAr
                  ? "تنظيف عميق، تجديد، وتغذية أثناء الراحة"
                  : "Gentle renewal, repair, and overnight nourishment"}
              </p>
            </div>
          </div>

          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#EFE6D5] dark:bg-[#191F12] text-[#404B2C] dark:text-[#D0B98E]">
            {items.length} {isAr ? "خطوات" : "steps"}
          </span>
        </div>

        <ol className="space-y-3">
          {items.map((item, idx) => (
            <li
              key={`${periodType}-${item.id}`}
              className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#FFFDF9]/80 dark:bg-[#191F12]/80 border border-[#D0B98E]/25"
            >
              <span className="w-6 h-6 rounded-full bg-[#404B2C] text-[#F8F3E9] dark:bg-[#D3954E] dark:text-[#11150C] text-xs font-bold flex items-center justify-center shrink-0">
                {idx + 1}
              </span>

              <img
                src={item.image}
                alt={isAr ? item.nameAr : item.nameEn}
                loading="lazy"
                className="w-12 h-14 rounded-xl object-cover shrink-0 border border-[#D0B98E]/30"
              />

              <div className="flex-1 min-w-0">
                <Link
                  to={`/product/${item.id}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#2D351E] dark:text-[#F3EAD8] hover:text-[#C98E4B] transition-colors truncate"
                >
                  <span className="truncate">
                    {isAr ? item.nameAr : item.nameEn}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-70" />
                </Link>
                <p className="text-xs text-[#7C8467] dark:text-[#9BA581] truncate">
                  {isAr ? item.subtitleAr : item.subtitleEn}
                </p>
              </div>

              <span className="text-xs sm:text-sm font-bold text-[#C98E4B] dark:text-[#D3954E] shrink-0">
                {formatPrice(item.price, isAr ? "ar" : "en")}
              </span>
            </li>
          ))}
        </ol>
      </div>
    );
  };

  return (
    <section
      id="routine-builder"
      className="max-w-6xl mx-auto px-4 sm:px-8 py-20 sm:py-28"
    >
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#404B2C]/10 dark:bg-[#D3954E]/15 text-[#404B2C] dark:text-[#D3954E] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>
            {isAr ? "منشئ الروتين الحريري" : "SKINCARE & HAIR ROUTINE BUILDER"}
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-editorial font-light text-[#2D351E] dark:text-[#F3EAD8] leading-[1.3]">
          {isAr
            ? "صمّم روتينك الصباحي والمسائي من منتجات وجود"
            : "Build Your AM & PM Silk Routine"}
        </h2>

        <p className="text-sm text-[#586342] dark:text-[#D0B98E] leading-relaxed">
          {isAr
            ? "اختَر هدفك الأساسي ليقترح عليك النظام الأنسب صباحًا ومساءً من منتجاتنا الطبيعية."
            : "Choose your primary care goal to get a tailored morning and evening routine using WEGOD products."}
        </p>
      </div>

      {/* Goal Selector */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-6">
        {ROUTINE_GOALS.map((goal) => {
          const active = goal.id === selectedGoalId;
          return (
            <button
              key={goal.id}
              type="button"
              onClick={() => setSelectedGoalId(goal.id)}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 border ${
                active
                  ? "bg-[#404B2C] text-[#F8F3E9] border-[#404B2C] dark:bg-[#D3954E] dark:text-[#11150C] dark:border-[#D3954E] shadow-sm"
                  : "bg-transparent text-[#2D351E] dark:text-[#F3EAD8] border-[#D0B98E]/60 hover:border-[#404B2C] dark:hover:border-[#D3954E]"
              }`}
            >
              {isAr ? goal.labelAr : goal.labelEn}
            </button>
          );
        })}
      </div>

      {/* Goal Description + Period Filter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 px-2">
        <p className="text-xs sm:text-sm text-[#586342] dark:text-[#D0B98E] text-center sm:text-start">
          {isAr ? currentGoal.descAr : currentGoal.descEn}
        </p>

        <div className="inline-flex rounded-full p-1 bg-[#EFE6D5] dark:bg-[#191F12] border border-[#D0B98E]/40 shrink-0">
          {[
            { id: "all", ar: "الكل", en: "All" },
            { id: "am", ar: "صباحي", en: "AM" },
            { id: "pm", ar: "مسائي", en: "PM" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActivePeriod(tab.id)}
              className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-colors ${
                activePeriod === tab.id
                  ? "bg-[#404B2C] text-[#F8F3E9] dark:bg-[#D3954E] dark:text-[#11150C]"
                  : "text-[#586342] dark:text-[#D0B98E]"
              }`}
            >
              {isAr ? tab.ar : tab.en}
            </button>
          ))}
        </div>
      </div>

      {/* AM / PM Columns */}
      <div
        className={`grid grid-cols-1 ${
          activePeriod === "all" ? "lg:grid-cols-2" : "max-w-3xl mx-auto"
        } gap-6 lg:gap-8`}
      >
        {(activePeriod === "all" || activePeriod === "am") &&
          renderStepList(amProducts, "am")}
        {(activePeriod === "all" || activePeriod === "pm") &&
          renderStepList(pmProducts, "pm")}
      </div>

      {/* Routine Summary & Add All CTA */}
      <div className="mt-8 rounded-3xl p-5 sm:p-6 bg-[#EFE6D5]/80 dark:bg-[#191F12]/90 border border-[#D0B98E]/50 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-start space-y-1">
          <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#7C8467] dark:text-[#9BA581]">
            {isAr
              ? `إجمالي المنتجات المختارة (${uniqueBundleProducts.length} منتجات)`
              : `Selected Routine Items (${uniqueBundleProducts.length} items)`}
          </p>
          <p className="text-xl sm:text-2xl font-bold text-[#2D351E] dark:text-[#F3EAD8]">
            {formatPrice(totalPrice, isAr ? "ar" : "en")}
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddRoutineToCart}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-bold bg-[#404B2C] hover:bg-[#2D351E] text-[#F8F3E9] dark:bg-[#D3954E] dark:text-[#11150C] dark:hover:bg-[#EDDEC2] transition-colors shadow-sm"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>
            {isAr ? "أضف الروتين إلى السلة" : "Add Routine to Cart"}
          </span>
        </button>
      </div>
    </section>
  );
}