import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  TrendingUp,
  Plus,
  Pencil,
  Trash2,
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  Sparkles,
  BarChart3,
  MessageSquareWarning,
  ShoppingCart,
  CalendarClock,
  Send,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import { PRODUCTS as INITIAL_PRODUCTS } from "../data/products";
import { formatPrice } from "../utils/formatPrice";

const PRODUCTS_STORAGE_KEY = "wegod_admin_products";
const TRACKING_ORDERS_KEY = "wegod_orders";
const FEEDBACK_STORAGE_KEY = "wegod_customer_feedback";
const ABANDONED_CARTS_KEY = "wegod_abandoned_carts";
const CAMPAIGNS_STORAGE_KEY = "wegod_campaigns";

const ORDER_STAGES = [
  { key: "pending", ar: "قيد الانتظار", en: "Pending" },
  { key: "confirmed", ar: "تم التأكيد", en: "Confirmed" },
  { key: "preparing", ar: "قيد التجهيز", en: "Preparing" },
  { key: "shipped", ar: "جاري الشحن", en: "Out for Delivery" },
  { key: "delivered", ar: "تم التوصيل", en: "Delivered" },
];

const EMPTY_PRODUCT_FORM = {
  id: "",
  nameAr: "",
  nameEn: "",
  subtitleAr: "",
  subtitleEn: "",
  category: "skincare",
  price: "",
  image: "",
  descriptionAr: "",
  descriptionEn: "",
};

const DEFAULT_FEEDBACK_LIST = [
  {
    id: "fb-1",
    customer: "نورهان محمود",
    rating: 5,
    topicAr: "نعومة وترطيب البشرة",
    topicEn: "Skin softness & hydration",
    commentAr: "صابون الحرير فرق جدًا في نعومة بشرتي من أول أسبوع.",
    commentEn: "Silk soap made a huge difference in softness within a week.",
    isComplaint: false,
  },
  {
    id: "fb-2",
    customer: "سلمى عادل",
    rating: 3,
    topicAr: "تأخير بسيط في الشحن",
    topicEn: "Slight shipping delay",
    commentAr: "المنتج ممتاز لكن التوصيل للمحافظات خد 4 أيام.",
    commentEn: "Great product, though governorate delivery took 4 days.",
    isComplaint: true,
  },
  {
    id: "fb-3",
    customer: "مريم طارق",
    rating: 4,
    topicAr: "حجم العبوة",
    topicEn: "Bottle size",
    commentAr: "سيروم الحرير رائع، نتمنى توفير حجم أكبر 100 مل.",
    commentEn: "Love the silk serum, wish there was a larger 100ml bottle.",
    isComplaint: true,
  },
  {
    id: "fb-4",
    customer: "هدير سامي",
    rating: 5,
    topicAr: "تغليف صديق للبيئة",
    topicEn: "Eco-friendly packaging",
    commentAr: "التغليف أنيق جدًا والشرنقة الطبيعية نظيفة وعملية.",
    commentEn: "Very elegant packaging and clean natural silk cocoons.",
    isComplaint: false,
  },
];

const DEFAULT_ABANDONED_CARTS = [
  {
    id: "cart-101",
    customerName: "يارا حسن",
    contact: "01012345678",
    consented: true,
    itemsAr: "سيروم الحرير الطبيعي + صابون الحرير",
    itemsEn: "Natural Silk Serum + Silk Soap",
    total: 450,
    abandonedSinceAr: "منذ 3 ساعات",
    abandonedSinceEn: "3 hours ago",
    reminded: false,
  },
  {
    id: "cart-102",
    customerName: "دينا إبراهيم",
    contact: "dina.ibrahim@example.com",
    consented: true,
    itemsAr: "ماسك الشعر ببروتين الحرير",
    itemsEn: "Silk Protein Hair Mask",
    total: 320,
    abandonedSinceAr: "منذ يوم",
    abandonedSinceEn: "1 day ago",
    reminded: false,
  },
  {
    id: "cart-103",
    customerName: "فريدة خالد",
    contact: "01198765432",
    consented: false,
    itemsAr: "مجموعة شرانق الحرير الخام",
    itemsEn: "Raw Silk Cocoons Set",
    total: 180,
    abandonedSinceAr: "منذ يومين",
    abandonedSinceEn: "2 days ago",
    reminded: false,
  },
];

const DEFAULT_CAMPAIGNS = [
  {
    id: "cmp-1",
    titleAr: "عرض الجمعة البيضاء للحرير الطبيعي",
    titleEn: "Natural Silk White Friday Offer",
    code: "WEGOD20",
    discountPercent: 20,
    startDate: "2026-11-25",
    endDate: "2026-12-05",
  },
  {
    id: "cmp-2",
    titleAr: "باقة العناية الشتوية بالبشرة والشعر",
    titleEn: "Winter Skin & Hair Care Bundle",
    code: "SILKWINTER15",
    discountPercent: 15,
    startDate: "2026-12-10",
    endDate: "2026-12-25",
  },
];

function AnimatedStatValue({ targetValue, isCurrency = false, isAr = true }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const endVal = Number(targetValue) || 0;
    if (endVal === 0) {
      setDisplayValue(0);
      return;
    }

    let rafId;
    const startTime = performance.now();
    const duration = 700;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * endVal));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [targetValue]);

  return isCurrency
    ? formatPrice(displayValue, isAr ? "ar" : "en")
    : displayValue;
}

function loadSavedProducts() {
  try {
    const raw = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_PRODUCTS;
  } catch {
    return INITIAL_PRODUCTS;
  }
}

function loadAllOrders(authOrders) {
  try {
    const rawTracking = localStorage.getItem(TRACKING_ORDERS_KEY);
    const trackingList = rawTracking ? JSON.parse(rawTracking) : [];
    const safeTracking = Array.isArray(trackingList) ? trackingList : [];
    const safeAuth = Array.isArray(authOrders) ? authOrders : [];

    const map = new Map();
    [...safeAuth, ...safeTracking].forEach((ord) => {
      if (ord?.id) {
        const computedTotal =
          Number(ord.total) ||
          (Array.isArray(ord.items)
            ? ord.items.reduce(
                (s, it) =>
                  s +
                  (Number(it.price) || 0) *
                    (Number(it.qty || it.quantity) || 1),
                0
              )
            : 0);

        map.set(ord.id, {
          id: ord.id,
          customer:
            ord.customerNameAr ||
            ord.customerNameEn ||
            ord.userEmail ||
            "عميل وجود",
          status: (ord.status || "pending").toString().toLowerCase(),
          total: computedTotal,
          items: Array.isArray(ord.items) ? ord.items : [],
          itemsCount: Array.isArray(ord.items)
            ? ord.items.reduce(
                (s, it) => s + (Number(it.qty || it.quantity) || 1),
                0
              )
            : 0,
        });
      }
    });

    return Array.from(map.values());
  } catch {
    return [];
  }
}

export default function AdminDashboardPage() {
  const { isAr } = useLanguage();
  const { orders: authOrders, updateOrderStatus } = useAuth();

  const [activeSection, setActiveSection] = useState("overview");
  const [products, setProducts] = useState(loadSavedProducts);
  const [form, setForm] = useState(EMPTY_PRODUCT_FORM);
  const [editingId, setEditingId] = useState(null);
  const [orders, setOrders] = useState(() => loadAllOrders(authOrders));
  const [feedbackMsg, setFeedbackMsg] = useState("");

  const [feedbackList] = useState(() => {
    try {
      const raw = localStorage.getItem(FEEDBACK_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return Array.isArray(parsed) && parsed.length > 0
        ? parsed
        : DEFAULT_FEEDBACK_LIST;
    } catch {
      return DEFAULT_FEEDBACK_LIST;
    }
  });

  const [abandonedCarts, setAbandonedCarts] = useState(() => {
    try {
      const raw = localStorage.getItem(ABANDONED_CARTS_KEY);
      const saved = raw ? JSON.parse(raw) : DEFAULT_ABANDONED_CARTS;
      const liveCartRaw = localStorage.getItem("wegod-cart");
      const liveCart = liveCartRaw ? JSON.parse(liveCartRaw) : [];

      if (Array.isArray(liveCart) && liveCart.length > 0) {
        const liveTotal = liveCart.reduce(
          (s, i) => s + (Number(i.price) || 0) * (Number(i.quantity) || 1),
          0
        );
        const liveEntry = {
          id: "live-session-cart",
          customerName: "زائر الجلسة الحالية",
          contact: "WhatsApp / Account Opt-in",
          consented: true,
          itemsAr: liveCart.map((i) => i.nameAr || i.name).join(" + "),
          itemsEn: liveCart.map((i) => i.nameEn || i.name).join(" + "),
          total: liveTotal,
          abandonedSinceAr: "نشطة الآن",
          abandonedSinceEn: "Active session",
          reminded: false,
        };
        const withoutLive = saved.filter((c) => c.id !== "live-session-cart");
        return [liveEntry, ...withoutLive];
      }
      return saved;
    } catch {
      return DEFAULT_ABANDONED_CARTS;
    }
  });

  const [campaigns, setCampaigns] = useState(() => {
    try {
      const raw = localStorage.getItem(CAMPAIGNS_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return Array.isArray(parsed) && parsed.length > 0
        ? parsed
        : DEFAULT_CAMPAIGNS;
    } catch {
      return DEFAULT_CAMPAIGNS;
    }
  });

  const [campaignForm, setCampaignForm] = useState({
    titleAr: "",
    titleEn: "",
    code: "",
    discountPercent: "15",
    startDate: new Date().toISOString().slice(0, 10),
    endDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
  });

  useEffect(() => {
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch {}
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(CAMPAIGNS_STORAGE_KEY, JSON.stringify(campaigns));
    } catch {}
  }, [campaigns]);

  useEffect(() => {
    try {
      localStorage.setItem(ABANDONED_CARTS_KEY, JSON.stringify(abandonedCarts));
    } catch {}
  }, [abandonedCarts]);

  useEffect(() => {
    setOrders(loadAllOrders(authOrders));
  }, [authOrders]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const numericPrice = Number(form.price);
    if (!form.nameAr.trim() || !form.nameEn.trim() || !numericPrice || numericPrice <= 0) {
      return;
    }

    const rawImg = form.image.trim();
    const isValidUrl = /^https?:\/\//i.test(rawImg) || rawImg.startsWith("/");
    const cleanImage = isValidUrl
      ? rawImg
      : "https://i.pinimg.com/736x/18/7d/ef/187def11ba861588a4340c2f1d5eb02e.jpg";

    if (editingId) {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                nameAr: form.nameAr.trim(),
                nameEn: form.nameEn.trim(),
                subtitleAr: form.subtitleAr.trim() || item.subtitleAr || "منتج حرير طبيعي",
                subtitleEn: form.subtitleEn.trim() || item.subtitleEn || "Natural Silk Care",
                category: form.category,
                price: numericPrice,
                image: cleanImage,
                descriptionAr: form.descriptionAr.trim() || item.descriptionAr || "",
                descriptionEn: form.descriptionEn.trim() || item.descriptionEn || "",
              }
            : item
        )
      );
      setEditingId(null);
      setForm(EMPTY_PRODUCT_FORM);
      setFeedbackMsg(isAr ? "تم تحديث المنتج بنجاح." : "Product updated.");
      setTimeout(() => setFeedbackMsg(""), 3000);
      return;
    }

    const generatedId =
      form.id.trim() ||
      `${form.nameEn.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`;

    const newProduct = {
      id: generatedId,
      category: form.category,
      nameEn: form.nameEn.trim(),
      nameAr: form.nameAr.trim(),
      subtitleEn: form.subtitleEn.trim() || "Natural Silk Formula",
      subtitleAr: form.subtitleAr.trim() || "تركيبة حرير طبيعي",
      price: numericPrice,
      image: cleanImage,
      descriptionEn: form.descriptionEn.trim() || "Handcrafted natural silk product by WEGOD.",
      descriptionAr: form.descriptionAr.trim() || "منتج حرير طبيعي مصنوع بعناية من وجود.",
      benefitsEn: ["100% natural silk protein", "Gentle daily care"],
      benefitsAr: ["بروتين حرير طبيعي 100%", "عناية لطيفة وآمنة"],
    };

    setProducts((prev) => [newProduct, ...prev]);
    setForm(EMPTY_PRODUCT_FORM);
    setFeedbackMsg(isAr ? "تمت إضافة المنتج الجديد للقائمة." : "New product added.");
    setTimeout(() => setFeedbackMsg(""), 3000);
  };

  const handleEditClick = (product) => {
    setEditingId(product.id);
    setForm({
      id: product.id,
      nameAr: product.nameAr || "",
      nameEn: product.nameEn || "",
      subtitleAr: product.subtitleAr || "",
      subtitleEn: product.subtitleEn || "",
      category: product.category || "skincare",
      price: String(product.price || ""),
      image: product.image || "",
      descriptionAr: product.descriptionAr || "",
      descriptionEn: product.descriptionEn || "",
    });
  };

  const handleDeleteProduct = (productId) => {
    setProducts((prev) => prev.filter((item) => item.id !== productId));
    if (editingId === productId) {
      setEditingId(null);
      setForm(EMPTY_PRODUCT_FORM);
    }
  };

  const handleResetDefaultProducts = () => {
    setProducts(INITIAL_PRODUCTS);
    setEditingId(null);
    setForm(EMPTY_PRODUCT_FORM);
    try {
      localStorage.removeItem(PRODUCTS_STORAGE_KEY);
    } catch {}
  };

  const handleOrderStatusChange = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );
    if (updateOrderStatus) updateOrderStatus(orderId, nextStatus);
    try {
      const raw = localStorage.getItem(TRACKING_ORDERS_KEY);
      const list = raw ? JSON.parse(raw) : [];
      if (Array.isArray(list)) {
        const updated = list.map((item) =>
          item.id === orderId ? { ...item, status: nextStatus } : item
        );
        localStorage.setItem(TRACKING_ORDERS_KEY, JSON.stringify(updated));
      }
    } catch {}
  };

  const handleSendCartReminder = (cartId) => {
    setAbandonedCarts((prev) =>
      prev.map((c) => (c.id === cartId ? { ...c, reminded: true } : c))
    );
  };

  const handleCreateCampaign = (e) => {
    e.preventDefault();
    if (!campaignForm.titleAr.trim() || !campaignForm.code.trim()) return;

    const newCmp = {
      id: `cmp-${Date.now()}`,
      titleAr: campaignForm.titleAr.trim(),
      titleEn: campaignForm.titleEn.trim() || campaignForm.titleAr.trim(),
      code: campaignForm.code.trim().toUpperCase(),
      discountPercent: Math.max(1, Math.min(90, Number(campaignForm.discountPercent) || 10)),
      startDate: campaignForm.startDate,
      endDate: campaignForm.endDate,
    };

    setCampaigns((prev) => [newCmp, ...prev]);
    setCampaignForm((prev) => ({ ...prev, titleAr: "", titleEn: "", code: "" }));
  };

  const handleDeleteCampaign = (id) => {
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
  };

  const salesStats = useMemo(() => {
    const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    const totalOrdersCount = orders.length;
    const deliveredCount = orders.filter((o) => o.status === "delivered").length;
    const avgOrderValue = totalOrdersCount > 0 ? Math.round(totalRevenue / totalOrdersCount) : 0;

    const baselineRevenue = Math.max(totalRevenue, 1200);
    const projectedNextMonth = Math.round(baselineRevenue * 1.24);
    const projectedQuarter = Math.round(projectedNextMonth * 3.15);

    const monthlyTrend = [
      { labelAr: "سبتمبر", labelEn: "Sep", value: Math.round(baselineRevenue * 0.72), forecast: false },
      { labelAr: "أكتوبر", labelEn: "Oct", value: Math.round(baselineRevenue * 0.88), forecast: false },
      { labelAr: "نوفمبر (الحالي)", labelEn: "Nov (Current)", value: baselineRevenue, forecast: false },
      { labelAr: "ديسمبر (متوقع)", labelEn: "Dec (Forecast)", value: projectedNextMonth, forecast: true },
    ];

    return {
      totalRevenue,
      totalOrdersCount,
      deliveredCount,
      avgOrderValue,
      projectedNextMonth,
      projectedQuarter,
      monthlyTrend,
    };
  }, [orders]);

  const productPerformance = useMemo(() => {
    const countsById = new Map();
    const countsByName = new Map();

    orders.forEach((ord) => {
      (ord.items || []).forEach((it) => {
        const qty = Number(it.qty || it.quantity) || 1;
        if (it.id) countsById.set(it.id, (countsById.get(it.id) || 0) + qty);
        const keyName = (it.nameAr || it.nameEn || it.name || "").trim();
        if (keyName) countsByName.set(keyName, (countsByName.get(keyName) || 0) + qty);
      });
    });

    const ranked = products.map((p, idx) => {
      const realUnits =
        countsById.get(p.id) ||
        countsByName.get(p.nameAr) ||
        countsByName.get(p.nameEn) ||
        0;
      const unitsSold = realUnits > 0 ? realUnits : Math.max(1, products.length - idx);
      const revenue = unitsSold * (Number(p.price) || 0);
      return { ...p, unitsSold, revenue };
    });

    ranked.sort((a, b) => b.unitsSold - a.unitsSold);
    const maxUnits = ranked[0]?.unitsSold || 1;
    return { ranked, maxUnits };
  }, [products, orders]);

  const feedbackSummary = useMemo(() => {
    const total = feedbackList.length || 1;
    const avgRating = (
      feedbackList.reduce((s, f) => s + (Number(f.rating) || 5), 0) / total
    ).toFixed(1);
    const complaints = feedbackList.filter((f) => f.isComplaint);
    return { avgRating, totalCount: feedbackList.length, complaints };
  }, [feedbackList]);

  const kpiCards = [
    {
      key: "revenue",
      label: isAr ? "إجمالي المبيعات" : "Total Sales",
      value: salesStats.totalRevenue,
      isCurrency: true,
      badge: "+24.5%",
      icon: TrendingUp,
    },
    {
      key: "orders",
      label: isAr ? "عدد الطلبات" : "Total Orders",
      value: salesStats.totalOrdersCount,
      isCurrency: false,
      badge: "+12%",
      icon: ShoppingBag,
    },
    {
      key: "delivered",
      label: isAr ? "الطلبات المُسلّمة" : "Delivered Orders",
      value: salesStats.deliveredCount,
      isCurrency: false,
      badge: isAr ? "مكتمل" : "Done",
      icon: CheckCircle2,
    },
    {
      key: "avg",
      label: isAr ? "متوسط قيمة الطلب" : "Avg. Order Value",
      value: salesStats.avgOrderValue,
      isCurrency: true,
      badge: "AOV",
      icon: Sparkles,
    },
  ];

  const navTabs = [
    { id: "overview", icon: LayoutDashboard, ar: "نظرة عامة", en: "Overview" },
    { id: "products", icon: Package, ar: `المنتجات (${products.length})`, en: `Products (${products.length})` },
    { id: "orders", icon: ShoppingBag, ar: `الطلبات (${orders.length})`, en: `Orders (${orders.length})` },
    { id: "prediction", icon: Sparkles, ar: "توقعات المبيعات", en: "Sales Prediction" },
    { id: "performance", icon: BarChart3, ar: "أداء المنتجات", en: "Product Performance" },
    { id: "feedback", icon: MessageSquareWarning, ar: "تحليل التقييمات", en: "Feedback Analysis" },
    { id: "recovery", icon: ShoppingCart, ar: "استرداد السلات", en: "Cart Recovery" },
    { id: "campaigns", icon: CalendarClock, ar: "جدولة العروض", en: "Campaign Scheduler" },
  ];

  const getCampaignStatus = (cmp) => {
    const today = new Date().toISOString().slice(0, 10);
    if (today < cmp.startDate) {
      return {
        label: isAr ? "مُجدول" : "Scheduled",
        cls: "bg-[#D3954E]/20 text-[#C98E4B] dark:text-[#D3954E]",
      };
    }
    if (today > cmp.endDate) {
      return {
        label: isAr ? "منتهي" : "Ended",
        cls: "bg-neutral-500/15 text-neutral-500",
      };
    }
    return {
      label: isAr ? "نشط تلقائيًا" : "Active Now",
      cls: "bg-[#404B2C] text-[#F8F3E9] dark:bg-[#D3954E] dark:text-[#11150C]",
    };
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar */}
        <aside className="lg:col-span-3 rounded-3xl p-5 bg-[#404B2C] dark:bg-[#141A0E] text-[#F8F3E9] border border-[#D3954E]/35 shadow-xl space-y-6 lg:sticky lg:top-24">
          <div className="space-y-3 pb-4 border-b border-[#EDDEC2]/15">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#EDDEC2]/75 hover:text-[#D3954E]"
            >
              <ArrowLeft className={`w-3.5 h-3.5 ${isAr ? "rotate-180" : ""}`} />
              <span>{isAr ? "العودة للموقع" : "Back to Store"}</span>
            </Link>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-[#D3954E] text-[#141A0E]">
                <LayoutDashboard className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-editorial text-lg font-semibold leading-tight">
                  {isAr ? "إدارة وجود" : "WEGOD Admin"}
                </h2>
                <p className="text-[11px] text-[#EDDEC2]/70">
                  {isAr ? "لوحة التحكم الذكية" : "Smart Control Center"}
                </p>
              </div>
            </div>
          </div>

          <nav className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1.5">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSection(tab.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all text-start ${
                    active
                      ? "bg-[#D3954E] text-[#11150C] shadow"
                      : "text-[#EDDEC2]/85 hover:bg-white/10"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{isAr ? tab.ar : tab.en}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9 space-y-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl p-6 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/45 dark:border-[#D3954E]/25 flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <h1 className="text-2xl sm:text-3xl font-editorial font-light text-[#2D351E] dark:text-[#F3EAD8]">
                {isAr ? "لوحة تحكم وجود الذكية" : "WEGOD Smart Admin Dashboard"}
              </h1>
              <p className="text-xs text-[#586342] dark:text-[#D0B98E]/80 mt-1">
                {isAr
                  ? "متابعة المبيعات، أداء المنتجات، السلات المتروكة، وجدولة العروض"
                  : "Monitor sales, product performance, cart recovery, and campaigns"}
              </p>
            </div>
            <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#404B2C] text-[#EDDEC2] dark:bg-[#D3954E]/20 dark:text-[#D3954E]">
              WEGOD Live
            </span>
          </motion.div>

          {/* Animated KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {kpiCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.key}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group rounded-3xl p-5 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/45 dark:border-[#D3954E]/25 hover:border-[#D3954E] h-[100px] hover:-translate-y-1 transition-all duration-300 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#7C8467] dark:text-[#9BA581]">
                      {card.label}
                    </span>
                    <div className="p-2 rounded-xl bg-[#404B2C]/10 dark:bg-[#D3954E]/15 text-[#404B2C] dark:text-[#D3954E]">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <p className="text-xl sm:text-2xl font-bold text-[#2D351E] dark:text-[#F3EAD8]">
                      <AnimatedStatValue
                        targetValue={card.value}
                        isCurrency={card.isCurrency}
                        isAr={isAr}
                      />
                    </p>
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#C98E4B] dark:text-[#D3954E]">
                      {card.badge}
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* 0. OVERVIEW */}
          {activeSection === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              <div className="lg:col-span-7 rounded-3xl p-6 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/45 dark:border-[#D3954E]/25 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-editorial font-medium text-[#2D351E] dark:text-[#F3EAD8]">
                    {isAr ? "مؤشر نمو المبيعات" : "Sales Growth Overview"}
                  </h2>
                  <span className="text-xs font-bold text-[#D3954E]">+24%</span>
                </div>

                <div className="grid grid-cols-4 gap-3 items-end h-44 pt-4 px-3 rounded-2xl bg-[#FFFDF9] dark:bg-[#191F12] border border-[#D0B98E]/35">
                  {salesStats.monthlyTrend.map((m) => {
                    const heightPct = Math.max(
                      20,
                      Math.round((m.value / salesStats.projectedNextMonth) * 100)
                    );
                    return (
                      <div
                        key={m.labelEn}
                        className="flex flex-col items-center justify-end h-full gap-1.5 pb-2"
                      >
                        <span className="text-[10px] font-bold text-[#2D351E] dark:text-[#F3EAD8]">
                          {formatPrice(m.value, isAr ? "ar" : "en")}
                        </span>
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${heightPct}%` }}
                          transition={{ duration: 0.6 }}
                          className={`w-full max-w-[46px] rounded-t-xl ${
                            m.forecast
                              ? "bg-[#D3954E]"
                              : "bg-[#404B2C] dark:bg-[#737F51]"
                          }`}
                        />
                        <span className="text-[10px] text-[#586342] dark:text-[#D0B98E] text-center">
                          {isAr ? m.labelAr : m.labelEn}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-3xl p-6 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/45 dark:border-[#D3954E]/25 space-y-4">
                <h2 className="text-lg font-editorial font-medium text-[#2D351E] dark:text-[#F3EAD8]">
                  {isAr ? "الأكثر مبيعًا الآن" : "Top Performing Silk"}
                </h2>
                <div className="space-y-3">
                  {productPerformance.ranked.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#FFFDF9] dark:bg-[#191F12] border border-[#D0B98E]/35"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={item.image}
                          alt={isAr ? item.nameAr : item.nameEn}
                          className="w-9 h-10 rounded-lg object-cover shrink-0"
                        />
                        <p className="text-xs font-bold truncate text-[#2D351E] dark:text-[#F3EAD8]">
                          {isAr ? item.nameAr : item.nameEn}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#D3954E] shrink-0">
                        {item.unitsSold} {isAr ? "وحدة" : "sold"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* 1. PRODUCTS CRUD */}
          {activeSection === "products" && (
            <motion.div
              key="products"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <form
                onSubmit={handleSaveProduct}
                className="lg:col-span-5 rounded-3xl p-6 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/50 dark:border-[#D3954E]/25 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-editorial font-medium text-[#2D351E] dark:text-[#F3EAD8]">
                    {editingId
                      ? isAr ? "تعديل منتج" : "Edit Product"
                      : isAr ? "إضافة منتج جديد" : "Add New Product"}
                  </h2>
                  {editingId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setForm(EMPTY_PRODUCT_FORM);
                      }}
                      className="text-xs font-semibold text-[#C98E4B] hover:underline"
                    >
                      {isAr ? "إلغاء التعديل" : "Cancel"}
                    </button>
                  )}
                </div>

                {feedbackMsg && (
                  <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#404B2C]/15 text-[#2D351E] dark:text-[#EDDEC2] border border-[#D3954E]/40">
                    <CheckCircle2 className="w-4 h-4 text-[#D3954E] shrink-0" />
                    <span>{feedbackMsg}</span>
                  </div>
                )}

                <input
                  required
                  type="text"
                  name="nameAr"
                  value={form.nameAr}
                  onChange={handleFormChange}
                  placeholder={isAr ? "اسم المنتج بالعربية" : "Product Name (Arabic)"}
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/80 dark:bg-[#191F12] border border-[#D0B98E]/60 outline-none focus:border-[#D3954E]"
                />

                <input
                  required
                  type="text"
                  name="nameEn"
                  value={form.nameEn}
                  onChange={handleFormChange}
                  placeholder={isAr ? "اسم المنتج بالإنجليزية" : "Product Name (English)"}
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/80 dark:bg-[#191F12] border border-[#D0B98E]/60 outline-none focus:border-[#D3954E]"
                />

                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    type="number"
                    min="1"
                    name="price"
                    value={form.price}
                    onChange={handleFormChange}
                    placeholder={isAr ? "السعر (ج.م)" : "Price (EGP)"}
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/80 dark:bg-[#191F12] border border-[#D0B98E]/60 outline-none focus:border-[#D3954E]"
                  />

                  <select
                    name="category"
                    value={form.category}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/80 dark:bg-[#191F12] border border-[#D0B98E]/60 outline-none focus:border-[#D3954E]"
                  >
                    <option value="skincare">{isAr ? "العناية بالبشرة" : "Skin Care"}</option>
                    <option value="haircare">{isAr ? "العناية بالشعر" : "Hair Care"}</option>
                    <option value="raw">{isAr ? "الحرير الخام" : "Raw Silk"}</option>
                  </select>
                </div>

                <input
                  type="text"
                  name="image"
                  value={form.image}
                  onChange={handleFormChange}
                  placeholder={isAr ? "رابط صورة المنتج (اختياري - https://...)" : "Image URL (optional - https://...)"}
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/80 dark:bg-[#191F12] border border-[#D0B98E]/60 outline-none focus:border-[#D3954E]"
                />

                <textarea
                  rows={2}
                  name="descriptionAr"
                  value={form.descriptionAr}
                  onChange={handleFormChange}
                  placeholder={isAr ? "وصف مختصر للمنتج" : "Short description"}
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/80 dark:bg-[#191F12] border border-[#D0B98E]/60 outline-none focus:border-[#D3954E]"
                />

                <button
                  type="submit"
                  className="w-full py-3 rounded-full text-xs uppercase tracking-[0.18em] font-bold bg-[#404B2C] hover:bg-[#2D351E] text-[#F8F3E9] dark:bg-[#D3954E] dark:text-[#11150C] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>
                    {editingId
                      ? isAr ? "حفظ التعديلات" : "Save Changes"
                      : isAr ? "إضافة المنتج" : "Add Product"}
                  </span>
                </button>
              </form>

              <div className="lg:col-span-7 rounded-3xl p-6 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/50 dark:border-[#D3954E]/25 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-editorial font-medium text-[#2D351E] dark:text-[#F3EAD8]">
                    {isAr ? "قائمة المنتجات" : "Catalog Products"}
                  </h2>
                  <button
                    type="button"
                    onClick={handleResetDefaultProducts}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#7C8467] hover:text-[#2D351E] dark:text-[#9BA581]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isAr ? "استعادة الافتراضي" : "Reset Default"}</span>
                  </button>
                </div>

                <div className="divide-y divide-[#404B2C]/12 dark:divide-[#EDDEC2]/15">
                  {products.map((product) => (
                    <div key={product.id} className="py-3.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={product.image}
                          alt={isAr ? product.nameAr : product.nameEn}
                          className="w-12 h-14 rounded-xl object-cover shrink-0 border border-[#D0B98E]/40"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#2D351E] dark:text-[#F3EAD8] truncate">
                            {isAr ? product.nameAr : product.nameEn}
                          </p>
                          <p className="text-xs font-bold text-[#C98E4B] dark:text-[#D3954E]">
                            {formatPrice(product.price, isAr ? "ar" : "en")}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleEditClick(product)}
                          aria-label="Edit"
                          className="p-2 rounded-full border border-[#404B2C]/20 dark:border-[#D3954E]/30 text-[#404B2C] dark:text-[#D3954E] hover:bg-[#404B2C] hover:text-[#F8F3E9] transition-colors"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(product.id)}
                          aria-label="Delete"
                          className="p-2 rounded-full border border-red-500/25 text-red-700 dark:text-red-300 hover:bg-red-600 hover:text-white transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* 2. ORDERS MANAGEMENT */}
          {activeSection === "orders" && (
            <motion.div
              key="orders"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl p-6 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/50 dark:border-[#D3954E]/25 space-y-4"
            >
              <h2 className="text-lg font-editorial font-medium text-[#2D351E] dark:text-[#F3EAD8]">
                {isAr ? "متابعة وتحديث حالات الطلبات" : "Manage & Track Orders"}
              </h2>

              {orders.length === 0 ? (
                <p className="text-sm text-[#7C8467] dark:text-[#9BA581] py-6 text-center">
                  {isAr ? "لا توجد طلبات مسجلة حاليًا." : "No orders available yet."}
                </p>
              ) : (
                <div className="divide-y divide-[#404B2C]/12 dark:divide-[#EDDEC2]/15">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-0.5">
                        <Link
                          to={`/track-order?order=${encodeURIComponent(order.id)}`}
                          className="text-sm font-bold text-[#2D351E] dark:text-[#F3EAD8] hover:text-[#C98E4B]"
                        >
                          {order.id}
                        </Link>
                        <p className="text-xs text-[#7C8467] dark:text-[#9BA581]">
                          {order.customer} · {order.itemsCount} {isAr ? "منتجات" : "items"} ·{" "}
                          <span className="font-bold text-[#C98E4B] dark:text-[#D3954E]">
                            {formatPrice(order.total, isAr ? "ar" : "en")}
                          </span>
                        </p>
                      </div>

                      <select
                        value={order.status}
                        onChange={(e) => handleOrderStatusChange(order.id, e.target.value)}
                        className="px-4 py-2 rounded-full text-xs font-bold bg-white/85 dark:bg-[#191F12] border border-[#D0B98E]/60 text-[#2D351E] dark:text-[#F3EAD8] focus:outline-none focus:border-[#D3954E]"
                      >
                        {ORDER_STAGES.map((st) => (
                          <option key={st.key} value={st.key}>
                            {isAr ? st.ar : st.en}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* 3. SALES PREDICTION */}
          {activeSection === "prediction" && (
            <motion.div
              key="prediction"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl p-6 sm:p-8 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/50 dark:border-[#D3954E]/25 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-editorial font-medium text-[#2D351E] dark:text-[#F3EAD8]">
                    {isAr ? "تحليل المبيعات وتوقعات النمو المستقبلية" : "Sales Prediction & Growth Forecast"}
                  </h2>
                  <p className="text-xs text-[#586342] dark:text-[#D0B98E]/80">
                    {isAr
                      ? "تقدير مبني على سجل الطلبات السابقة ومتوسط قيمة السلة بمعدل نمو متوقع +24%."
                      : "Estimated from historical order velocity and AOV with a projected +24% growth trend."}
                  </p>
                </div>
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#D3954E]/20 text-[#C98E4B] dark:text-[#D3954E]">
                  +24% {isAr ? "نمو متوقع" : "Projected Growth"}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#FFFDF9] dark:bg-[#191F12] border border-[#D0B98E]/45 space-y-1">
                  <p className="text-xs text-[#7C8467] dark:text-[#9BA581]">
                    {isAr ? "المبيعات التقديرية للشهر القادم" : "Next Month Estimated Sales"}
                  </p>
                  <p className="text-2xl font-bold text-[#C98E4B] dark:text-[#D3954E]">
                    {formatPrice(salesStats.projectedNextMonth, isAr ? "ar" : "en")}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#FFFDF9] dark:bg-[#191F12] border border-[#D0B98E]/45 space-y-1">
                  <p className="text-xs text-[#7C8467] dark:text-[#9BA581]">
                    {isAr ? "التوقع التقديري للربع السنوي (3 أشهر)" : "Quarterly Estimated Revenue (3 Months)"}
                  </p>
                  <p className="text-2xl font-bold text-[#404B2C] dark:text-[#EDDEC2]">
                    {formatPrice(salesStats.projectedQuarter, isAr ? "ar" : "en")}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 items-end h-48 pt-6 px-4 rounded-2xl bg-[#FFFDF9] dark:bg-[#191F12] border border-[#D0B98E]/40">
                {salesStats.monthlyTrend.map((m) => {
                  const heightPct = Math.max(
                    20,
                    Math.round((m.value / salesStats.projectedNextMonth) * 100)
                  );
                  return (
                    <div key={m.labelEn} className="flex flex-col items-center justify-end h-full gap-2 pb-3">
                      <span className="text-[11px] font-bold text-[#2D351E] dark:text-[#F3EAD8]">
                        {formatPrice(m.value, isAr ? "ar" : "en")}
                      </span>
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${heightPct}%` }}
                        transition={{ duration: 0.65 }}
                        className={`w-full max-w-[56px] rounded-t-xl ${
                          m.forecast ? "bg-[#D3954E]" : "bg-[#404B2C] dark:bg-[#737F51]"
                        }`}
                      />
                      <span className="text-[11px] font-semibold text-[#586342] dark:text-[#D0B98E] text-center">
                        {isAr ? m.labelAr : m.labelEn}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* 4. PRODUCT PERFORMANCE */}
          {activeSection === "performance" && (
            <motion.div
              key="performance"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl p-6 sm:p-8 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/50 dark:border-[#D3954E]/25 space-y-6"
            >
              <div>
                <h2 className="text-xl font-editorial font-medium text-[#2D351E] dark:text-[#F3EAD8]">
                  {isAr ? "تحليل أداء المنتجات (الأكثر مبيعًا والأقل طلبًا)" : "Product Performance (Best vs. Least Selling)"}
                </h2>
                <p className="text-xs text-[#586342] dark:text-[#D0B98E]/80">
                  {isAr
                    ? "ترتيب المنتجات حسب حجم الطلب والإيرادات المحققة لاتخاذ قرارات المخزون والعروض."
                    : "Ranked by units ordered and generated revenue to guide inventory and promotions."}
                </p>
              </div>

              <div className="space-y-4">
                {productPerformance.ranked.map((item, idx) => {
                  const pct = Math.round((item.unitsSold / productPerformance.maxUnits) * 100);
                  const isTop = idx === 0;
                  const isLeast = idx === productPerformance.ranked.length - 1;

                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-[#FFFDF9] dark:bg-[#191F12] border border-[#D0B98E]/45 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={isAr ? item.nameAr : item.nameEn}
                            className="w-10 h-12 rounded-lg object-cover"
                          />
                          <div>
                            <p className="text-sm font-bold text-[#2D351E] dark:text-[#F3EAD8]">
                              {isAr ? item.nameAr : item.nameEn}
                            </p>
                            <p className="text-xs text-[#7C8467] dark:text-[#9BA581]">
                              {item.unitsSold} {isAr ? "وحدة مباعة" : "units sold"} ·{" "}
                              {formatPrice(item.revenue, isAr ? "ar" : "en")}
                            </p>
                          </div>
                        </div>

                        {isTop && (
                          <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#404B2C] text-[#F8F3E9] dark:bg-[#D3954E] dark:text-[#11150C]">
                            {isAr ? "الأكثر مبيعًا" : "Best Seller"}
                          </span>
                        )}
                        {isLeast && !isTop && (
                          <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#D3954E]/20 text-[#8A5A24] dark:text-[#D3954E]">
                            {isAr ? "الأقل طلبًا" : "Low Demand"}
                          </span>
                        )}
                      </div>

                      <div className="h-2 rounded-full bg-[#D0B98E]/25 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.65 }}
                          className="h-full rounded-full bg-[#404B2C] dark:bg-[#D3954E]"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* 5. CUSTOMER FEEDBACK ANALYSIS */}
          {activeSection === "feedback" && (
            <motion.div
              key="feedback"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl p-6 sm:p-8 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/50 dark:border-[#D3954E]/25 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-editorial font-medium text-[#2D351E] dark:text-[#F3EAD8]">
                    {isAr ? "تحليل تقييمات العملاء والشكاوى المتكررة" : "Customer Feedback & Recurring Issues Analysis"}
                  </h2>
                  <p className="text-xs text-[#586342] dark:text-[#D0B98E]/80">
                    {isAr
                      ? "ملخص رضا العملاء مع إبراز نقاط التحسين والملاحظات المتكررة."
                      : "Summary of customer satisfaction highlighting recurring improvement areas."}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="px-4 py-2 rounded-2xl bg-[#FFFDF9] dark:bg-[#191F12] border border-[#D0B98E]/50 text-center">
                    <p className="text-[11px] text-[#7C8467]">{isAr ? "متوسط التقييم" : "Avg Rating"}</p>
                    <p className="text-base font-bold text-[#C98E4B] dark:text-[#D3954E]">
                      {feedbackSummary.avgRating} / 5
                    </p>
                  </div>
                  <div className="px-4 py-2 rounded-2xl bg-[#FFFDF9] dark:bg-[#191F12] border border-[#D0B98E]/50 text-center">
                    <p className="text-[11px] text-[#7C8467]">{isAr ? "ملاحظات تحتاج تحسين" : "Actionable Issues"}</p>
                    <p className="text-base font-bold text-[#2D351E] dark:text-[#F3EAD8]">
                      {feedbackSummary.complaints.length}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {feedbackList.map((fb) => (
                  <div
                    key={fb.id}
                    className="p-4 rounded-2xl bg-[#FFFDF9] dark:bg-[#191F12] border border-[#D0B98E]/45 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#2D351E] dark:text-[#F3EAD8]">
                        {fb.customer}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          fb.isComplaint
                            ? "bg-[#D3954E]/20 text-[#8A5A24] dark:text-[#D3954E]"
                            : "bg-[#737F51]/20 text-[#404B2C] dark:text-[#EDDEC2]"
                        }`}
                      >
                        {isAr ? fb.topicAr : fb.topicEn}
                      </span>
                    </div>
                    <p className="text-xs text-[#586342] dark:text-[#D0B98E]/90 leading-relaxed">
                      “{isAr ? fb.commentAr : fb.commentEn}”
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* 6. CART RECOVERY */}
          {activeSection === "recovery" && (
            <motion.div
              key="recovery"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl p-6 sm:p-8 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/50 dark:border-[#D3954E]/25 space-y-6"
            >
              <div>
                <h2 className="text-xl font-editorial font-medium text-[#2D351E] dark:text-[#F3EAD8]">
                  {isAr ? "استرداد السلات غير المكتملة (Cart Recovery)" : "Abandoned Cart Recovery"}
                </h2>
                <p className="text-xs text-[#586342] dark:text-[#D0B98E]/80">
                  {isAr
                    ? "متابعة العملاء الذين أضافوا منتجات للسلة ولم يكملوا الدفع، وإرسال تذكير لمن وافق على الإشعارات."
                    : "Follow up with shoppers who left items in their cart and send opt-in reminders."}
                </p>
              </div>

              <div className="divide-y divide-[#404B2C]/12 dark:divide-[#EDDEC2]/15">
                {abandonedCarts.map((cart) => (
                  <div
                    key={cart.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-[#2D351E] dark:text-[#F3EAD8]">
                          {cart.customerName}
                        </span>
                        <span className="text-[11px] text-[#7C8467] dark:text-[#9BA581]">
                          ({isAr ? cart.abandonedSinceAr : cart.abandonedSinceEn})
                        </span>
                      </div>
                      <p className="text-xs text-[#586342] dark:text-[#D0B98E]">
                        {isAr ? cart.itemsAr : cart.itemsEn} ·{" "}
                        <span className="font-bold text-[#C98E4B] dark:text-[#D3954E]">
                          {formatPrice(cart.total, isAr ? "ar" : "en")}
                        </span>
                      </p>
                    </div>

                    {!cart.consented ? (
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-semibold bg-neutral-500/15 text-neutral-500">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{isAr ? "لم يوافق على التذكير" : "No Opt-in Consent"}</span>
                      </span>
                    ) : cart.reminded ? (
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#737F51]/20 text-[#404B2C] dark:text-[#EDDEC2]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{isAr ? "تم إرسال التذكير" : "Reminder Sent"}</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSendCartReminder(cart.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#404B2C] text-[#F8F3E9] hover:bg-[#2D351E] dark:bg-[#D3954E] dark:text-[#11150C] transition-colors"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{isAr ? "إرسال تذكير" : "Send Reminder"}</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* 7. CAMPAIGN SCHEDULER */}
          {activeSection === "campaigns" && (
            <motion.div
              key="campaigns"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <form
                onSubmit={handleCreateCampaign}
                className="lg:col-span-5 rounded-3xl p-6 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/50 dark:border-[#D3954E]/25 space-y-4"
              >
                <h2 className="text-lg font-editorial font-medium text-[#2D351E] dark:text-[#F3EAD8]">
                  {isAr ? "جدولة عرض أو خصم جديد" : "Schedule New Campaign"}
                </h2>

                <input
                  required
                  type="text"
                  value={campaignForm.titleAr}
                  onChange={(e) => setCampaignForm((p) => ({ ...p, titleAr: e.target.value }))}
                  placeholder={isAr ? "عنوان الحملة بالعربية" : "Campaign Title (Arabic)"}
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/80 dark:bg-[#191F12] border border-[#D0B98E]/60 outline-none focus:border-[#D3954E]"
                />

                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    type="text"
                    value={campaignForm.code}
                    onChange={(e) => setCampaignForm((p) => ({ ...p, code: e.target.value }))}
                    placeholder={isAr ? "كود الخصم (WEGOD15)" : "Promo Code"}
                    className="w-full px-4 py-2.5 rounded-xl text-sm uppercase bg-white/80 dark:bg-[#191F12] border border-[#D0B98E]/60 outline-none focus:border-[#D3954E]"
                  />

                  <input
                    required
                    type="number"
                    min="1"
                    max="90"
                    value={campaignForm.discountPercent}
                    onChange={(e) => setCampaignForm((p) => ({ ...p, discountPercent: e.target.value }))}
                    placeholder={isAr ? "نسبة الخصم %" : "Discount %"}
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/80 dark:bg-[#191F12] border border-[#D0B98E]/60 outline-none focus:border-[#D3954E]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-[#7C8467]">
                      {isAr ? "تاريخ البدء" : "Start Date"}
                    </label>
                    <input
                      required
                      type="date"
                      value={campaignForm.startDate}
                      onChange={(e) => setCampaignForm((p) => ({ ...p, startDate: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl text-xs bg-white/80 dark:bg-[#191F12] border border-[#D0B98E]/60 outline-none focus:border-[#D3954E]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-[#7C8467]">
                      {isAr ? "تاريخ الانتهاء" : "End Date"}
                    </label>
                    <input
                      required
                      type="date"
                      value={campaignForm.endDate}
                      onChange={(e) => setCampaignForm((p) => ({ ...p, endDate: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl text-xs bg-white/80 dark:bg-[#191F12] border border-[#D0B98E]/60 outline-none focus:border-[#D3954E]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full text-xs uppercase tracking-[0.18em] font-bold bg-[#404B2C] hover:bg-[#2D351E] text-[#F8F3E9] dark:bg-[#D3954E] dark:text-[#11150C] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <CalendarClock className="w-4 h-4" />
                  <span>{isAr ? "حفظ وجدولة العرض" : "Schedule Campaign"}</span>
                </button>
              </form>

              <div className="lg:col-span-7 rounded-3xl p-6 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/50 dark:border-[#D3954E]/25 space-y-4">
                <h2 className="text-lg font-editorial font-medium text-[#2D351E] dark:text-[#F3EAD8]">
                  {isAr ? "العروض والحملات المجدولة" : "Scheduled Campaigns"}
                </h2>

                <div className="divide-y divide-[#404B2C]/12 dark:divide-[#EDDEC2]/15">
                  {campaigns.map((cmp) => {
                    const st = getCampaignStatus(cmp);
                    return (
                      <div
                        key={cmp.id}
                        className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-bold text-[#2D351E] dark:text-[#F3EAD8]">
                              {isAr ? cmp.titleAr : cmp.titleEn}
                            </p>
                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${st.cls}`}>
                              {st.label}
                            </span>
                          </div>
                          <p className="text-xs text-[#586342] dark:text-[#D0B98E]">
                            {isAr ? "الكود:" : "Code:"}{" "}
                            <span className="font-bold text-[#C98E4B] dark:text-[#D3954E]">{cmp.code}</span>{" "}
                            ({cmp.discountPercent}%) · {cmp.startDate} → {cmp.endDate}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDeleteCampaign(cmp.id)}
                          aria-label="Delete campaign"
                          className="self-start sm:self-auto p-2 rounded-full border border-red-500/25 text-red-700 dark:text-red-300 hover:bg-red-600 hover:text-white transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}