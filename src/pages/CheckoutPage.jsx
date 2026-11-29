import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Package, Truck, Award } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import {
  useAuth,
  calculateEarnedPoints,
  calculateMaxDiscountFromPoints,
  POINTS_REDEMPTION_STEP,
  DISCOUNT_PER_STEP_EGP,
} from "../context/AuthContext";
import { GOVERNORATES } from "../data/governorates";
import OrderSummary from "../components/cart/OrderSummary";
import OrderTruckButton from "../components/checkout/OrderTruckButton";
import { formatPrice } from "../utils/formatPrice";

function saveTrackedOrder(orderObj) {
  try {
    const raw = localStorage.getItem("wegod_orders");
    const existing = raw ? JSON.parse(raw) : [];
    const list = Array.isArray(existing) ? existing : [];
    const filtered = list.filter((o) => o.id !== orderObj.id);
    localStorage.setItem("wegod_orders", JSON.stringify([orderObj, ...filtered]));
  } catch {
    // ignore storage errors
  }
}

export default function CheckoutPage() {
  const { cartItems, clearCart } = useCart();
  const { isAr } = useLanguage();
  const { user, isAuthenticated, addOrder, loyaltyPoints } = useAuth();

  const getGovText = (gov) =>
    typeof gov === "object" ? (isAr ? gov.ar || gov.en : gov.en || gov.ar) : gov;

  const firstGov = GOVERNORATES[0] ? getGovText(GOVERNORATES[0]) : "Cairo";

  const [form, setForm] = useState({
    name: "",
    phone: "",
    governorate: firstGov,
    address: "",
    payment: "cod",
  });
  const [redeemPoints, setRedeemPoints] = useState(false);
  const [orderSummaryResult, setOrderSummaryResult] = useState(null);

  useEffect(() => {
    if (isAuthenticated && user) {
      setForm((prev) => ({
        ...prev,
        name: prev.name || user.name || "",
        phone: prev.phone || user.phone || "",
      }));
    }
  }, [isAuthenticated, user]);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1),
    0
  );

  const { discountAmount, pointsUsed } = redeemPoints
    ? calculateMaxDiscountFromPoints(loyaltyPoints, subtotal)
    : { discountAmount: 0, pointsUsed: 0 };

  const finalTotal = Math.max(0, subtotal - discountAmount);
  const estimatedEarnedPoints = calculateEarnedPoints(finalTotal);

  const finalizeOrder = useCallback(() => {
    if (cartItems.length === 0) return;

    const savedOrder = addOrder({
      items: cartItems,
      total: finalTotal,
      discount: discountAmount,
      pointsRedeemed: pointsUsed,
      address: `${form.governorate} - ${form.address}`,
      paymentMethod: form.payment,
    });

    const finalOrderId =
      savedOrder?.id || `WGD-${Math.floor(100000 + Math.random() * 900000)}`;

    const normalizedItems = cartItems.map((item) => ({
      nameAr: item.nameAr || item.name || item.nameEn || "منتج وجود",
      nameEn: item.nameEn || item.name || item.nameAr || "WEGOD Product",
      qty: Number(item.quantity) || 1,
      price: Number(item.price) || 0,
    }));

    saveTrackedOrder({
      id: finalOrderId,
      customerNameAr: form.name || "عميل وجود",
      customerNameEn: form.name || "WEGOD Customer",
      cityAr: form.governorate,
      cityEn: form.governorate,
      address: form.address,
      phone: form.phone,
      paymentMethod: form.payment,
      status: "pending",
      updatedAtAr: "الآن · في انتظار المراجعة",
      updatedAtEn: "Just now · Awaiting review",
      items: normalizedItems,
    });

    setOrderSummaryResult({
      id: finalOrderId,
      total: finalTotal,
      discount: discountAmount,
      pointsRedeemed: pointsUsed,
      pointsEarned: savedOrder?.pointsEarned ?? estimatedEarnedPoints,
    });
    setRedeemPoints(false);
    clearCart();
  }, [
    cartItems,
    addOrder,
    finalTotal,
    discountAmount,
    pointsUsed,
    form.governorate,
    form.address,
    form.payment,
    form.name,
    form.phone,
    estimatedEarnedPoints,
    clearCart,
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    finalizeOrder();
  };

  if (orderSummaryResult) {
    return (
      <section className="max-w-2xl mx-auto px-4 py-24 text-center space-y-5">
        <CheckCircle2 className="w-16 h-16 text-[#D3954E] mx-auto" />
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-editorial font-light leading-[1.3] text-[#2D351E] dark:text-[#F3EAD8]">
          {isAr ? "تم تأكيد طلبك بنجاح!" : "Order Confirmed!"}
        </h1>
        <p className="text-sm font-semibold text-[#C98E4B] dark:text-[#D3954E]">
          {isAr
            ? `رقم الطلب: ${orderSummaryResult.id}`
            : `Order Reference: ${orderSummaryResult.id}`}
        </p>

        <div className="rounded-2xl p-4 bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/50 text-xs sm:text-sm space-y-1.5 max-w-md mx-auto">
          {orderSummaryResult.discount > 0 && (
            <p className="text-[#404B2C] dark:text-[#EDDEC2] font-semibold">
              {isAr
                ? `تم تطبيق خصم نقاط الولاء: ${formatPrice(orderSummaryResult.discount, "ar")} (${orderSummaryResult.pointsRedeemed} نقطة)`
                : `Loyalty discount applied: ${formatPrice(orderSummaryResult.discount, "en")} (${orderSummaryResult.pointsRedeemed} pts)`}
            </p>
          )}
          <p className="text-[#C98E4B] dark:text-[#D3954E] font-bold">
            {isAr
              ? `ربحت ${orderSummaryResult.pointsEarned} نقطة ولاء جديدة من هذا الطلب!`
              : `You earned ${orderSummaryResult.pointsEarned} new loyalty points!`}
          </p>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            to={`/track-order?order=${encodeURIComponent(orderSummaryResult.id)}`}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-bold bg-[#404B2C] text-[#EDDEC2] hover:bg-[#2D351E] dark:bg-[#D3954E] dark:text-[#1B2214] transition-colors"
          >
            <Truck className="w-4 h-4" />
            <span>{isAr ? "تتبع الطلب الآن" : "Track Order"}</span>
          </Link>

          {isAuthenticated && (
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-bold border border-[#404B2C] dark:border-[#D3954E] text-[#404B2C] dark:text-[#D3954E] hover:bg-[#404B2C]/10 transition-colors"
            >
              <Package className="w-4 h-4" />
              <span>{isAr ? "عرض طلباتي" : "View My Orders"}</span>
            </Link>
          )}

          <Link
            to="/shop"
            className="inline-block px-7 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-bold border border-[#D0B98E]/60 text-[#2D351E] dark:text-[#F3EAD8] hover:border-[#D3954E] transition-colors"
          >
            {isAr ? "متابعة التسوق" : "Continue Shopping"}
          </Link>
        </div>
      </section>
    );
  }

  const canRedeem = loyaltyPoints >= POINTS_REDEMPTION_STEP && subtotal > 0;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-editorial font-light leading-[1.3] mb-10 text-[#2D351E] dark:text-[#F3EAD8]">
        {isAr ? "إتمام الطلب" : "Checkout"}
      </h1>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
      >
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#EDDEC2]/30 dark:bg-[#141A0F] border border-[#D0B98E]/40 space-y-5">
          <h2 className="text-xl font-editorial">
            {isAr ? "بيانات التوصيل" : "Shipping Details"}
          </h2>

          <input
            required
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder={isAr ? "الاسم بالكامل" : "Full Name"}
            className="w-full px-4 py-3 rounded-xl bg-white/75 dark:bg-[#0B0F08] border border-[#D0B98E]/50 outline-none focus:border-[#D3954E]"
          />

          <input
            required
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder={isAr ? "رقم الموبايل / واتساب" : "Phone / WhatsApp"}
            className="w-full px-4 py-3 rounded-xl bg-white/75 dark:bg-[#0B0F08] border border-[#D0B98E]/50 outline-none focus:border-[#D3954E]"
          />

          <select
            value={form.governorate}
            onChange={(e) => setForm({ ...form, governorate: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white/75 dark:bg-[#0B0F08] border border-[#D0B98E]/50 outline-none focus:border-[#D3954E]"
          >
            {GOVERNORATES.map((gov, idx) => {
              const label = getGovText(gov);
              return (
                <option key={label || idx} value={label}>
                  {label}
                </option>
              );
            })}
          </select>

          <textarea
            required
            rows={3}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            placeholder={isAr ? "العنوان بالتفصيل" : "Detailed Street Address"}
            className="w-full px-4 py-3 rounded-xl bg-white/75 dark:bg-[#0B0F08] border border-[#D0B98E]/50 outline-none focus:border-[#D3954E]"
          />

          <div className="space-y-2 pt-2">
            <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#D3954E]">
              {isAr ? "طريقة الدفع" : "Payment Method"}
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: "cod", en: "Cash on Delivery", ar: "الدفع عند الاستلام" },
                { id: "instapay", en: "InstaPay", ar: "إنستاباي InstaPay" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setForm({ ...form, payment: m.id })}
                  className={`py-3 px-4 rounded-xl text-xs font-bold border transition-colors ${
                    form.payment === m.id
                      ? "bg-[#404B2C] text-[#EDDEC2] border-[#404B2C] dark:bg-[#D3954E] dark:text-[#1B2214] dark:border-[#D3954E]"
                      : "border-[#D0B98E]/50"
                  }`}
                >
                  {isAr ? m.ar : m.en}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          {/* بطاقة نقاط الولاء في صفحة الإتمام */}
          <div className="p-5 rounded-3xl bg-[#F8F3E9] dark:bg-[#141A0E] border border-[#D0B98E]/55 dark:border-[#D3954E]/30 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#D3954E]" />
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#2D351E] dark:text-[#F3EAD8]">
                  {isAr ? "نقاط ولاء وجود" : "WEGOD Loyalty Points"}
                </span>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#D3954E]/20 text-[#C98E4B] dark:text-[#D3954E]">
                {loyaltyPoints} {isAr ? "نقطة" : "pts"}
              </span>
            </div>

            <p className="text-xs text-[#586342] dark:text-[#D0B98E]/85">
              {isAr
                ? `كل ${POINTS_REDEMPTION_STEP} نقطة تساوي ${DISCOUNT_PER_STEP_EGP} ج.م خصم · ستربح ${estimatedEarnedPoints} نقطة من هذا الطلب.`
                : `Every ${POINTS_REDEMPTION_STEP} pts = ${DISCOUNT_PER_STEP_EGP} EGP off · Earn ${estimatedEarnedPoints} pts on this order.`}
            </p>

            {canRedeem ? (
              <label className="flex items-center justify-between gap-2 pt-1 cursor-pointer text-xs font-bold text-[#2D351E] dark:text-[#F3EAD8]">
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={redeemPoints}
                    onChange={(e) => setRedeemPoints(e.target.checked)}
                    className="accent-[#404B2C] w-4 h-4 rounded"
                  />
                  <span>
                    {isAr
                      ? `استبدال النقاط بخصم ${formatPrice(
                          calculateMaxDiscountFromPoints(loyaltyPoints, subtotal).discountAmount,
                          "ar"
                        )}`
                      : `Redeem points for ${formatPrice(
                          calculateMaxDiscountFromPoints(loyaltyPoints, subtotal).discountAmount,
                          "en"
                        )} off`}
                  </span>
                </span>
              </label>
            ) : (
              <p className="text-[11px] text-[#7C8467] dark:text-[#9BA581]">
                {isAr
                  ? `الحد الأدنى للاستبدال ${POINTS_REDEMPTION_STEP} نقطة.`
                  : `Minimum ${POINTS_REDEMPTION_STEP} points required to redeem.`}
              </p>
            )}
          </div>

          <OrderSummary
            actionButton={
              <div className="space-y-2 mt-2">
                {discountAmount > 0 && (
                  <div className="flex items-center justify-between text-xs font-bold px-3 py-2 rounded-xl bg-[#404B2C]/10 dark:bg-[#D3954E]/15 text-[#2D351E] dark:text-[#F3EAD8]">
                    <span>{isAr ? "الخصم بعد النقاط" : "Points Discount"}</span>
                    <span className="text-[#C98E4B] dark:text-[#D3954E]">
                      - {formatPrice(discountAmount, isAr ? "ar" : "en")} →{" "}
                      {formatPrice(finalTotal, isAr ? "ar" : "en")}
                    </span>
                  </div>
                )}

                <OrderTruckButton
                  isAr={isAr}
                  disabled={cartItems.length === 0}
                  onTrigger={finalizeOrder}
                />
              </div>
            }
          />
        </div>
      </form>
    </section>
  );
}