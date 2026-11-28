import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
  UserPlus,
  LogIn,
  LogOut,
  CheckCircle2,
  Package,
  User,
  ShoppingBag,
  Clock,
  ArrowUpRight,
  LayoutDashboard,
  Award,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

const ORDER_PIPELINE = [
  { key: "pending", ar: "قيد الانتظار", en: "Pending" },
  { key: "confirmed", ar: "تم التأكيد", en: "Confirmed" },
  { key: "preparing", ar: "قيد التجهيز", en: "Preparing" },
  { key: "shipped", ar: "جاري الشحن", en: "Out for Delivery" },
  { key: "delivered", ar: "تم التوصيل", en: "Delivered" },
];

export default function AuthPage() {
  const {
    user,
    isAuthenticated,
    registerCustomer,
    loginCustomer,
    logoutCustomer,
    orders,
    updateOrderStatus,
    loyaltyPoints,
  } = useAuth();
  const { isAr } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const [mode, setMode] = useState("register"); // "register" | "login"
  const [activeTab, setActiveTab] = useState(
    location.state?.defaultTab === "profile" ? "profile" : "orders"
  ); // "profile" | "orders"
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [statusOverrides, setStatusOverrides] = useState({});

  useEffect(() => {
    if (location.state?.defaultTab === "profile" || location.state?.defaultTab === "orders") {
      setActiveTab(location.state.defaultTab);
    }
  }, [location.state?.defaultTab]);

  const handleChange = (e) => {
    setError("");
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (mode === "register") {
      if (!form.name.trim() || !form.email.trim() || form.password.length < 6) {
        setError(
          isAr
            ? "يرجى إدخال الاسم والبريد الإلكتروني وكلمة مرور (6 أحرف على الأقل)."
            : "Please enter your name, email, and a password (at least 6 characters)."
        );
        return;
      }
      registerCustomer(form);
      setActiveTab("orders");
      return;
    }

    if (!form.email.trim() || !form.password.trim()) {
      setError(
        isAr
          ? "يرجى إدخال البريد الإلكتروني وكلمة المرور."
          : "Please enter your email and password."
      );
      return;
    }
    loginCustomer(form);
    setActiveTab("orders");
  };

  const formatDate = (isoString) => {
    try {
      return new Date(isoString).toLocaleDateString(isAr ? "ar-EG" : "en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return "";
    }
  };

  const normalizeStatus = (order) => {
    const raw = (statusOverrides[order.id] || order.status || "pending")
      .toString()
      .toLowerCase();
    if (raw.includes("deliver")) return "delivered";
    if (raw.includes("ship") || raw.includes("delivery")) return "shipped";
    if (raw.includes("prepar") || raw.includes("process") || raw.includes("تجهيز"))
      return "preparing";
    if (raw.includes("confirm")) return "confirmed";
    return "pending";
  };

  const handleAdvanceOrderStage = (order) => {
    const currentKey = normalizeStatus(order);
    const currentIdx = ORDER_PIPELINE.findIndex((s) => s.key === currentKey);
    const nextIdx = Math.min(currentIdx + 1, ORDER_PIPELINE.length - 1);
    const nextKey = ORDER_PIPELINE[nextIdx].key;

    setStatusOverrides((prev) => ({ ...prev, [order.id]: nextKey }));
    if (updateOrderStatus) {
      updateOrderStatus(order.id, nextKey);
    }
  };

  const getStatusBadge = (statusKey) => {
    if (statusKey === "delivered") {
      return {
        label: isAr ? "تم التوصيل" : "Delivered",
        classes:
          "bg-[#737F51]/20 text-[#404B2C] dark:text-[#EDDEC2] border-[#737F51]/40",
      };
    }
    if (statusKey === "shipped") {
      return {
        label: isAr ? "جاري الشحن" : "Out for Delivery",
        classes:
          "bg-[#D3954E]/20 text-[#C98E4B] dark:text-[#D3954E] border-[#D3954E]/40",
      };
    }
    if (statusKey === "preparing") {
      return {
        label: isAr ? "قيد التجهيز" : "Preparing",
        classes:
          "bg-[#D0B98E]/25 text-[#586342] dark:text-[#EDDEC2] border-[#D0B98E]/50",
      };
    }
    if (statusKey === "confirmed") {
      return {
        label: isAr ? "تم التأكيد" : "Confirmed",
        classes:
          "bg-[#404B2C]/15 text-[#404B2C] dark:text-[#EDDEC2] border-[#404B2C]/30",
      };
    }
    return {
      label: isAr ? "قيد الانتظار" : "Pending",
      classes:
        "bg-[#D3954E]/15 text-[#8A5A24] dark:text-[#D3954E] border-[#D3954E]/40",
    };
  };

  return (
    <section className="min-h-[75vh] py-12 sm:py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div
        className={`w-full ${
          isAuthenticated ? "max-w-2xl" : "max-w-md"
        } rounded-3xl p-6 sm:p-8 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/60 dark:border-[#D3954E]/30 shadow-xl shadow-[#404B2C]/10 dark:shadow-black/40 space-y-6 transition-all duration-300`}
      >
        {isAuthenticated ? (
          <div className="space-y-6">
            {/* رأس صفحة العميل المسجّل */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#404B2C]/15 dark:border-[#EDDEC2]/15">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#404B2C]/10 dark:bg-[#D3954E]/15 flex items-center justify-center text-[#404B2C] dark:text-[#D3954E] shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#C98E4B] dark:text-[#D3954E] font-semibold">
                      {isAr ? "حسابي في وجود" : "MY WEGOD ACCOUNT"}
                    </p>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#D3954E]/20 text-[#C98E4B] dark:text-[#D3954E] border border-[#D3954E]/35">
                      <Award className="w-3 h-3" />
                      <span>
                        {loyaltyPoints || 0} {isAr ? "نقطة ولاء" : "Loyalty Pts"}
                      </span>
                    </span>
                  </div>
                  <h1 className="text-xl font-editorial font-medium text-[#2D351E] dark:text-[#F3EAD8]">
                    {user?.name}
                  </h1>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#404B2C] text-[#F8F3E9] hover:bg-[#2D351E] dark:bg-[#D3954E] dark:text-[#11150C] dark:hover:bg-[#EDDEC2] transition-colors"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>{isAr ? "لوحة التحكم" : "Admin Dashboard"}</span>
                </Link>

                <button
                  type="button"
                  onClick={logoutCustomer}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border border-[#404B2C]/25 dark:border-[#EDDEC2]/25 text-[#2D351E] dark:text-[#F3EAD8] hover:border-[#C98E4B] transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{isAr ? "تسجيل الخروج" : "Sign Out"}</span>
                </button>
              </div>
            </div>

            {/* التبويبات: طلباتي / بيانات الحساب */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-[#EFE6D5] dark:bg-[#191F12] border border-[#D0B98E]/40 dark:border-[#D3954E]/20">
              <button
                type="button"
                onClick={() => setActiveTab("orders")}
                className={`py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                  activeTab === "orders"
                    ? "bg-[#404B2C] text-[#FFFDF9] dark:bg-[#D3954E] dark:text-[#11150C]"
                    : "text-[#586342] dark:text-[#D0B98E]"
                }`}
              >
                <Package className="w-3.5 h-3.5" />
                <span>
                  {isAr ? `طلباتي (${orders.length})` : `My Orders (${orders.length})`}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("profile")}
                className={`py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                  activeTab === "profile"
                    ? "bg-[#404B2C] text-[#FFFDF9] dark:bg-[#D3954E] dark:text-[#11150C]"
                    : "text-[#586342] dark:text-[#D0B98E]"
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>{isAr ? "بيانات الحساب" : "Profile Details"}</span>
              </button>
            </div>

            {/* محتوى تبويب طلباتي */}
            {activeTab === "orders" ? (
              <div className="space-y-4">
                {orders.length === 0 ? (
                  <div className="text-center py-10 px-4 rounded-2xl bg-[#EFE6D5]/55 dark:bg-[#191F12]/60 border border-[#D0B98E]/35 space-y-3">
                    <ShoppingBag className="w-8 h-8 mx-auto text-[#C98E4B] dark:text-[#D3954E] opacity-80" />
                    <p className="text-sm font-medium text-[#2D351E] dark:text-[#F3EAD8]">
                      {isAr
                        ? "لا توجد طلبات مسجلة في حسابك حتى الآن."
                        : "You haven't placed any orders yet."}
                    </p>
                    <p className="text-xs text-[#586342] dark:text-[#D0B98E]/80">
                      {isAr
                        ? "اكتشف منتجات الحرير الطبيعي وابدأ أول طلب ليك."
                        : "Explore our natural silk collection and place your first order."}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate("/shop")}
                      className="mt-2 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold bg-[#404B2C] hover:bg-[#2D351E] dark:bg-[#D3954E] dark:hover:bg-[#C98E4B] text-[#FFFDF9] dark:text-[#11150C] transition-colors"
                    >
                      {isAr ? "تصفح المتجر" : "Browse Shop"}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => {
                      const statusKey = normalizeStatus(order);
                      const currentIdx = ORDER_PIPELINE.findIndex(
                        (s) => s.key === statusKey
                      );
                      const badge = getStatusBadge(statusKey);
                      const canAdvance = currentIdx < ORDER_PIPELINE.length - 1;
                      const nextStage = canAdvance
                        ? ORDER_PIPELINE[currentIdx + 1]
                        : null;

                      return (
                        <div
                          key={order.id}
                          className="p-4 sm:p-5 rounded-2xl bg-[#FFFDF9] dark:bg-[#191F12] border border-[#D0B98E]/50 dark:border-[#D3954E]/25 space-y-3.5"
                        >
                          {/* رقم الطلب والحالة */}
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#404B2C]/10 dark:border-[#EDDEC2]/10">
                            <div className="space-y-0.5">
                              <Link
                                to={`/track-order?order=${encodeURIComponent(order.id)}`}
                                className="inline-flex items-center gap-1 text-xs font-bold text-[#404B2C] dark:text-[#EDDEC2] hover:text-[#C98E4B] transition-colors"
                              >
                                <span>
                                  {isAr ? "رقم الطلب:" : "Order #"} {order.id}
                                </span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </Link>
                              <div className="flex items-center gap-1 text-[11px] text-[#7C8467] dark:text-[#9BA581]">
                                <Clock className="w-3 h-3" />
                                <span>{formatDate(order.date)}</span>
                              </div>
                            </div>

                            <span
                              className={`px-3 py-1 rounded-full text-[11px] font-bold border ${badge.classes}`}
                            >
                              {badge.label}
                            </span>
                          </div>

                          {/* خط مراحل التتبع من Pending إلى Delivered */}
                          <div className="space-y-2 pt-1">
                            <div className="grid grid-cols-5 gap-1.5">
                              {ORDER_PIPELINE.map((stage, idx) => {
                                const done = idx <= currentIdx;
                                const active = idx === currentIdx;
                                return (
                                  <div key={stage.key} className="space-y-1">
                                    <div
                                      className={`h-1.5 rounded-full transition-colors ${
                                        done
                                          ? "bg-[#404B2C] dark:bg-[#D3954E]"
                                          : "bg-[#D0B98E]/30 dark:bg-[#EDDEC2]/15"
                                      }`}
                                    />
                                    <p
                                      className={`text-[10px] text-center truncate ${
                                        active
                                          ? "font-bold text-[#2D351E] dark:text-[#F3EAD8]"
                                          : done
                                          ? "text-[#586342] dark:text-[#D0B98E]"
                                          : "text-[#7C8467] dark:text-[#9BA581] opacity-70"
                                      }`}
                                    >
                                      {isAr ? stage.ar : stage.en}
                                    </p>
                                  </div>
                                );
                              })}
                            </div>

                            {canAdvance && nextStage && (
                              <div className="flex justify-end pt-1">
                                <button
                                  type="button"
                                  onClick={() => handleAdvanceOrderStage(order)}
                                  className="px-3 py-1 rounded-full text-[11px] font-bold border border-[#404B2C]/25 dark:border-[#D3954E]/40 text-[#404B2C] dark:text-[#D3954E] hover:bg-[#404B2C] hover:text-[#F8F3E9] dark:hover:bg-[#D3954E] dark:hover:text-[#11150C] transition-colors"
                                >
                                  {isAr
                                    ? `تحديث إلى: ${nextStage.ar}`
                                    : `Move to: ${nextStage.en}`}
                                </button>
                              </div>
                            )}
                          </div>

                          {/* قائمة المنتجات في الطلب */}
                          <ul className="space-y-1.5 text-xs text-[#2D351E] dark:text-[#F3EAD8]/90 pt-1">
                            {order.items.map((item, idx) => (
                              <li
                                key={idx}
                                className="flex items-center justify-between gap-2"
                              >
                                <span>
                                  {isAr
                                    ? item.nameAr || item.name
                                    : item.nameEn || item.name}{" "}
                                  <span className="text-[#7C8467] dark:text-[#9BA581]">
                                    × {item.quantity || 1}
                                  </span>
                                </span>
                                <span className="font-medium">
                                  {(item.price || 0) * (item.quantity || 1)}{" "}
                                  {isAr ? "ج.م" : "EGP"}
                                </span>
                              </li>
                            ))}
                          </ul>

                          {/* الإجمالي */}
                          <div className="pt-2.5 border-t border-[#404B2C]/10 dark:border-[#EDDEC2]/10 flex items-center justify-between text-xs">
                            <span className="text-[#586342] dark:text-[#D0B98E]">
                              {isAr ? "الإجمالي المدفوع" : "Order Total"}
                            </span>
                            <span className="text-sm font-bold text-[#C98E4B] dark:text-[#D3954E]">
                              {order.total} {isAr ? "ج.م" : "EGP"}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              /* محتوى تبويب بيانات الحساب */
              <div className="p-5 rounded-2xl bg-[#FFFDF9] dark:bg-[#191F12] border border-[#D0B98E]/45 dark:border-[#D3954E]/20 space-y-3 text-xs sm:text-sm">
                <div className="flex justify-between py-1.5 border-b border-[#404B2C]/10 dark:border-[#EDDEC2]/10">
                  <span className="text-[#7C8467] dark:text-[#9BA581]">
                    {isAr ? "الاسم الكامل" : "Full Name"}
                  </span>
                  <span className="font-semibold text-[#2D351E] dark:text-[#F3EAD8]">
                    {user?.name}
                  </span>
                </div>

                <div className="flex justify-between py-1.5 border-b border-[#404B2C]/10 dark:border-[#EDDEC2]/10">
                  <span className="text-[#7C8467] dark:text-[#9BA581]">
                    {isAr ? "البريد الإلكتروني" : "Email"}
                  </span>
                  <span className="font-semibold text-[#2D351E] dark:text-[#F3EAD8]">
                    {user?.email}
                  </span>
                </div>

                <div className="flex justify-between py-1.5 border-b border-[#404B2C]/10 dark:border-[#EDDEC2]/10">
                  <span className="text-[#7C8467] dark:text-[#9BA581]">
                    {isAr ? "رقم الهاتف" : "Phone"}
                  </span>
                  <span className="font-semibold text-[#2D351E] dark:text-[#F3EAD8]">
                    {user?.phone || (isAr ? "غير مسجل" : "Not provided")}
                  </span>
                </div>

                <div className="flex justify-between py-1.5">
                  <span className="text-[#7C8467] dark:text-[#9BA581]">
                    {isAr ? "رصيد نقاط الولاء" : "Loyalty Points"}
                  </span>
                  <span className="font-bold text-[#C98E4B] dark:text-[#D3954E]">
                    {loyaltyPoints || 0} {isAr ? "نقطة" : "pts"}
                  </span>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* فورم إنشاء حساب / تسجيل الدخول */
          <>
            <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-[#EFE6D5] dark:bg-[#191F12] border border-[#D0B98E]/40 dark:border-[#D3954E]/20">
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setError("");
                }}
                className={`py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                  mode === "register"
                    ? "bg-[#404B2C] text-[#FFFDF9] dark:bg-[#D3954E] dark:text-[#11150C]"
                    : "text-[#586342] dark:text-[#D0B98E]"
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>{isAr ? "عميل جديد" : "New Account"}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError("");
                }}
                className={`py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                  mode === "login"
                    ? "bg-[#404B2C] text-[#FFFDF9] dark:bg-[#D3954E] dark:text-[#11150C]"
                    : "text-[#586342] dark:text-[#D0B98E]"
                }`}
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{isAr ? "تسجيل الدخول" : "Sign In"}</span>
              </button>
            </div>

            <div className="text-center space-y-1">
              <h1 className="text-2xl sm:text-3xl font-editorial font-light text-[#2D351E] dark:text-[#F3EAD8]">
                {mode === "register"
                  ? isAr
                    ? "إنشاء حساب جديد في وجود"
                    : "Create Your WEGOD Account"
                  : isAr
                  ? "تسجيل الدخول إلى وجود"
                  : "Sign In to WEGOD"}
              </h1>
              <p className="text-xs text-[#586342] dark:text-[#D0B98E]/85">
                {mode === "register"
                  ? isAr
                    ? "سجّل بياناتك لمتابعة طلباتك وعروض العناية بالحرير."
                    : "Register to track your orders and silk care offers."
                  : isAr
                  ? "أدخل بيانات حسابك للمتابعة."
                  : "Enter your account details to continue."}
              </p>
            </div>

            {error && (
              <p className="text-xs text-center py-2 px-3 rounded-xl bg-red-500/10 text-red-700 dark:text-red-300 border border-red-500/20">
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "register" && (
                <div>
                  <label className="block text-xs font-semibold mb-1.5 text-[#2D351E] dark:text-[#F3EAD8]">
                    {isAr ? "الاسم الكامل" : "Full Name"}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-2xl text-sm bg-[#FFFDF9] dark:bg-[#191F12] text-[#2D351E] dark:text-[#F3EAD8] border border-[#D0B98E]/60 dark:border-[#D3954E]/30 focus:outline-none focus:border-[#D3954E]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold mb-1.5 text-[#2D351E] dark:text-[#F3EAD8]">
                  {isAr ? "البريد الإلكتروني" : "Email Address"}
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-2xl text-sm bg-[#FFFDF9] dark:bg-[#191F12] text-[#2D351E] dark:text-[#F3EAD8] border border-[#D0B98E]/60 dark:border-[#D3954E]/30 focus:outline-none focus:border-[#D3954E]"
                />
              </div>

              {mode === "register" && (
                <div>
                  <label className="block text-xs font-semibold mb-1.5 text-[#2D351E] dark:text-[#F3EAD8]">
                    {isAr ? "رقم الهاتف" : "Phone Number"}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-2xl text-sm bg-[#FFFDF9] dark:bg-[#191F12] text-[#2D351E] dark:text-[#F3EAD8] border border-[#D0B98E]/60 dark:border-[#D3954E]/30 focus:outline-none focus:border-[#D3954E]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold mb-1.5 text-[#2D351E] dark:text-[#F3EAD8]">
                  {isAr ? "كلمة المرور" : "Password"}
                </label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-2xl text-sm bg-[#FFFDF9] dark:bg-[#191F12] text-[#2D351E] dark:text-[#F3EAD8] border border-[#D0B98E]/60 dark:border-[#D3954E]/30 focus:outline-none focus:border-[#D3954E]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full text-xs sm:text-sm font-bold bg-[#404B2C] hover:bg-[#2D351E] dark:bg-[#D3954E] dark:hover:bg-[#C98E4B] text-[#FFFDF9] dark:text-[#11150C] transition-colors shadow-md"
              >
                {mode === "register"
                  ? isAr
                    ? "إنشاء الحساب"
                    : "Create Account"
                  : isAr
                  ? "تسجيل الدخول"
                  : "Sign In"}
              </button>
            </form>
          </>
        )}
      </div>
    </section>
  );
}