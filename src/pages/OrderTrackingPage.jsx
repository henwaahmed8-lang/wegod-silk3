import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  PackageCheck,
  Clock,
  CheckCircle2,
  Sparkles,
  Truck,
  Home,
  Search,
  ArrowLeft,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { formatPrice } from "../utils/formatPrice";

const ORDER_STAGES = [
  {
    key: "Pending",
    labelAr: "قيد الانتظار",
    labelEn: "Pending",
    descAr: "تم استلام طلبك بنجاح وهو بانتظار المراجعة.",
    descEn: "Your order has been received and is awaiting review.",
    icon: Clock,
  },
  {
    key: "Confirmed",
    labelAr: "تم التأكيد",
    labelEn: "Confirmed",
    descAr: "تم تأكيد تفاصيل الطلب وجاري تحضيره.",
    descEn: "Order details confirmed and queued for preparation.",
    icon: CheckCircle2,
  },
  {
    key: "Preparing",
    labelAr: "تجهيز وتغليف الحرير",
    labelEn: "Silk Packaging",
    descAr: "نجهّز منتجات الحرير الطبيعية بعناية لضمان جودتها.",
    descEn: "Carefully preparing and packaging your natural silk items.",
    icon: Sparkles,
  },
  {
    key: "Out for Delivery",
    labelAr: "خرج للتوصيل",
    labelEn: "Out for Delivery",
    descAr: "الطلب في الطريق إليك مع مندوب الشحن.",
    descEn: "Your parcel is on the way with the courier.",
    icon: Truck,
  },
  {
    key: "Delivered",
    labelAr: "تم التوصيل",
    labelEn: "Delivered",
    descAr: "تم تسليم الطلب بنجاح. نتمنى لك تجربة حريرية مميزة!",
    descEn: "Delivered successfully. Enjoy your WEGOD silk ritual!",
    icon: Home,
  },
];

const DEMO_ORDERS = [
  {
    id: "WEG-2026-101",
    customerNameAr: "سلمى محمود",
    customerNameEn: "Salma Mahmoud",
    cityAr: "القاهرة",
    cityEn: "Cairo",
    status: "Preparing",
    updatedAtAr: "اليوم · 02:15 م",
    updatedAtEn: "Today · 02:15 PM",
    items: [
      { nameAr: "صابون الحرير الطبيعي", nameEn: "Natural Silk Soap", qty: 1, price: 200 },
      { nameAr: "سيروم الحرير الطبيعي للبشرة", nameEn: "Natural Silk Skin Serum", qty: 1, price: 250 },
    ],
  },
  {
    id: "WEG-2026-102",
    customerNameAr: "مريم حسن",
    customerNameEn: "Mariam Hassan",
    cityAr: "قنا",
    cityEn: "Qena",
    status: "Pending",
    updatedAtAr: "منذ 15 دقيقة",
    updatedAtEn: "15 mins ago",
    items: [
      { nameAr: "كريم وماسك الحرير للشعر", nameEn: "Silk Hair Cream & Mask", qty: 1, price: 280 },
      { nameAr: "مرطب الحرير للشفايف", nameEn: "Silk Lip Balm", qty: 1, price: 120 },
    ],
  },
];

function loadSavedOrders() {
  try {
    const raw = localStorage.getItem("wegod_orders");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function OrderTrackingPage() {
  const { isAr } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("order") || DEMO_ORDERS[0].id;

  const [orders, setOrders] = useState(() => {
    const saved = loadSavedOrders();
    const ids = new Set(saved.map((o) => o.id));
    return [...saved, ...DEMO_ORDERS.filter((d) => !ids.has(d.id))];
  });
  const [searchInput, setSearchInput] = useState(initialQuery);
  const [selectedOrderId, setSelectedOrderId] = useState(initialQuery);

  const activeOrder = useMemo(() => {
    const query = (selectedOrderId || "").trim().toUpperCase();
    return (
      orders.find((o) => o.id.toUpperCase() === query) ||
      orders.find((o) => o.id.toUpperCase().includes(query)) ||
      null
    );
  }, [orders, selectedOrderId]);

  const currentStageIndex = useMemo(() => {
    if (!activeOrder) return 0;
    const idx = ORDER_STAGES.findIndex((s) => s.key === activeOrder.status);
    return idx >= 0 ? idx : 0;
  }, [activeOrder]);

  const handleSearch = (e) => {
    e.preventDefault();
    const clean = searchInput.trim();
    setSelectedOrderId(clean);
    if (clean) {
      setSearchParams({ order: clean });
    } else {
      setSearchParams({});
    }
  };

  const handleSelectOrder = (id) => {
    setSearchInput(id);
    setSelectedOrderId(id);
    setSearchParams({ order: id });
  };

  const handleAdvanceStatus = () => {
    if (!activeOrder) return;
    const nextIdx = Math.min(currentStageIndex + 1, ORDER_STAGES.length - 1);
    const nextStatus = ORDER_STAGES[nextIdx].key;

    setOrders((prev) => {
      const updated = prev.map((o) =>
        o.id === activeOrder.id
          ? {
              ...o,
              status: nextStatus,
              updatedAtAr: "الآن",
              updatedAtEn: "Just now",
            }
          : o
      );
      try {
        const customOnly = updated.filter(
          (o) => !DEMO_ORDERS.some((d) => d.id === o.id)
        );
        localStorage.setItem("wegod_orders", JSON.stringify(customOnly));
      } catch {
        // ignore storage errors
      }
      return updated;
    });
  };

  const orderTotal = useMemo(() => {
    if (!activeOrder) return 0;
    return activeOrder.items.reduce(
      (sum, item) => sum + item.price * (item.qty || 1),
      0
    );
  }, [activeOrder]);

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#737F51] dark:text-[#D3954E] hover:opacity-80 mb-6"
        >
          <ArrowLeft className={`w-4 h-4 ${isAr ? "rotate-180" : ""}`} />
          <span>{isAr ? "العودة للرئيسية" : "Back to Home"}</span>
        </Link>

        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.25em] font-bold text-[#D3954E]">
            {isAr ? "تتبع الشحنات · وجود" : "ORDER TRACKING · WEGOD"}
          </p>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-editorial font-light leading-[1.3] text-[#2D351E] dark:text-[#F3EAD8]">
            {isAr ? "تابع حالة طلبك خطوة بخطوة" : "Track Your Order Step by Step"}
          </h1>
          <p className="text-sm text-[#586342] dark:text-[#D0B98E]/85 max-w-2xl">
            {isAr
              ? "أدخل رقم الطلب لمتابعة حالته من لحظة الاستلام (Pending) وحتى وصوله إليك (Delivered)."
              : "Enter your order ID to follow its journey from Pending all the way to Delivered."}
          </p>
        </div>
      </div>

      {/* Search Form & Quick Order Chips */}
      <div className="rounded-3xl p-5 sm:p-6 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/45 dark:border-[#D3954E]/25 space-y-4">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#7C8467] absolute top-1/2 -translate-y-1/2 start-4" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={
                isAr ? "مثال: WEG-2026-101" : "e.g. WEG-2026-101"
              }
              className="w-full ps-11 pe-4 py-3 rounded-full bg-white/80 dark:bg-[#191F12] border border-[#D0B98E]/60 text-sm text-[#2D351E] dark:text-[#F3EAD8] focus:outline-none focus:border-[#D3954E]"
            />
          </div>
          <button
            type="submit"
            className="px-7 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-bold bg-[#404B2C] hover:bg-[#2D351E] text-[#F8F3E9] dark:bg-[#D3954E] dark:text-[#11150C] transition-colors"
          >
            {isAr ? "تتبع الطلب" : "Track Order"}
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#7C8467] dark:text-[#9BA581]">
            {isAr ? "طلبات متاحة للتجربة:" : "Sample orders:"}
          </span>
          {orders.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => handleSelectOrder(o.id)}
              className={`px-3 py-1 rounded-full font-semibold border transition-colors ${
                activeOrder?.id === o.id
                  ? "bg-[#404B2C] text-[#F8F3E9] border-[#404B2C] dark:bg-[#D3954E] dark:text-[#11150C]"
                  : "border-[#D0B98E]/50 text-[#2D351E] dark:text-[#F3EAD8] hover:border-[#D3954E]"
              }`}
            >
              {o.id}
            </button>
          ))}
        </div>
      </div>

      {/* Order Status Timeline & Details */}
      {activeOrder ? (
        <div className="space-y-8">
          <div className="rounded-3xl p-6 sm:p-8 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/45 dark:border-[#D3954E]/25 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#404B2C]/12 dark:border-[#EDDEC2]/15 pb-5">
              <div>
                <div className="flex items-center gap-2.5">
                  <PackageCheck className="w-5 h-5 text-[#D3954E]" />
                  <h2 className="text-xl font-editorial font-medium text-[#2D351E] dark:text-[#F3EAD8]">
                    {activeOrder.id}
                  </h2>
                  <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-[#D3954E]/20 text-[#C98E4B] dark:text-[#D3954E]">
                    {ORDER_STAGES[currentStageIndex]?.[isAr ? "labelAr" : "labelEn"]}
                  </span>
                </div>
                <p className="text-xs text-[#7C8467] dark:text-[#9BA581] mt-1">
                  {(isAr ? activeOrder.customerNameAr : activeOrder.customerNameEn) +
                    " · " +
                    (isAr ? activeOrder.cityAr : activeOrder.cityEn) +
                    " · " +
                    (isAr ? activeOrder.updatedAtAr : activeOrder.updatedAtEn)}
                </p>
              </div>

              {currentStageIndex < ORDER_STAGES.length - 1 && (
                <button
                  type="button"
                  onClick={handleAdvanceStatus}
                  className="self-start sm:self-auto px-4 py-2 rounded-full text-xs font-bold border border-[#404B2C]/25 dark:border-[#D3954E]/40 text-[#404B2C] dark:text-[#D3954E] hover:bg-[#404B2C] hover:text-[#F8F3E9] dark:hover:bg-[#D3954E] dark:hover:text-[#11150C] transition-colors"
                >
                  {isAr
                    ? `تحديث للحالة التالية (${ORDER_STAGES[currentStageIndex + 1].labelAr})`
                    : `Advance to ${ORDER_STAGES[currentStageIndex + 1].labelEn}`}
                </button>
              )}
            </div>

            {/* Steps */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {ORDER_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const isCompleted = idx <= currentStageIndex;
                const isCurrent = idx === currentStageIndex;

                return (
                  <div
                    key={stage.key}
                    className={`rounded-2xl p-4 border transition-all ${
                      isCurrent
                        ? "bg-[#404B2C] text-[#F8F3E9] border-[#404B2C] dark:bg-[#D3954E] dark:text-[#11150C] shadow-md"
                        : isCompleted
                        ? "bg-[#EFE6D5]/80 dark:bg-[#191F12] border-[#D3954E]/50 text-[#2D351E] dark:text-[#F3EAD8]"
                        : "bg-transparent border-[#D0B98E]/25 text-[#7C8467] dark:text-[#9BA581] opacity-65"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <Icon className="w-4 h-4" />
                      <span className="text-[11px] font-bold">0{idx + 1}</span>
                    </div>
                    <p className="text-sm font-bold">
                      {isAr ? stage.labelAr : stage.labelEn}
                    </p>
                    <p
                      className={`text-xs mt-1 leading-relaxed ${
                        isCurrent
                          ? "opacity-90"
                          : "text-[#586342] dark:text-[#D0B98E]/80"
                      }`}
                    >
                      {isAr ? stage.descAr : stage.descEn}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Items Summary */}
          <div className="rounded-3xl p-6 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/45 dark:border-[#D3954E]/25 space-y-4">
            <h3 className="text-lg font-editorial font-medium text-[#2D351E] dark:text-[#F3EAD8]">
              {isAr ? "منتجات الطلب" : "Order Items"}
            </h3>
            <div className="divide-y divide-[#404B2C]/10 dark:divide-[#EDDEC2]/15">
              {activeOrder.items.map((item, i) => (
                <div
                  key={i}
                  className="py-3 flex items-center justify-between text-sm"
                >
                  <span className="font-medium text-[#2D351E] dark:text-[#F3EAD8]">
                    {isAr ? item.nameAr : item.nameEn}{" "}
                    <span className="text-xs text-[#7C8467]">×{item.qty || 1}</span>
                  </span>
                  <span className="font-bold text-[#C98E4B] dark:text-[#D3954E]">
                    {formatPrice(item.price * (item.qty || 1), isAr ? "ar" : "en")}
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-3 border-t border-[#404B2C]/15 dark:border-[#EDDEC2]/15 flex items-center justify-between font-bold text-base">
              <span>{isAr ? "الإجمالي" : "Total"}</span>
              <span className="text-[#C98E4B] dark:text-[#D3954E]">
                {formatPrice(orderTotal, isAr ? "ar" : "en")}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl p-8 text-center bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/40 space-y-2">
          <p className="text-base font-semibold text-[#2D351E] dark:text-[#F3EAD8]">
            {isAr ? "لم يتم العثور على طلب بهذا الرقم" : "No order found with that ID"}
          </p>
          <p className="text-xs text-[#7C8467] dark:text-[#9BA581]">
            {isAr
              ? "جرّب رقم الطلب التجريبي WEG-2026-101 أو WEG-2026-102."
              : "Try sample order WEG-2026-101 or WEG-2026-102."}
          </p>
        </div>
      )}
    </section>
  );
}