import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal, ArrowUpDown, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { PRODUCTS } from "../data/products";
import ProductCard from "../components/common/ProductCard";

const PRODUCTS_STORAGE_KEY = "wegod_admin_products";

const CATEGORIES = [
  { id: "all", en: "All", ar: "الكل" },
  { id: "skincare", en: "Skin Care", ar: "العناية بالبشرة" },
  { id: "haircare", en: "Hair Care", ar: "العناية بالشعر" },
  { id: "raw", en: "Raw Silk", ar: "الحرير الخام" },
];

const PRICE_FILTERS = [
  { id: "all", en: "All Prices", ar: "كل الأسعار" },
  { id: "under-200", en: "Under 200 EGP", ar: "أقل من 200 ج.م" },
  { id: "200-300", en: "200 – 300 EGP", ar: "200 – 300 ج.م" },
  { id: "above-300", en: "Above 300 EGP", ar: "أكثر من 300 ج.م" },
];

const SORT_OPTIONS = [
  { id: "featured", en: "Featured", ar: "المميز" },
  { id: "price-asc", en: "Price: Low to High", ar: "السعر: من الأقل للأعلى" },
  { id: "price-desc", en: "Price: High to Low", ar: "السعر: من الأعلى للأقل" },
  { id: "name", en: "Name (A–Z / أ–ي)", ar: "الاسم (أ–ي)" },
];

function getCatalogProducts() {
  try {
    const raw = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : PRODUCTS;
  } catch {
    return PRODUCTS;
  }
}

export default function ShopPage() {
  const { isAr } = useLanguage();
  const [activeCat, setActiveCat] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [searchQuery, setSearchQuery] = useState("");

  const catalog = useMemo(() => getCatalogProducts(), []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = catalog.filter((p) => {
      const matchesCat = activeCat === "all" || p.category === activeCat;

      const priceNum = Number(p.price) || 0;
      let matchesPrice = true;
      if (priceRange === "under-200") matchesPrice = priceNum < 200;
      else if (priceRange === "200-300") matchesPrice = priceNum >= 200 && priceNum <= 300;
      else if (priceRange === "above-300") matchesPrice = priceNum > 300;

      const matchesSearch =
        !q ||
        (p.nameAr || "").toLowerCase().includes(q) ||
        (p.nameEn || "").toLowerCase().includes(q) ||
        (p.subtitleAr || "").toLowerCase().includes(q) ||
        (p.subtitleEn || "").toLowerCase().includes(q) ||
        (p.descriptionAr || "").toLowerCase().includes(q) ||
        (p.descriptionEn || "").toLowerCase().includes(q);

      return matchesCat && matchesPrice && matchesSearch;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
    } else if (sortBy === "name") {
      sorted.sort((a, b) => {
        const nameA = isAr ? a.nameAr || a.nameEn : a.nameEn || a.nameAr;
        const nameB = isAr ? b.nameAr || b.nameEn : b.nameEn || b.nameAr;
        return nameA.localeCompare(nameB, isAr ? "ar" : "en");
      });
    }

    return sorted;
  }, [catalog, activeCat, priceRange, searchQuery, sortBy, isAr]);

  const hasActiveFilters =
    activeCat !== "all" || priceRange !== "all" || searchQuery.trim() !== "" || sortBy !== "featured";

  const handleResetFilters = () => {
    setActiveCat("all");
    setPriceRange("all");
    setSearchQuery("");
    setSortBy("featured");
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2">
        <p className="text-[11px] uppercase tracking-[0.28em] font-medium text-[#D3954E]">
          WEGOD
        </p>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-editorial font-light leading-[1.3] text-[#2D351E] dark:text-[#F3EAD8]">
          {isAr ? "مجموعة الحرير الطبيعي" : "Natural Silk Collection"}
        </h1>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6">
        {CATEGORIES.map((cat) => {
          const active = activeCat === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCat(cat.id)}
              className={`px-4 sm:px-6 py-2 rounded-full text-[11px] uppercase tracking-[0.18em] font-semibold transition-all ${
                active
                  ? "bg-[#3A4426] text-[#F8F3E9] dark:bg-[#D3954E] dark:text-[#11150C]"
                  : "border border-[#D0B98E]/60 dark:border-[#D3954E]/35 text-[#404B2C] dark:text-[#EDDEC2] hover:border-[#D3954E]"
              }`}
            >
              {isAr ? cat.ar : cat.en}
            </button>
          );
        })}
      </div>

      {/* Search Bar + Price Filter + Sort Controls */}
      <div className="rounded-3xl p-4 sm:p-5 mb-12 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/50 dark:border-[#D3954E]/25 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        {/* Search Bar */}
        <div className="relative md:col-span-6">
          <Search className="w-4 h-4 text-[#7C8467] dark:text-[#9BA581] absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isAr
                ? "ابحث عن صابون، سيروم، ماسك شعر، شرنقة..."
                : "Search soap, serum, hair mask, cocoon..."
            }
            className="w-full ps-10 pe-9 py-2.5 rounded-full text-sm bg-white/85 dark:bg-[#191F12] text-[#2D351E] dark:text-[#F3EAD8] border border-[#D0B98E]/60 dark:border-[#D3954E]/30 focus:outline-none focus:border-[#D3954E]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 -translate-y-1/2 end-3 p-1 text-[#7C8467] hover:text-[#2D351E] dark:hover:text-[#F3EAD8]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Price Filter */}
        <div className="relative md:col-span-3">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#C98E4B] dark:text-[#D3954E] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="w-full ps-9 pe-4 py-2.5 rounded-full text-xs font-semibold bg-white/85 dark:bg-[#191F12] text-[#2D351E] dark:text-[#F3EAD8] border border-[#D0B98E]/60 dark:border-[#D3954E]/30 focus:outline-none focus:border-[#D3954E]"
          >
            {PRICE_FILTERS.map((pf) => (
              <option key={pf.id} value={pf.id}>
                {isAr ? pf.ar : pf.en}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div className="relative md:col-span-3">
          <ArrowUpDown className="w-3.5 h-3.5 text-[#C98E4B] dark:text-[#D3954E] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full ps-9 pe-4 py-2.5 rounded-full text-xs font-semibold bg-white/85 dark:bg-[#191F12] text-[#2D351E] dark:text-[#F3EAD8] border border-[#D0B98E]/60 dark:border-[#D3954E]/30 focus:outline-none focus:border-[#D3954E]"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {isAr ? opt.ar : opt.en}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Count + Reset */}
      <div className="flex items-center justify-between gap-3 mb-8 text-xs text-[#586342] dark:text-[#D0B98E]/85">
        <span>
          {isAr
            ? `عدد المنتجات المعروضة: ${filtered.length}`
            : `Showing ${filtered.length} product(s)`}
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="font-bold text-[#C98E4B] dark:text-[#D3954E] hover:underline"
          >
            {isAr ? "إعادة ضبط الفلاتر" : "Reset Filters"}
          </button>
        )}
      </div>

      {/* Products Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl p-10 text-center bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/45 space-y-3">
          <p className="text-base font-semibold text-[#2D351E] dark:text-[#F3EAD8]">
            {isAr ? "لا توجد منتجات مطابقة لبحثك" : "No products match your search"}
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-6 py-2.5 rounded-full text-xs font-bold bg-[#404B2C] text-[#F8F3E9] dark:bg-[#D3954E] dark:text-[#11150C]"
          >
            {isAr ? "عرض كل المنتجات" : "Show All Products"}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 lg:gap-x-24 gap-y-14 sm:gap-y-16 items-start">
          {filtered.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              offsetClass={index % 2 === 1 ? "md:mt-16" : ""}
            />
          ))}
        </div>
      )}
    </section>
  );
}